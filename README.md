# トレイルランナー

中学校社会科の授業で使う「ソーシャルトレイル」の山登りゲームです。授業で終えた単元が「山」になり、生徒は自分で作った登山者の姿で、横から見た山を山頂まで登ります。とちゅうで足をすべらせたり、落石や雪崩に出会ったりすると、その単元の問題が出ます。正しく答えると先へ進め、まちがえると滑落します。

## 遊び方（ソーシャルトレイルから開く）

- ソーシャルトレイルのウェブアプリ（GAS）が入口です。ゲームの中身（`game.js`、`assets/` の画像、`bg/` の背景）は、jsDelivr 経由でこのリポジトリから読みこみます。
- `game.js` は、読みこまれた場所を基準にして `assets/` と `bg/` を探します。この3つは、同じ場所に置いたままにしてください。
- 問題・記録・ポイントは、ソーシャルトレイル側（スプレッドシートと Firebase）で管理します。このリポジトリには入りません。
- `VERSION` は、新しい版を調べるときの控えです。

## 公開リポジトリで守ること

このリポジトリは公開しています（jsDelivr は公開リポジトリしか配れないため）。次のものは入れません。

- 生徒の個人名など、だれなのかがわかる情報。生徒は、個人がわからない形（番号・ニックネームなど）で管理します。試しに使うデータの名前も、実在しない名前にします。
- 先生のメールアドレス。
- 画像を作ったときの元のファイル名（作成サービスのユーザー名が入るため）。画像は `prop_cairn_3.webp` のように名前を付けかえてから入れます。
- パスワード・鍵・トークンなどの秘密の値。

## フォルダ

- `game.js` … ゲーム本体（下の手順で作る。ソーシャルトレイルが読みこむファイル）
- `assets/` … 地面の模様・プロップ・道具のアイコン・効果の画像と、その一覧 `list.json`
- `bg/` … 遠景の写真（空・遠い山・中くらいの山・近い山・火山）と、その情報 `info.json`
- `engine/` … 物理エンジンでキャラクターを動かす部分（コースの自動生成 `gen.js`、体と操作 `core.js`、描画 `draw.js`、入力 `input.js`、崩れる足場と落とし物 `lure.js`）と、物理の試しコース（ひな形 `page.html`）。世界の山の表 `wdata.js`・標高 `wdem.js`・天気と時間の計算 `world.js`・作戦からコースを作る `env.js`・山の危険 `alp.js`・登っている間の表示 `dhud.js` もここにある
- `src/` … 本番の画面（問題・滑落・標識・結果など）。`src/t3_hut.js` は山小屋と看板。`src/t3_prep.js` は出発の準備と練習の山。`src/t5_plan.js` は世界地図と作戦の机、`src/t5_log.js` は結果と記録帳、`src/t5_camp.js` は山小屋とキャンプ。`src/t3_vs.js` は「みんなで登る」（2〜4人の対戦。ソーシャルトレイルの Realtime Database の `/trail` の下だけを使う）
- `data/rig.json` … 登山者の姿の見本（実在しない見本の3人）
- `proto/index.html` … 最初の試作。背景と天気の描き方をここから取り出して使う
- `lib/` … 試験のときに使う Matter.js と simplex-noise（本番は jsDelivr から読む）
- `tools/props.py` … 画像を切りぬいて、ゲームで使う大きさの webp にする道具
- `tests/` … 自動で登らせて確かめる試験

## 作り方

```
python3 assemble3.py   # src と engine をまとめる（engine/build.py も動く）
python3 build.py       # game.js と、確かめ用の page.html・t.html を作る
```

- `engine/index.html` … 物理の試しコース（1つのファイルで開ける）
- `t.html` … 本番の画面の確かめ用（ソーシャルトレイルにつながっていないときは、試しの山で動く）。`t.html#fb=<Firebaseのアドレス>&uid=<試しの番号>` で開くと、「みんなで登る」も試せる

試験（Node.js と Playwright が必要）：

```
LV=3 SEED=s0 node tests/tg2.js   # 物理の試しコースを、レベル3で自動で登らせる
MI=0 node tests/tg3.js           # 本番の画面の試しの山を、自動で登らせる
N=4 sh tests/tstat.sh            # レベルごとに、道具を使う・使わない自動プレイを走らせ、スタミナ・酸素・登頂の結果を1行ずつ出す
node tests/tprep.js              # 出発の準備（レベル・予報・持ち物）と練習の山を写して確かめる
node tests/thut.js               # 山小屋：看板・入るか・ごほうびの画面を写して確かめる
node tests/tflow.js fuji 7 0 5    # 世界地図で山をえらんで、作戦・持ち物・登山・結果まで通す（山 月〔0が1月〕 日 出発の時刻 道）
node tests/tw.js                 # 世界の山の道を、物理だけで登る（たくさんの道をまとめて確かめる）
node tests/tvs.js                # みんなで登る：Firebase のまね（tests/fbmock.js）を立て、3人で同じ部屋に入って登らせる
```

## 先生が数値を変えるところ

- `engine/gen.js` の `GEN` … レベルごとの山の高さ、岩壁・一枚岩の高さ、巻き道と近道の数など
- `engine/core.js` の `LEVELS` … レベルごとの風・突風・雨・雪・曲がり角の岩の有無など
- `engine/wdata.js` の `WMT` … 世界の山の表（道・目印・気候・登る季節・風）
- `engine/env.js` の `NVT` … 行動できる時間・時計の進み方・問題を読む間の時計の進み方・うすい空気の効き方・練習の山の部品の順番
- `engine/alp.js` の `ALP` … 手がかり・支点・落石・雪崩・雷・寒さの数
- `src/t5_camp.js` の `CPS` … 山小屋・キャンプの休みの長さと、問題を出す数
- `engine/gen.js` の `LURE` … ミスを誘うしかけ（リズム崩しの間かく、崩れる足場の長さと崩れるまでの秒数、落とし物の数）

## 出典・クレジット

- 道具の標識の絵記号：game-icons.net（CC BY 3.0）、Material Design Icons（Apache License 2.0）。ゲームの山を選ぶ画面にも表示しています。
- 物理エンジン：Matter.js（MIT License）。地形の形：simplex-noise（MIT License）。
- 画像（地面の模様・プロップ・背景）は、作者が生成AIで作ったものです。
- 世界の山の標高：AWS Terrain Tiles（Mapzen）から作りました。もとのデータ：
  - United States 3DEP (formerly NED) and global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey.
  - Global ETOPO1 terrain data U.S. National Oceanic and Atmospheric Administration.
  - Europe terrain data produced using Copernicus data and information funded by the European Union - EU-DEM layers.
  - Australia terrain data © Commonwealth of Australia (Geoscience Australia) 2017.
  - New Zealand terrain data Copyright 2011 Crown copyright (c) Land Information New Zealand and the New Zealand Government (All rights reserved).
- ビンソン山の標高：REMA（Reference Elevation Model of Antarctica。Polar Geospatial Center、CC BY 4.0）。
- 旭岳・宮之浦岳・玉山・キナバル山・シナイ山・オリンポス山・ベン・ネビス山・マウナロア山・チンボラソ山・K2 の標高：Copernicus DEM GLO-30。© DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.
- 世界地図の陸の形：Natural Earth（パブリックドメイン）。
- 気温と降水量：気象庁の平年値（1991〜2020年）、NOAA の観測記録（GHCN）、各国の観測所の平年値。ビンソン山は、およその数です。
- 登山道・植物・季節の事実を確かめた資料の一覧は、ゲームの世界地図の画面の［資料］と、`engine/wdata.js` の各山の `s` に書いてあります。風の強さや、落石・雪崩の起きやすさなどは「ゲームの数」です。

## 利用条件

- このゲームの著作権は、作者（shakai-kyozai）にあります。
- 学校の授業で使うこと、個人で遊ぶことは、自由にできます。
- 次のことをするときは、事前に作者の許可が必要です。
  - ファイルを複製して、別の場所で公開する・配る
  - 内容を作りかえたものを、公開する・配る
  - 販売など、利益を得る目的で使う
- 画像などの素材だけを取り出して使うことは、できません。
- 上の「出典・クレジット」にある他の人の素材は、それぞれの利用条件にしたがいます。
- 連絡は、このリポジトリの Issues にお願いします。
