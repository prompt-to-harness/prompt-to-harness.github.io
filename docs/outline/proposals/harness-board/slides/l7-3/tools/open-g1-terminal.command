#!/bin/zsh
# 固定演示：只读数据库；不接收网页传入的命令或路径。
set -eu
cd "$(dirname "$0")/../../../../../../.."
db="courseware/ch07/materials/dataset/data/lerobot.db"
[[ -f "$db" ]] || { print '缺少课程数据库，请按 dataset/README.md 准备'; exit 1; }
print 'G1 查询演示：点击 PPT 的「复制 SQL」，粘贴到下方 sqlite 提示符并执行。'
print '第一组 JSON 是数量，第二组 JSON 是名单和来源。退出输入 .quit。'
exec /usr/bin/sqlite3 -readonly -json "$db"
