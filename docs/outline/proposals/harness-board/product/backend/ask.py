#!/usr/bin/env python3
import argparse
import json
import sys
from workflow import ask, DEFAULT_DB

def main():
 parser=argparse.ArgumentParser(description='LeRobot 数据集检索助手')
 parser.add_argument('question')
 parser.add_argument('--db',default=str(DEFAULT_DB))
 parser.add_argument('--json-only',action='store_true')
 parser.add_argument('--output',help='将完整运行记录保存为 JSON（含问题和模型输入输出，不含密钥）')
 args=parser.parse_args()
 try: result=ask(args.question,args.db)
 except Exception as exc:
  print('无法启动：'+str(exc),file=sys.stderr); return 1
 if not args.json_only:
  for item in result['items']:
   print(item['status']+'：'+item['text'])
   if item['count'] is not None: print('本次结果集合：'+str(item['count'])+' 个数据集')
 print(json.dumps(result,ensure_ascii=False,indent=2))
 if args.output:
  from pathlib import Path
  Path(args.output).write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf-8')
 return 0 if all(i['status']!='error' for i in result['items']) else 1
if __name__=='__main__': sys.exit(main())
