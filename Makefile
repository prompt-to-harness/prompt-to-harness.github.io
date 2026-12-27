# 推送前跑 `make check`；CI 跑同样的检查。日常本地迭代可跑 `make check-fast`。首次使用先 `make setup`。
.PHONY: setup viewers build-site check-ch08 check-fast check links serve

setup:
	uv run playwright install chromium

# 生成不提交的静态查看器（claude-tap 0.1.146+pr475，不调用模型）：单独打开的对照记录，以及各节 evidence.json 的嵌入查看器（courseware/tools/tracekit.py）。
viewers:
	uv run courseware/ch02/materials/request/config-pairs-20261023/build-records.py
	uv run courseware/ch02/materials/request/run-20261024/build-records.py
	uv run courseware/tools/tracekit.py courseware/ch02/lessons/01-request/trace/evidence.json courseware/ch02/lessons/02-iteration/trace/evidence.json courseware/ch02/lessons/03-review/trace/evidence.json courseware/ch02/lessons/04-publish/trace/evidence.json

build-site:
	uv run --locked python tools/build-site.py

# 从各节声明独立核对全章页序，讲师版与静态版共用同一批浏览器用例。
check-ch08: build-site
	uv run --locked python tools/check-ch08-navigation.py
	uv run --locked python tools/check-ch08-replays.py

# 全课快速静态检查（构建、单测、引用与冻结校验；不生成 viewers、不启动浏览器）
check-fast: build-site
	python3 tools/lerobot-ui/build.py --check
	uv run --locked python tools/ch07_presentation.py --check
	uv run --locked python tools/check-ch07-l72-freeze.py
	uv run --locked python tools/check-ch07-l74-freeze.py
	python3 tools/ch08-edit.py check
	uv run --locked python -m unittest discover -s courseware/ch08/product -v
	uv run courseware/tools/check-courseware.py
	uv run courseware/tools/check-links.py

check: viewers check-ch08 check-fast
	uv run --locked python tools/check-ch07-layout.py
	uv run python tools/test_script_comments.py
	uv run --locked python tools/check-ch07-cloud.py
	uv run --locked python tools/check-ch07-cloud.py --published
	uv run courseware/ch01/tools/check-progressive.py
	uv run courseware/tools/check-presentation.py
	uv run courseware/tools/check-narration.py
	uv run courseware/tools/check-script-editing.py

# 列出全课外部链接并逐个访问（需联网，不进 CI；录制前跑一次）
links:
	uv run courseware/tools/check-links.py --list --online

# 本机编辑；局域网仍只读。例：make serve PORT=8876
PORT ?= 8881
serve:
	sh tools/edit-courseware.sh $(PORT)
