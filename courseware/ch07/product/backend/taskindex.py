"""Full-text index over task texts (SQLite FTS5, porter stemming) and the statistics step 1b needs.

Built once per snapshot file and reused across requests in the same process. The snapshot itself is
opened read-only; the index lives in a separate in-memory database.
"""
import collections
import itertools
import math
import os
import re
import sqlite3
import threading
import time
from pathlib import Path

TOKEN = re.compile(r'[^\W_]+', re.UNICODE)
# NLTK English stopword list (179 words), inline to stay standard-library only.
STOPWORDS = set("""i me my myself we our ours ourselves you you're you've you'll you'd your yours yourself yourselves he him
his himself she she's her hers herself it it's its itself they them their theirs themselves what which who whom this that
that'll these those am is are was were be been being have has had having do does did doing a an the and but if or because
as until while of at by for with about against between into through during before after above below to from up down in out
on off over under again further then once here there when where why how all any both each few more most other some such no
nor not only own same so than too very s t can will just don don't should should've now d ll m o re ve y ain aren aren't
couldn couldn't didn didn't doesn doesn't hadn hadn't hasn hasn't haven haven't isn isn't ma mightn mightn't mustn mustn't
needn needn't shan shan't shouldn shouldn't wasn wasn't weren weren't won won't wouldn wouldn't""".split())

_CACHE = {}
_CACHE_LOCK = threading.Lock()


def fts5_available():
    try:
        db = sqlite3.connect(':memory:')
        db.execute("create virtual table t using fts5(x, tokenize='porter unicode61')")
        db.close()
        return True
    except sqlite3.Error:
        return False


def get_index(path):
    """One index per snapshot file (path, size, mtime); built on first use."""
    p = Path(path).resolve()
    st = p.stat()
    key = (str(p), st.st_size, st.st_mtime)
    with _CACHE_LOCK:
        if key not in _CACHE:
            _CACHE.clear()
            _CACHE[key] = TaskIndex(p)
        return _CACHE[key]


CAMEL = re.compile(r'(?<=[a-z0-9])(?=[A-Z])|(?<=[A-Z])(?=[A-Z][a-z])')


def searchable(text):
    """Text as the index sees it: run-together words (CloseDrawer, PnPCounterToSink) split apart."""
    return CAMEL.sub(' ', text)


def normalize(text):
    """Key for reusing a judgment: case, punctuation and spacing differences only."""
    return ' '.join(re.sub(r'[^\w\s|]', ' ', text.lower()).split())


class TaskIndex:
    def __init__(self, path):
        t0 = time.monotonic()
        src = sqlite3.connect(Path(path).resolve().as_uri() + '?mode=ro', uri=True)
        texts = {}
        for d, x in src.execute('SELECT dataset_id, task FROM tasks'):
            if isinstance(x, str):
                texts.setdefault(x, set()).add(d)
        src.close()
        self.db = sqlite3.connect(':memory:', check_same_thread=False)
        self.lock = threading.Lock()  # one connection shared by request threads
        self.db.execute("CREATE VIRTUAL TABLE task_fts USING fts5(task, tokenize='porter unicode61')")
        self.text, self.owners = {}, {}
        for i, (x, ds) in enumerate(sorted(texts.items()), 1):
            self.text[i] = x
            self.owners[i] = frozenset(ds)
            self.db.execute('INSERT INTO task_fts(rowid, task) VALUES (?, ?)', (i, searchable(x)))
        self.db.commit()
        self.N = len(self.text)
        self._families(texts)
        # Stems per text and document frequency, for the co-occurrence table.
        self.db.execute("CREATE VIRTUAL TABLE task_terms USING fts5vocab(task_fts, 'instance')")
        self.doc_terms = collections.defaultdict(set)
        for term, doc in self.db.execute('SELECT term, doc FROM task_terms'):
            self.doc_terms[doc].add(term)
        self.df = collections.Counter(t for ts in self.doc_terms.values() for t in ts)
        self._surfaces(texts)
        self.build_seconds = round(time.monotonic() - t0, 2)

    def _families(self, texts):
        """Near-copies of the same data (e.g. a dozen DROID re-uploads) form one family, so counts are not inflated."""
        size = collections.Counter(d for ds in texts.values() for d in ds)
        pair = collections.Counter()
        for ds in texts.values():
            if 1 < len(ds) <= 60:
                for a, b in itertools.combinations(sorted(ds), 2):
                    pair[a, b] += 1
        parent = {d: d for d in size}
        def root(x):
            while parent[x] != x:
                parent[x] = parent[parent[x]]; x = parent[x]
            return x
        for (a, b), c in pair.items():
            lo, hi = sorted((size[a], size[b]))
            if c / hi >= 0.5 or (lo >= 20 and c / lo >= 0.9):
                parent[root(a)] = root(b)
        self.family = {d: root(d) for d in size}

    def _surfaces(self, texts):
        """Map stems back to the spelling people read (tabl -> table); keep every form's text count."""
        counts = collections.Counter()
        for x in texts:
            for w in set(TOKEN.findall(searchable(x).lower())):
                counts[w] += 1
        db = sqlite3.connect(':memory:')
        db.execute("CREATE VIRTUAL TABLE s USING fts5(x, tokenize='porter unicode61')")
        words = list(counts)
        db.executemany('INSERT INTO s(rowid, x) VALUES (?, ?)', [(i, w) for i, w in enumerate(words, 1)])
        db.execute("CREATE VIRTUAL TABLE si USING fts5vocab(s, 'instance')")
        self.stem_of = {}
        for term, doc in db.execute('SELECT term, doc FROM si'):
            self.stem_of[words[doc - 1]] = term
        db.close()
        self.forms = collections.defaultdict(collections.Counter)
        for w, c in counts.items():
            if w in self.stem_of:
                self.forms[self.stem_of[w]][w] += c
        self.surface = {s: c.most_common(1)[0][0] for s, c in self.forms.items()}
        self.stop_stems = {s for s, w in self.surface.items() if w in STOPWORDS}

    # ---- lookups ----
    def stems(self, word):
        return [self.stem_of.get(t) for t in TOKEN.findall(word.lower())]

    def match(self, words, scope=None):
        """Texts containing any of the words (each word or phrase quoted); optionally only texts owned by scope datasets."""
        words = [w for w in words if isinstance(w, str) and w.strip()]
        if not words:
            return set()
        query = ' OR '.join('"' + w.replace('"', '""') + '"' for w in words)
        with self.lock:
            ids = {r[0] for r in self.db.execute('SELECT rowid FROM task_fts WHERE task_fts MATCH ?', (query,))}
        if scope is not None:
            ids = {i for i in ids if self.owners[i] & scope}
        return ids

    def bm25(self, words, ids):
        words = [w for w in words if isinstance(w, str) and w.strip()]
        if not words or not ids:
            return {}
        query = ' OR '.join('"' + w.replace('"', '""') + '"' for w in words)
        with self.lock:
            return {r[0]: r[1] for r in self.db.execute('SELECT rowid, bm25(task_fts) FROM task_fts WHERE task_fts MATCH ?', (query,)) if r[0] in ids}

    def exists(self, word):
        stems = self.stems(word)
        return bool(stems) and all(s is not None and self.df.get(s, 0) > 0 for s in stems) and bool(self.match([word]))

    def datasets(self, ids, scope=None):
        out = {d for i in ids for d in self.owners[i]}
        return out & scope if scope is not None else out

    def families(self, ids):
        return {self.family[d] for i in ids for d in self.owners[i]}

    def example(self, ids, prefer=None):
        """Shortest text, preferring ones without '|' joins and ones that also match `prefer`."""
        if not ids:
            return ''
        order = sorted(ids, key=lambda i: (prefer is not None and i not in prefer, '|' in self.text[i], len(self.text[i]), i))
        return self.text[order[0]]

    def merged_forms(self, word):
        """Other spellings folded into the same stem that make up >=5% of its texts (cloth -> clothes 6.7%, clothing 4.3%)."""
        stems = [s for s in self.stems(word) if s]
        if len(stems) != 1:
            return {}
        forms = self.forms.get(stems[0], {})
        total = sum(forms.values()) or 1
        own = word.lower()
        # Plain plural (+s) is the same word; +es is not excluded so cloth -> clothes is still flagged.
        other = {w: c for w, c in forms.items() if w not in (own, own + 's') and c / total >= 0.05}
        return dict(collections.Counter(forms).most_common(4)) if other else {}

    def cooccurrence(self, words, scope=None, k=30, min_texts=5):
        """Words most associated with a concept group: foreground = texts with any group word, background = whole
        snapshot, ranked by NPMI over distinct texts, stopwords removed, at least `min_texts` texts."""
        pool = self.match(words, scope)
        K = len(pool)
        if not K:
            return K, []
        a = collections.Counter()
        for doc in pool:
            a.update(self.doc_terms[doc])
        core = {s for w in words for s in self.stems(w) if s}
        rows = []
        for t, n in a.items():
            if t in core or t in self.stop_stems or n < min_texts:
                continue
            lift = (n / K) / (self.df[t] / self.N)
            if lift <= 1:
                continue
            joint = n / self.N
            rows.append((math.log2(lift) / -math.log2(joint) if joint < 1 else 1.0, n, t))
        rows.sort(key=lambda r: (-r[0], -r[1]))
        out = []
        for score, n, t in rows[:k]:
            ids = {d for d in pool if t in self.doc_terms[d]}
            item = {'word': self.surface.get(t, t), 'texts_with_group': n, 'families': len(self.families(ids)),
                    'example': self.example(ids)}
            split = collections.Counter()
            for d in ids:
                for w in set(TOKEN.findall(self.text[d].lower())):
                    if self.stem_of.get(w) == t:
                        split[w] += 1
            total = sum(split.values())
            if total and split.most_common(1)[0][1] / total < 0.9:
                item['forms'] = dict(split.most_common(4))
            out.append(item)
        return K, out
