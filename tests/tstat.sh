#!/bin/sh
# レベルごとに、道具を使う／使わない自動プレイを何回か走らせ、結果を1行ずつ出す
# 使い方：N=4 sh tests/tstat.sh > /tmp/stat.txt
N=${N:-4}; P=${P:-4}
for lv in 1 2 3 4 5; do for i in $(seq 1 $N); do for ni in 0 1; do echo "$lv s$i $ni"; done; done; done |
 xargs -P $P -L 1 sh -c 'LV=$0 SEED=$1 NOITEM=$2 MAXK=400 node tests/tg2.js 2>&1 | grep "^STAT"'
