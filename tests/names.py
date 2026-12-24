# 同じ名前のトップレベルの宣言が2つないか見る（全部を1つのファイルにつなぐので、あとの宣言が前を上書きする）
import re,sys,collections
s=open('src/main.js').read();d=collections.Counter()
for m in re.finditer(r'^(?:async )?(?:function|const|let|class) ([A-Za-z_$][\w$]*)',s,re.M):d[m[1]]+=1
x=[k for k,v in d.items() if v>1];print('重なり',x);sys.exit(bool(x))
