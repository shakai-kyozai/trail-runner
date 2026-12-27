# このリポジトリで作業するときの決まり

- 返事は日本語。相手は社会科の先生（「先生」と呼ぶ）。
- 公開リポジトリ。生徒の個人名などだれかわかる情報、先生のメールアドレス、画像の元のファイル名（作成サービスのユーザー名入り）、パスワード・鍵・トークンは入れない。生徒は個人がわからない形（番号・ニックネーム）で扱う。試しのデータの名前は実在しない名前にする。
- 変更したら `python3 assemble3.py && python3 build.py` で作り直し、`tests/tg2.js`（物理の試しコース）と `tests/tg3.js`（本番の画面）で山頂まで着くことを確かめる。みんなで登る（対戦）を変えたら `tests/tvs.js`（Firebase のまねを立てて登る。人数は `N=2`〜`4`、窓の大きさは `VP=1366x650`）も走らせる。
- コミットは shakai-kyozai <shakai-kyozai@users.noreply.github.com> の名前で行い、最後に Co-Authored-By と Claude-Session の行を付ける。内容のコミットのあと、`VERSION` にそのコミットの番号を書いた「版の記録：<短い番号>」のコミットを続ける（ソーシャルトレイルが新しい版を調べるため）。
- `game.js`・`assets/`・`bg/` は jsDelivr から読まれるので、場所と名前を変えない。
- 先生が数値を変える表（`engine/gen.js` の `GEN`、`engine/core.js` の `LEVELS`）は、コードを触らずに読める形を保つ。年度などを直書きしない。
- 画面の文字は BIZ UDPゴシック。生徒向けの文は具体的な書きことばで書く。

## ファイルの地図（2026-12 の作り直しのあと）
- 組み立ての元は `engine/`（山・体・持ち物・音）と `src/t3_*.js`・`src/t4_*.js`・`src/t5_*.js`（画面）。`src/main.js`・`game.js`・`t.html`・`engine/engine_draw.js`・`engine/index.html`・`engine/wdem.js`・`engine/wland.js` は作られるもの（直さない）。
- `engine/body.js` … 登山者の体と動き（バトルシップコマンダーの士官の動きと同じ作り）。`S.mode` ごとの姿勢は `bdPose`。
- `engine/flat.js` … 山・川・しかけ・落とし物の「描画」の絵。`LOOK.v`（設定の「絵」）が `photo` のときは前の写真の絵。
- `engine/hud.js` … 前からの登りの表示（設定の「登りの表示」が「板で出す」のとき）。色は `UI`。
- `src/t4_stage.js` … 画面の大きさ（高さ720、横は1080〜1728）・設定 `OPT`・キーボードでボタンを選ぶ仕組み・指のボタン・絵の細かさの自動調整・ボタンをおした音・画面を切りかえるときの短い暗転 `scrCut`。
- `src/t5_title.js` … はじめの画面（単元をえらぶ）。見える山の表 `TTM`・時刻ごとの空の色 `TTS`。開くたびに、まだ登頂していない山が見える。
- `src/t4_ui.js` … 操作・設定・一時停止・問題・解説・標識・結果・解き直しの画面。
- ボタンの `data-af`＝Enter で押される、`data-esc`＝Esc で押される、`data-tip`＝説明の札。試験（`tests/`）が使う id と `data-*` は名前を変えない。
- 持ち物の向き：`engine/inv.js` の `turnIt`（その場で回す）・`aim`（ドラッグ中に置ける所）。形の記録 `spec` の4つめの数が 1 なら横向き。
- 突風：`GUSTW`（知らせる秒数）・`GUSTV`（立っているときに流される速さ）は `engine/core.js`。
- 名前の重なりは `python3 tests/names.py` で見る（`rng` だけは前からあるもの）。

## 世界の山（2026-12-28。`NV` があるとき＝作戦の山だけで働く）
- 山の表 `engine/wdata.js`（`WMT`：22の山の目印・道・気候・季節・風。1行1つで読める）、標高 `engine/wdem.js`、世界地図の陸 `engine/wland.js`、計算 `engine/world.js`（天気 `wAt`・太陽 `wSun`・斜面 `wSlope`・かかる時間とレベル `wPlan`・作戦の番号 `wSeed`／`wParse`）。
- 雪と草の高さ：雪のさかい目 `wSnow`（かわいた山は山の表の `snow` の12か月の数、ほかの山は気温から計算）、氷河の残る向き `gasp`、草が生えるいちばん高い所 `mead`（`nvMead`）。体につく雪は `engine/river.js` の `drawSnowOn`。
- 作戦の番号（seed）＝`w1.山.月(0〜11).日(0〜2).出発×4.道の番号.天気の種.形の種`。みんなで登るときも、これだけを部屋に書く（新しい項目を足さない）。`w1` で始まらない seed は、前の作り方の山（`NV` は null）。
- `engine/env.js` … 作戦から山道を作る `envCourse`、登っている間の環境 `nvTick`（天気・うすい空気・寒さ・暗さ）。先生が変えられる数は `NVT`（時計の進み方・練習の山の部品 `prac` など）と、道のようすの字と部品の表 `NVM`。
- `engine/alp.js`（＋絵 `alpart.js`）… 岩壁の手がかり・支点・残置ロープ・落石・雪崩・雷・寒さ。数は表 `ALP`。
- `engine/dhud.js` … 世界の中の物で見せる表示（腕時計 `dhWatch`・腰のベルト `dhBelt`・体のまわりの輪 `dhBody`・紙の地図 `dhMap`〔Q〕・知らせの紙 `dhNote`）。`engine/nvbg.js` 本物の標高から作る遠くの山なみと空。`engine/veg.js` 山と季節ごとの木（`vgWood` 山はだの森）。
- `src/t5_plan.js` 世界地図と作戦の机（`PLN`、資料の一覧 `PSRC`）／`t5_map.js` 地形図 `mapDraw`／`t5_view.js` 山の立体の絵／`t5_log.js` 結果の画面・記録帳（端末の `tr_log` だけに残す。個人の情報は入れない）・腕試し `CHLG`／`t5_camp.js` 山小屋とキャンプ（休む・道をえらび直す・引き返す）。
- ソーシャルトレイルへ送る結果の項目は変えない。引き返したときは、時間切れと同じ形で送る。
- つづら折りでは、同じ x に高さのちがう道が重なる。すき間は `gapAt(x,y,…)`、川は `waterAt(x)`（どちらも、いちばん近い高さの物を返す）でさがし、x だけでさがさない。
- 山を足すとき：`tools/world/regions.py` に範囲 → `dem.py`（`cop=1` は Copernicus DEM、`cop.py`）→ `enc.py`（足した山だけ作り、ほかの山の行は残す）→ `wdata.js` の `WMT` → `src/t5_plan.js` の名前の向き `WMPL`・資料 `PSRC` → `src/t5_log.js` の課題 `CHLG`・スタンプの形 `STSIL`（`tools/world/sil.js`）→ `tests/tw.js 山 -1 1` で全部の道を登る。順番は最後に足す（作戦の番号と記録は、山のしるし `k` と道の番号で残るので、前からある山の道の並びを変えない）。
- 試験：`tests/tw.js`（道を物理だけで登る。`PLAN=good` などでえらび方を変える）、`tests/tflow.js 山 月 日 出発 道`（世界地図から結果まで）、`tests/tprep.js`・`thut.js`（`PLAN=山,月,日,時刻`）。重い画面の試験は、同時に2つまで（自動の手がおくれて、時間切れになる）。
