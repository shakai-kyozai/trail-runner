/* トレイルランナー（ソーシャルトレイルの山登りゲーム。「?page=game」で読みこむ。#game の中に画面を作る） */
(function(){
'use strict';
var CSS="/* ===== トレイルランナーの画面の見た目 =====\n   色：--ink＝こい緑のふち　--navy＝深い緑（道しるべの板）　--yel＝生成り（地図の紙）　--accent＝ロープのだいだい　--ng＝注意の赤　--ok＝できた\n   大きさは、画面の高さを 720 としたときの数（#lay が窓に合わせて全体を拡大・縮小する） */\n#yg{--ink:#18231c;--navy:#2a4434;--navy2:#36573f;--yel:#f3ead2;--panel:#f7f1e1;--paper:#fffaf0;--accent:#e8792f;--accent2:#c65a17;--ok:#3f7d3a;--ng:#b23a28;--line:#d8cdb0;--mute:#5f5a48;--fg:#22301f;--gold:#f2c53d;color-scheme:light;color:var(--fg);font-family:\"BIZ UDPGothic\",\"BIZ UDPゴシック\",sans-serif;width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:#1d2a33}\n#yg,#yg *{box-sizing:border-box}\n#yg [hidden]{display:none!important}\n#yg #ui,#yg .modal{word-break:auto-phrase}\n#wrap{position:relative;overflow:hidden;background:#8cc2df;flex:none}\n#cv{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}\n#lay{position:absolute;left:0;top:0;height:720px;transform-origin:0 0;pointer-events:none}\n#lay>*{pointer-events:auto}#ui{position:absolute;inset:0;pointer-events:none}#ui>*{pointer-events:auto}\n#yg h1,#yg h2,#yg h3,#yg p,#yg ul{margin:0;padding:0}\n#yg p{line-height:1.65}\n.uic{width:22px;height:22px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;vertical-align:-4px}\nkbd{display:inline-flex;align-items:center;justify-content:center;min-width:24px;height:24px;padding:0 6px;border-radius:5px;background:var(--paper);color:var(--ink);border:1.5px solid var(--ink);box-shadow:0 2px 0 #a99d7c;font:bold 14px/1 \"BIZ UDPGothic\",sans-serif;flex:none}\n.small{font-size:14.5px;color:var(--mute)}.sp{flex:1}\n.row{display:flex;gap:12px;flex-wrap:wrap;align-items:center}.row.end{justify-content:flex-end;margin-top:18px!important}\n/* ---- ボタン：.main＝おもなボタン（だいだい）　.b＝ふつう　.s＝小さい　.ic＝帯の中　.dan＝注意 ---- */\n#yg button{font-family:inherit;cursor:pointer}\n#yg .b{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:48px;padding:0 20px;font-size:17px;font-weight:bold;border:2px solid var(--navy);border-radius:10px;background:var(--paper);color:var(--navy);box-shadow:0 3px 0 rgba(24,35,28,.32);transition:background .12s,transform .06s}\n#yg .b:hover:not(:disabled){background:#f3e6c6}\n#yg .b:active:not(:disabled){transform:translateY(2px);box-shadow:0 1px 0 rgba(24,35,28,.32)}\n#yg .b:disabled{opacity:.45;cursor:default}\n#yg .b.main{background:var(--accent);color:#fff;border-color:#7d3710;box-shadow:0 3px 0 #7d3710;text-shadow:0 1px 1px rgba(90,36,6,.55)}\n#yg .b.main:hover:not(:disabled){background:#f28b42}\n#yg .b.on{background:#fbdcb8;border-color:var(--accent2)}\n#yg .b.dan{color:var(--ng);border-color:var(--ng)}\n#yg .b.s{min-height:38px;padding:0 13px;font-size:15px;border-radius:8px}\n#yg .b.ic{min-height:44px;padding:0 13px;font-size:15px;background:rgba(255,255,255,.1);color:var(--yel);border-color:rgba(243,234,210,.45);box-shadow:none}#yg .b.ic:hover{background:rgba(255,255,255,.22)}\n#yg button:focus-visible,#yg [tabindex]:focus-visible{outline:4px solid #2f8fd0;outline-offset:2px}\n/* ---- 画面の骨組み：上の帯・中身・下の帯 ---- */\n.scr{position:absolute;inset:0;display:flex;flex-direction:column}\n.bar1,.bar2{display:flex;align-items:center;gap:12px;padding:0 20px;background:var(--navy);color:var(--yel);flex:none;z-index:2}\n.bar1{height:62px;border-bottom:3px solid var(--ink);box-shadow:inset 0 -5px 0 -2px rgba(243,234,210,.28)}.bar2{height:72px;border-top:3px solid var(--ink)}\n.bar1 h1{font-size:24px;letter-spacing:.06em;white-space:nowrap}.bar1 .sub{font-size:16px;color:#dfe6d6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.bar1 .sub b{color:#fff}\n.bar2 .small{color:#cfdac9}#yg .bar2 .b.main{min-height:54px;font-size:20px;padding:0 30px}\n.keys{display:flex;gap:18px;font-size:14px;color:#dfe6d6}.keys span{display:inline-flex;align-items:center;gap:5px}\n.scr .bdy{flex:1;min-height:0;padding:10px 20px;background:rgba(247,241,225,.95);background-image:repeating-radial-gradient(ellipse at 85% 120%,transparent 0 26px,rgba(122,82,51,.06) 26px 27px)}\n.sheet{background:var(--panel);background-image:repeating-radial-gradient(ellipse at 90% 115%,transparent 0 24px,rgba(122,82,51,.06) 24px 25px);border:2.5px solid var(--ink);border-radius:14px;box-shadow:0 8px 22px rgba(10,18,14,.35);display:flex;flex-direction:column;min-height:0;overflow:hidden}\n.sheet>header{display:flex;align-items:center;gap:14px;justify-content:space-between;background:var(--navy);color:var(--yel);padding:0 18px;height:52px;flex:none;border-bottom:2px solid var(--ink)}.sheet>header h2{font-size:20px;letter-spacing:.05em}\n.cnt{font-size:15px}.cnt b{font-size:22px;color:#ffd98a}\n/* ---- 山を選ぶ ---- */\n.sel .ttl{position:absolute;left:34px;top:34px;width:400px;color:#fff}\n#yg .sel .ttl h1{font-size:43px;letter-spacing:.02em;white-space:nowrap;-webkit-text-stroke:9px var(--ink);paint-order:stroke fill;line-height:1.2}\n#yg .sel .ttl p{font-size:16.5px;font-weight:bold;margin-top:4px;-webkit-text-stroke:5px var(--ink);paint-order:stroke fill;white-space:nowrap}\n.sel .side{position:absolute;left:34px;top:148px;display:flex;flex-direction:column;gap:10px;width:216px}\n#yg .sel .side .b{justify-content:flex-start;min-height:52px}.sel .side span{text-align:left;line-height:1.35}.sel .side small{display:block;font-size:12.5px;font-weight:normal;opacity:.9;text-align:left}\n.sel .sheet{position:absolute;left:min(37%,480px);right:26px;top:24px;bottom:54px}\n.mts{flex:1;min-height:0;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:10px}\n.mtc{display:flex;align-items:center;gap:16px;background:var(--paper);border:2px solid var(--line);border-radius:12px;padding:9px 14px 9px 9px;flex:none}\n.mtc:hover,.mtc:focus-within{border-color:var(--accent)}\n.mtp{width:104px;height:84px;flex:none;border-radius:10px;border:2px solid var(--ink)}\n.mtc .n{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}.mtc .n>b{font-size:19px;line-height:1.3}.meta{font-size:14.5px;color:var(--mute);display:flex;align-items:center;gap:6px;flex-wrap:wrap}.meta .uic{width:17px;height:17px}.mtc.done .st{color:var(--ok);font-weight:bold}\n.mtc .bt{display:flex;flex-direction:column;gap:7px;width:178px;flex:none}#yg .mtc .bt .b{min-height:40px;font-size:15.5px;padding:0 10px}\n.pips{display:inline-flex;gap:3px;margin-left:4px}.pips i{width:0;height:0;border:6px solid transparent;border-top:0;border-bottom:11px solid #d5cbb0}.pips i.on{border-bottom-color:var(--accent)}\n.kf{position:absolute;left:34px;right:28px;bottom:14px;display:flex;justify-content:space-between;align-items:center}.kf .keys{color:#fff;text-shadow:0 1px 3px #000}.crd{font-size:11.5px;color:#fff;opacity:.9;text-shadow:0 1px 3px #000}\n.dev{padding:6px 14px;font-size:13px;border-top:1px dashed var(--line);flex:none}.dev summary{cursor:pointer}.dev .row{gap:6px;margin-top:6px}#yg .dev .b{min-height:30px;font-size:13px;padding:0 9px}\n.note{display:flex;gap:10px;background:#efe6cc;border-left:6px solid var(--navy);border-radius:8px;padding:12px 14px;line-height:1.65;font-size:17px;margin:10px 0!important}.note .uic{margin-top:3px}.note.sm{margin:10px 12px 0!important;font-size:15px}.note.warn{border-color:var(--ng);background:#f6dcd3}.note span b{display:block}\n/* ---- 重ねるカード ---- */\n.ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(12,20,16,.42)}#ui>.ov.top{background:none;align-items:flex-start;padding-top:14px}\n.card{background:var(--panel);background-image:repeating-radial-gradient(ellipse at 88% 115%,transparent 0 24px,rgba(122,82,51,.06) 24px 25px);border:2.5px solid var(--ink);border-radius:16px;box-shadow:0 14px 40px rgba(6,12,9,.55);padding:22px 26px;width:760px;max-width:96%;max-height:97%;overflow:auto;animation:cin .16s ease-out}\n@keyframes cin{from{transform:translateY(14px) scale(.98);opacity:0}}\n.card.sm{width:440px}.card.md{width:680px}.card.lg{width:880px}.card.xl{width:1120px}.card.load{text-align:center;font-size:18px;width:420px}\n#yg .card h2{font-size:24px;letter-spacing:.04em;color:var(--navy);display:flex;align-items:center;gap:10px;padding-bottom:10px;border-bottom:3px solid var(--navy);margin-bottom:14px}#yg .card h2.ng{color:var(--ng);border-color:var(--ng)}#yg .card h2.ok{color:var(--ok);border-color:var(--ok)}\n.card p{font-size:17px;margin-bottom:8px!important}.card p.small{font-size:15px}\n#yg h3{font-size:16px;color:var(--navy);border-left:5px solid var(--accent);padding-left:9px;margin:12px 0 7px}\n.two{display:flex;gap:22px;align-items:center}.two>div{flex:1}.fig{flex:none}canvas.fig{width:auto}\n.two canvas{width:200px;height:230px}\n.menu{display:flex;flex-direction:column;gap:11px}#yg .menu .b{min-height:54px;font-size:18px;justify-content:flex-start;padding-left:26px}\n.sets{display:grid;gap:12px}.sets>div{display:grid;grid-template-columns:172px auto 1fr;align-items:center;gap:14px}.sets>div>b{display:flex;gap:9px;align-items:center;font-size:17px}.sets small{color:var(--mute);font-size:13.5px}\n.seg{display:inline-flex}#yg .seg .b{border-radius:0;box-shadow:none;margin-left:-2px;min-width:78px}#yg .seg .b:first-child{border-radius:9px 0 0 9px}#yg .seg .b:last-child{border-radius:0 9px 9px 0}#yg .seg .b.on{background:var(--navy);color:var(--yel);border-color:var(--navy)}\n.hgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}.hc{display:flex;gap:12px;align-items:center;background:var(--paper);border:2px solid var(--line);border-radius:12px;padding:6px 12px 6px 6px}.hc canvas{width:88px;height:88px;background:#b9dcec;border-radius:9px;flex:none}.hc b{font-size:17px;margin-right:9px}.hc .ks{display:inline-flex;gap:4px;align-items:center}.hc small{display:block;font-size:13.5px;line-height:1.5;color:var(--mute);margin-top:4px}\n.hx{display:grid;grid-template-columns:1fr 1fr;gap:5px 24px;margin-top:12px}.hx>div{display:grid;grid-template-columns:24px 66px 1fr;gap:8px;align-items:start;font-size:14px;line-height:1.5}.hx .uic{width:20px;height:20px;color:var(--accent2)}.hx small{font-size:13.2px}\n/* ---- 問題 ---- */\n.tag{display:inline-flex;align-items:center;gap:5px;background:var(--navy);color:var(--yel);border-radius:6px;font-weight:bold;font-size:14.5px;padding:4px 10px;flex:none}.tag.g{background:#8a5a00}\n.qcard{width:980px;max-width:calc(100% - 156px)!important;padding:14px 20px 16px;position:relative;overflow:visible}.qh{display:flex;align-items:center;gap:11px;font-size:16px}.qt{display:inline-flex;align-items:center;gap:5px;font-size:15px;color:var(--navy);font-weight:bold}.qt b{font-size:27px;min-width:1.25em;text-align:right;font-variant-numeric:tabular-nums}.qt.hot{color:var(--ng)}\n.bar{height:9px;background:rgba(24,35,28,.16);border-radius:5px;overflow:hidden;margin:9px 0 10px}.bar i{display:block;height:100%;background:var(--accent);border-radius:5px}.bar i.hot{background:var(--ng)}\n#yg .q{font-size:23px;line-height:1.5;font-weight:bold;margin:2px 0 13px!important}#yg .q.s{font-size:17px;font-weight:normal;margin:0 0 10px!important}\n.ch{display:grid;grid-template-columns:1fr 1fr;gap:10px}\n#yg .ch button{display:flex;align-items:center;gap:13px;font-size:20px;font-weight:bold;text-align:left;padding:8px 14px;min-height:58px;border:2px solid var(--navy);border-radius:11px;background:var(--paper);color:var(--fg);box-shadow:0 3px 0 rgba(24,35,28,.3)}\n#yg .ch button:hover:not(:disabled){background:#fbe6c8;border-color:var(--accent2)}.ch kbd{min-width:30px;height:30px;font-size:17px}\n#yg .ch button:disabled{cursor:default;opacity:.55}#yg .ch button.ok{opacity:1;background:#d9ecc9;border-color:var(--ok);color:#1f4a1c}#yg .ch button.ng{opacity:1;background:#f5d3ca;border-color:var(--ng);color:#7a1f12}#yg .ch button.cut{text-decoration:line-through;opacity:.3}\n.vsq{color:var(--ok)!important;font-weight:bold;margin:6px 0 0!important;min-height:0}.vsq:empty{display:none}\n.stamp{position:absolute;right:26px;bottom:-34px;font-size:34px;font-weight:bold;padding:6px 26px;border-radius:12px;border:4px solid;background:#fff;transform:rotate(-5deg);animation:stp .22s cubic-bezier(.2,1.6,.4,1)}.stamp.ok{color:var(--ok)}.stamp.ng{color:var(--ng)}\n@keyframes stp{from{transform:rotate(-14deg) scale(2);opacity:0}}\n.ans{display:flex;align-items:center;gap:14px;flex-wrap:wrap;background:#d9ecc9;border:2px solid var(--ok);border-radius:11px;padding:10px 16px}.ans span{font-size:14.5px;color:var(--ok);font-weight:bold}.ans>b{font-size:24px}.ans small{margin-left:auto;color:var(--mute);font-size:14.5px}\n.res{display:flex;align-items:center;gap:8px}.res b{margin-right:4px}.res.bad{color:var(--ng)}.res.good{color:var(--ok)}\n#yg .wait:disabled{opacity:1;color:#fff;background:linear-gradient(90deg,var(--accent) 50%,#a99a80 50%) 100% 0/200% 100%;border-color:#7d6a4c;box-shadow:0 3px 0 #7d6a4c;animation:wt var(--w) linear forwards}@keyframes wt{to{background-position:0 0}}\n.rw{display:flex;gap:12px}#yg .rw .b{flex:1;flex-direction:column;gap:6px;padding:12px;min-height:170px;position:relative;font-size:16px}.rw kbd{position:absolute;left:9px;top:9px}.rw .im{height:58px;display:flex;align-items:center;color:var(--accent2)}.rw img{height:58px}.rw small{font-size:13px;font-weight:normal;line-height:1.5;color:var(--mute)}\n.card.mk{width:940px}.ic{display:flex;gap:10px}#yg .card.mk .ic .b{min-height:54px;width:66px;padding:0}.phs{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.phs>div{display:flex;flex-direction:column;gap:7px}.phs small{font-weight:bold;color:var(--mute);font-size:14px}#yg .phs .b{font-size:14.5px;min-height:44px;padding:6px 11px;text-align:left;justify-content:flex-start;line-height:1.4}\n/* ---- 準備 ---- */\n.pr .bdy{display:flex;flex-direction:column;gap:9px}\n.lvrow{display:grid;grid-template-columns:repeat(5,1fr);gap:9px}#yg .lvrow .b{min-height:58px;padding:5px 12px;justify-content:flex-start;text-align:left;position:relative;gap:10px;font-size:15.5px;color:var(--navy)}.lvrow small{display:block;white-space:nowrap;font-size:12.5px;color:var(--mute);font-weight:normal;margin-top:2px}.lvrow em{position:absolute;right:-4px;top:-8px;font-style:normal;font-size:12px;background:var(--gold);color:var(--ink);border:1.5px solid var(--ink);border-radius:6px;padding:1px 7px}#yg .lvrow .b:disabled.on{opacity:1}\n#prep{flex:1;min-height:0}.prep{display:grid;grid-template-columns:296px minmax(0,1fr);gap:14px;height:100%}\n.cond{display:flex;flex-direction:column;min-height:0}#yg .cond h3{margin:9px 0 6px}.wx{display:flex;gap:11px;align-items:center;font-size:14px;line-height:1.5!important;background:#dcebf2;border:2px solid #7fa9be;border-radius:11px;padding:8px 12px!important}.wx b{display:block;font-size:17px}.wx .uic{color:#2b6d92}\n.road{display:flex;flex-wrap:wrap;gap:6px}.road span{display:inline-flex;align-items:center;gap:6px;font-size:14px;background:var(--paper);border:1.5px solid var(--line);border-radius:16px;padding:3px 11px 3px 8px;cursor:help}.road b{font-size:16px;color:var(--accent2)}.road .uic{color:var(--navy2)}\n.need{list-style:none;display:grid;gap:4px}.need li{display:flex;align-items:center;gap:9px;background:var(--paper);border:1.5px solid var(--line);border-radius:9px;padding:2px 9px 2px 7px;cursor:help;color:#8b8472}.need img{width:30px;height:30px;object-fit:contain}.need span{flex:1;line-height:1.3}.need b{font-size:14.5px;color:var(--fg);margin-right:7px}.need small{font-size:12.5px;color:var(--mute)}.need li.has{border-color:#8db877;background:#eaf4df;color:var(--ok)}.need li.warn{border-color:var(--ng);background:#f9ddd4;color:var(--ng)}\n.invw{min-width:0;display:flex;flex-direction:column;gap:7px}.pmsg{font-size:14.5px!important;color:var(--mute);min-height:24px}.warnp{color:var(--ng)!important;font-weight:bold}\n/* 持ち物の画面は、暗い地に細い線だけの、かざりの少ない見た目（engine/inv.js の INVCSS） */\n#yg .inv h4{all:unset;display:block;margin:0 0 4px;font-size:13px;font-weight:bold;color:#b8c4ad;letter-spacing:.06em;border-bottom:1px solid #5d6e61;padding-bottom:3px}\n#yg .inv .stash .tile:focus-visible{outline-offset:-3px}\n/* ---- 結果 ---- */\n.rs{display:grid;grid-template:64px minmax(0,1fr) 72px/420px minmax(0,1fr)}.rs.win{background:linear-gradient(rgba(16,30,22,.1),rgba(16,30,22,.35))}.rs.lose{background:rgba(16,22,26,.45)}\n.rsh{grid-column:1/-1;display:flex;align-items:center;gap:20px;padding:0 28px;color:var(--yel);background:var(--accent2);border-bottom:3px solid var(--ink)}.rs.lose .rsh{background:#7a2c1d}.rsh h1{font-size:29px;letter-spacing:.06em}.rsh .sub{font-size:17px}\n.rsl{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:0 10px 14px 26px;min-height:0}.rsl canvas{width:340px;height:auto;aspect-ratio:1;flex:0 1 auto;min-height:0;margin-bottom:-14px;object-fit:contain;object-position:bottom}\n.pt{width:100%;background:var(--panel);border:2.5px solid var(--ink);border-radius:14px;padding:11px 18px;text-align:center;font-size:15px;box-shadow:0 6px 18px rgba(0,0,0,.35)}.pt>b{font-size:42px;line-height:1.1;color:var(--accent2);margin:0 8px;vertical-align:-6px}.pt p{margin-top:4px!important}.ach{color:#8a5a00;font-weight:bold}\n.rsr{margin:14px 26px 14px 12px;background:var(--panel);border:2.5px solid var(--ink);border-radius:14px;padding:14px 18px;display:flex;flex-direction:column;min-height:0;box-shadow:0 6px 18px rgba(0,0,0,.35)}\n.stg{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:9px}.stt{position:relative;background:var(--paper);border:2px solid var(--line);border-radius:11px;padding:8px 12px 8px 42px;line-height:1.3}.stt .uic{position:absolute;left:11px;top:11px;color:var(--accent2)}.stt small{display:block;font-size:13px;color:var(--mute)}.stt b{font-size:23px;white-space:nowrap}.stt i{font-style:normal;font-size:14px;font-weight:normal}.stt em{display:block;font-style:normal;font-size:12.5px;color:var(--mute)}\n.wh{display:flex;justify-content:space-between;align-items:center;margin-top:8px}.wr{flex:1;min-height:80px;overflow:auto;display:flex;flex-direction:column;gap:8px;padding-right:4px}.wr>div{background:var(--paper);border:1.5px solid var(--line);border-left:6px solid var(--ok);border-radius:9px;padding:8px 14px}.wr p{font-size:15.5px;line-height:1.5}.wr b{display:flex;align-items:center;gap:6px;color:var(--ok);font-size:17px;margin:2px 0}.wr small{font-size:14.5px;line-height:1.55;display:block}\ntable.res{border-collapse:collapse;width:100%;font-size:15px}table.res td{border-bottom:1px solid var(--line);padding:3px 6px}\n.rs .bar2{grid-column:1/-1}.rmap{width:100%;height:200px;border-radius:11px;border:2px solid var(--line);margin-top:9px;flex:none;display:block;background:#cfe6f0}.wr>div.okq{border-left-color:var(--line)}.wr>div.okq b{color:var(--navy)}.wr>div.ngq p::before{content:'まちがい';font-size:12px;font-weight:bold;color:#fff;background:var(--ng);border-radius:5px;padding:2px 7px;margin-right:8px;vertical-align:1px}\n/* ---- みんなで登る ---- */\n.two2{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:16px;padding:18px 24px!important;background:none!important}.two2 .sheet{align-self:start;max-height:100%}.two2 .note{margin:14px!important}\n.how ul{list-style:none;padding:14px 18px!important;display:grid;gap:14px}.how li{display:flex;gap:11px;font-size:16px;line-height:1.65}.how .uic{color:var(--accent2);margin-top:3px}\n.vsl{display:flex;flex-direction:column;gap:9px;padding:12px;overflow:auto}.card .vsl{padding:0}.vsr{display:flex;align-items:center;gap:12px;border:2px solid var(--line);border-radius:11px;padding:6px 14px;background:var(--paper);font-size:15px}.vsr img{width:40px;height:48px;flex:none}.vsr .vsn{flex:1;min-width:0;line-height:1.35}.vsr small{color:var(--mute)}\n.vsl.h{flex-direction:row;padding:0;overflow:visible;gap:9px}.vsl.h .vsr{flex:1;min-width:0;padding:2px 10px;gap:8px;font-size:14px}.vsl.h .vsr img{width:32px;height:38px}.vsl.h .tag{font-size:12px;padding:2px 7px}.vsl.h .vsn{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.room .bar1 h1{font-size:21px}#yg .room .lvrow .b{min-height:50px}#yg .room .cond h3{margin:5px 0 4px}\n.vsb{display:inline-flex;align-items:center;justify-content:center;width:25px;height:25px;border-radius:50%;color:#fff;font-weight:bold;font-size:14px;flex:none;border:2px solid var(--ink)}\n.vsready{color:var(--ok);font-weight:bold;white-space:nowrap}.cd{text-align:center}.cdn{display:block;font-size:96px;line-height:1.1;color:var(--accent2)}.cd .vsl{margin-top:8px;text-align:left}\n.vsh{position:absolute;right:92px;top:210px;width:290px;display:flex;flex-direction:column;gap:9px}.vshc{background:var(--panel);border:2.5px solid var(--ink);border-radius:12px;padding:10px 12px;box-shadow:0 6px 16px rgba(0,0,0,.4)}.vshc p{font-size:14.5px;margin:4px 0 6px!important}.vshb{display:flex;flex-direction:column;gap:6px}\n/* ---- 知らせ・説明の札・指で遊ぶボタン ---- */\n.toast{position:absolute;left:50%;top:18px;transform:translateX(-50%);width:max-content;max-width:470px;background:rgba(30,50,38,.95);color:#fbf6e8;border:2px solid var(--ink);border-radius:13px;box-shadow:0 5px 16px rgba(0,0,0,.4);font-weight:bold;font-size:16.5px;line-height:1.55;padding:10px 20px;text-align:center;pointer-events:none!important;animation:cin .16s ease-out;word-break:auto-phrase}.toast .small,.toast small{color:#c9d6c4!important;font-weight:normal;font-size:14px}.toast b{color:#ffd08a}.toast .big{font-size:30px;letter-spacing:.06em}\n.tip2{position:absolute;max-width:330px;width:max-content;background:#18231c;color:#f6f0de;border-radius:9px;padding:8px 13px;font-size:14px;line-height:1.55;pointer-events:none!important;z-index:60;box-shadow:0 5px 16px rgba(0,0,0,.45)}\n#yg #hbMenu{position:absolute;right:14px;top:16px;width:50px;height:50px;border-radius:13px;border:2px solid var(--ink);background:rgba(30,50,38,.92);color:var(--yel);display:flex;align-items:center;justify-content:center;padding:0}#yg #hbMenu:hover{background:var(--navy2)}\n.pad{position:absolute;bottom:14px;display:flex;gap:12px;align-items:flex-end;pointer-events:none!important}.pad button{pointer-events:auto;width:86px;height:86px;border-radius:50%;font-size:16px;font-weight:bold;line-height:1.25;padding:0;background:rgba(30,50,38,.78);color:#fbf6e8;border:2.5px solid rgba(243,234,210,.75);touch-action:none;user-select:none;-webkit-user-select:none}\n.pad button.on,.pad button:active{background:var(--accent)}#padL{left:18px}#padL button{font-size:26px}#padR{right:88px}#padR .big{width:104px;height:104px;font-size:18px}#padR .p-hand{width:100px;height:100px;font-size:19px}#padR .p-wipe,#padR .p-brace,#padR .p-pick{background:rgba(200,90,23,.92)}\n.modal{z-index:40}.invov{z-index:30!important}\n#padR .p-brace{position:absolute;right:52px;bottom:116px}\n#padR.hands{left:24px;right:90px;bottom:16px;justify-content:space-between}#padR.hands .p-hand{width:120px;height:120px;color:transparent;background:none;border:0}#padR.hands .p-hand:active,#padR.hands .p-hand.on{background:rgba(255,255,255,.18)}#padR.hands .p-wipe{position:absolute;right:16px;bottom:132px}\n.vsx{display:flex;flex-direction:column;align-items:flex-end;gap:3px;white-space:nowrap;flex:none}.vsx>span:last-child{display:flex;gap:4px}\n#ui:has(.qcard)~.vsh{top:auto;bottom:20px}\n#lay.nar .toast{top:128px}\n", MARKUP="<div id=\"wrap\">\n  <canvas id=\"cv\" width=\"1280\" height=\"720\"></canvas>\n  <div id=\"lay\">\n    <button id=\"hbMenu\" type=\"button\" hidden aria-label=\"メニュー（Esc）\"></button>\n    <div class=\"pad\" id=\"padL\" hidden><button data-k=\"L\" aria-label=\"左へ\">◀</button><button data-k=\"R\" aria-label=\"右へ\">▶</button></div>\n    <div class=\"pad\" id=\"padA\" hidden></div>\n    <div class=\"pad\" id=\"padR\" hidden><button data-a=\"WIPE\" class=\"p-wipe\">雪を<br>ぬぐう</button><button data-k=\"D\" class=\"p-brace\">しゃがむ</button><button data-t=\"LH\" class=\"p-pick p-hand\">左手</button><button data-t=\"RH\" class=\"p-hand\">右手</button><button data-k=\"S\" class=\"p-walk\">ダッシュ</button><button data-a=\"JUMP\" class=\"p-walk big\">ジャンプ</button></div>\n    <div id=\"ui\" lang=\"ja\"></div>\n  </div>\n</div>\n";
var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
if(!document.querySelector('link[href*="BIZ+UDPGothic"]')){var lk=document.createElement('link');lk.rel='stylesheet';lk.href='https://fonts.googleapis.com/css2?family=BIZ+UDPGothic:wght@400;700&display=swap';document.head.appendChild(lk)}
var host=document.getElementById('game')||document.body;var root=document.createElement('div');root.id='yg';root.innerHTML=MARKUP;host.appendChild(root);
var ld=document.getElementById('gameLoading');if(ld)ld.remove();
try{var cs=document.currentScript&&document.currentScript.src;if(cs&&/^https?:/.test(cs))window.__yamaBase=cs.replace(/[^\/]*$/,'')}catch(e){}
function ldjs(u,has){return new Promise(function(ok){if(has())return ok();var sc=document.createElement('script');sc.src=u;sc.onload=ok;sc.onerror=ok;document.head.appendChild(sc);setTimeout(ok,8000)})}
window.__yamaLibs=Promise.all([ldjs('https://cdn.jsdelivr.net/npm/simplex-noise@2.4.0/simplex-noise.js',function(){return !!window.SimplexNoise}),ldjs('https://cdn.jsdelivr.net/npm/matter-js@0.19.0/build/matter.min.js',function(){return !!window.Matter})]);
})();
(function(){
'use strict';
/* ===== ゲームの中の調整値（教員が変える数値は rules に入れ、ここには入れない） ===== */
const TUNE={
  speed:165, dash:1.7, upV:70, downV:120, dMax:170, C:4, totalLen:10600,
  // スタミナ（回復しない。食料で1回だけ少し回復）
  st:{max:100,dash:9,up:5,down:2.5,move:.7,slip:5,food:20,rest:15,tiredSpeed:.55},
  // トレイルの外（手前の斜面）の地面
  terrain:{grass:{name:'草地',mul:.7},brush:{name:'雑木林',mul:.5},rock:{name:'岩場',mul:.4},scree:{name:'ガレ場',mul:.45},snow:{name:'雪の斜面',mul:.5},ash:{name:'火山れき',mul:.45}},
  // 地帯。ev＝その地帯で起きる危険、len＝長さの割合、rise＝のぼりの急さ
  zone:{
    forest:{name:'樹林帯',len:1200,off:'brush',ev:null,rise:.10,hint:'樹林帯です。倒れた木は、左足（D）と右足（K）を順に押してまたぎます。スペースを押している間はダッシュできますが、スタミナが減ります。'},
    rock:{name:'岩場',len:2500,off:'rock',ev:null,rise:.17,hint:'岩場です。トレイルに影が出たら、上から石が落ちてきます。崖は、岩のある側の手（左手（F）か右手（J））を出して登ります。'},
    scree:{name:'ガレ場',len:2100,off:'scree',ev:null,rise:.14,hint:'ガレ場です。ひびの入った足場の上は、ダッシュせずに歩きます。急な斜面は、左足（D）と右足（K）を交互に押して、一歩ずつ登ります。'},
    ash:{name:'火山れきの斜面',len:2100,off:'ash',ev:null,rise:.15,hint:'火山の斜面です。影が出たら、噴石が落ちてきます。急な斜面は、左足（D）と右足（K）を交互に押して登ります。'},
    snow:{name:'雪の斜面',len:2300,off:'snow',ev:null,rise:.12,hint:'雪の斜面です。ダッシュすると足をすべらせます。クレバス（雪のさけ目）の上の雪の橋は、ダッシュせず、止まらずに渡ります。'},
    ridge:{name:'稜線',len:2100,off:'grass',ev:null,rise:.07,hint:'稜線です。両側が切れ落ちています。岩を乗りこえるときに手足をまちがえると、滑落の危険があります。「風が来ます」と出たら、↓を押し続けてかがみます。'},
    top:{name:'山頂直下',len:900,off:'rock',ev:null,rise:.1,hint:'山頂直下の岩場です。けわしい岩を、手と足で乗りこえて登ります。'},
    crater:{name:'火口のふち',len:900,off:'ash',ev:null,rise:.08,hint:'火口のふちです。けわしい岩を乗りこえて、頂上をめざします。'}
  },
  // 山のレベル（ソーシャルトレイルから mountains[].level で受け取る。ないときは 3）
  // cliffs＝崖の数、cliffH＝崖の高さ、steep＝急斜面のある地帯、slab＝手と足を組み合わせて登る岩の数、
  // same＝崖で同じ手を2回続けて使う割合、loose＝もろい岩の割合、rock＝落石の多さ、big＝かならず問題が出る大きなできごと
  level:{
    1:{name:'晴れ',rugged:{n:1,h:[22,34],seq:2,crev:0},zones:['forest','rock','scree','ridge','top'],wx:{},cliffs:1,cliffH:[110,150],rope:0,ice:0,steep:[],slab:0,same:.1,loose:.1,rock:.6,big:['collapse']},
    2:{name:'雨',rugged:{n:1.3,h:[24,40],seq:3,crev:0},zones:['forest','rock','scree','ridge','top'],wx:{rain:{forest:1,rock:.7,scree:.4}},cliffs:2,cliffH:[130,170],rope:1,ice:0,steep:['scree'],slab:0,same:.15,loose:.15,rock:.8,big:['flood','collapse']},
    3:{name:'雨・雪',rugged:{n:1.6,h:[26,46],seq:3,crev:2},zones:['forest','rock','scree','snow','ridge','top'],wx:{rain:{forest:.7},snow:{snow:.8,ridge:.5,top:.3}},cliffs:2,cliffH:[140,190],rope:1,ice:1,steep:['scree','snow'],slab:0,same:.2,loose:.2,rock:.9,big:['collapse','avalanche']},
    4:{name:'雨・雪・雷',rugged:{n:2,h:[30,52],seq:4,crev:3},zones:['forest','rock','scree','snow','ridge','top'],wx:{rain:{forest:1,rock:.8},snow:{snow:.9},storm:{ridge:1,top:.6}},cliffs:2,cliffH:[150,210],rope:1,ice:1,steep:['scree','snow'],slab:1,same:.25,loose:.25,rock:1,big:['flood','collapse','avalanche','lightning'],thin:['ridge','top']},
    5:{name:'噴火・火山灰・雪',rugged:{n:2,h:[30,52],seq:4,crev:2},zones:['forest','rock','ash','snow','ridge','crater'],wx:{rain:{forest:.5},snow:{snow:.6},ash:{ash:1,ridge:.6,crater:1}},erupt:true,cliffs:2,cliffH:[150,210],rope:1,ice:1,steep:['ash','snow'],slab:1,same:.25,loose:.3,rock:1,big:['collapse','eruption','avalanche'],thin:['ridge','crater']}
  },
  bigZone:{collapse:'rock',flood:'forest',avalanche:'snow',lightning:'ridge',eruption:'ash'},
  // 危険。big:1 は地図に仕掛けた大きなできごと（かならず問題が出る）。それ以外は、自分のミスで起きる
  ev:{
    hypoxia:{name:'高山病',pre:.8,death:'slide',lead:'空気がうすく、目の前が暗くなりました！',ok:'深呼吸をして、意識を保ちました。酸素ボンベを使います。',head:'正しく答えると、意識を保てます。'},
    scramble:{name:'岩の乗りこえ',pre:.5,death:'slide',lead:'岩をつかみそこねて、体が宙に出ました！',ok:'岩にしがみつきました。',head:'正しく答えると、岩にしがみつけます。'},
    crevasse:{name:'クレバス',pre:.7,death:'drop',lead:'雪の橋がくずれて、クレバスに落ちかけました！',ok:'ピッケルで体を支えて、はい上がりました。',head:'正しく答えると、クレバスからはい上がれます。'},
    swing:{name:'ロープ',pre:.45,death:'drop',lead:'風でロープが大きく振られました！',ok:'岩をけって、ロープの揺れを止めました。',head:'正しく答えると、ロープの揺れを止められます。'},
    ice:{name:'凍った斜面',pre:.6,death:'slide',lead:'アイゼンなしで氷にのって、足がすべりました！',ok:'ピッケルを突きさして止まりました。アイゼンをつけてから進みます。',head:'正しく答えると、ピッケルを突きさして止まれます。'},
    handslip:{name:'崖',pre:.45,death:'drop',lead:'手がすべりました！',ok:'もう一度、岩をつかみました。',head:'正しく答えると、岩をつかみ直せます。'},
    loose:{name:'もろい岩',pre:.45,death:'drop',lead:'つかんでいた岩がくずれました！',ok:'となりの岩をつかみました。',head:'正しく答えると、となりの岩をつかめます。'},
    footslip:{name:'急な斜面',pre:.55,death:'slide',lead:'足がすべりました！',ok:'ふみとどまりました。',head:'正しく答えると、ふみとどまれます。'},
    rockhit:{name:'落石',pre:.2,death:'burst',lead:'岩が落ちてきます！',ok:'ぎりぎりで岩をよけました。',head:'正しく答えると、岩をよけられます。'},
    bombhit:{name:'噴石',pre:.2,death:'burst',lead:'噴石が飛んできます！',ok:'ぎりぎりで噴石をよけました。',head:'正しく答えると、噴石をよけられます。'},
    blow:{name:'強風',pre:.55,death:'blown',lead:'風にあおられました！',ok:'岩にしがみつきました。',head:'正しく答えると、岩にしがみつけます。'},
    crumble:{name:'くずれる足場',pre:.55,death:'slide',lead:'足場がくずれました！',ok:'岩にしがみついて、トレイルにもどりました。',head:'正しく答えると、岩にしがみつけます。'},
    slip:{name:'雪の斜面',pre:.8,death:'slide',lead:'雪で足をすべらせました！',ok:'ピッケルを雪に突きさして止まりました。↑を押して、トレイルまで登ります。',head:'正しく答えると、ピッケルを突きさして止まれます。'},
    collapse:{name:'岩場の崩落',big:1,pre:1.4,death:'burst',lead:'岩場がくずれます！大きな岩がなだれ落ちてきます！',ok:'岩のかげに飛びこんで、崩落をさけました。',head:'正しく答えると、岩のかげに飛びこめます。'},
    flood:{name:'鉄砲水',big:1,pre:1.0,death:'swept',lead:'沢の水が、いきなり増えてきました！',ok:'岩の上に跳びうつって、水をよけました。',head:'正しく答えると、岩の上に跳びうつれます。'},
    avalanche:{name:'雪崩',big:1,pre:1.4,death:'avalanche',lead:'雪崩です！雪が流れ落ちてきます！',ok:'ピッケルを突きさして、雪崩にたえました。',head:'正しく答えると、ピッケルを突きさしてたえられます。'},
    lightning:{name:'落雷',big:1,pre:1.0,death:'strike',lead:'雷が近づいています！',ok:'稜線から下りて、姿勢を低くしました。↑を押すと、トレイルにもどります。',head:'正しく答えると、稜線から下りて雷をさけられます。'},
    eruption:{name:'噴火',big:1,pre:1.4,death:'burst',lead:'山が噴火しました！噴石がふってきます！',ok:'大きな岩のかげにかくれました。',head:'正しく答えると、岩のかげにかくれられます。'}
  },
  items:[{id:'rope',name:'ロープ',slot:'手に持つ',eq:.5},{id:'cramp',name:'アイゼン',slot:'くつにつける',eq:1.2},{id:'oxy',name:'酸素ボンベ',slot:'マスクをつける',eq:.6},{id:'food',name:'食料',slot:'座って食べて休む（1回）',eq:0}],
  oxyUse:1.6, breathUp:6, breathDown:10,
  hold:24, step:22, slabStep:26, ropeStep:16, ropeH:[200,250],   // 崖の1手で登る高さ、急斜面の1歩、岩の1回
  icons:['旗','星','注意','しずく','矢印','花'],
  noteMin:3, playerW:56, playerH:67,
  walkStyle:'choko'   // 歩き方：'choko'＝体を左右にふって足もとだけ ちょこちょこ／'bura'＝脚だけ ぶらぶら
};
// 使うライブラリ：simplex-noise 2.4.0（MIT ライセンス、Jonas Wagner）。山の質感・雲・噴煙のもようを作る。読みこめないときは、中の簡単なノイズで代える

/* ===== ソーシャルトレイルの関数（試作では まねをする仮の関数） ===== */
/* 試しの設定（ソーシャルトレイルにつながっていないときだけ使う） */
const MOCKOPT={sample:0,blood:true,closed:false,teacher:false};
const SAMPLES=[{"name": "A：ヘルメット・男子・何も買っていない", "avatar": {"wear": 2, "pack": 1, "hat": 2, "skin": 0, "face": 1, "sex": 1, "eq": {}}, "svg": "<g><ellipse cx=\"50\" cy=\"117\" rx=\"30\" ry=\"3.5\" fill=\"rgba(0,0,0,.14)\"/><rect x=\"22\" y=\"58\" width=\"56\" height=\"34\" rx=\"8\" fill=\"#7a5230\"/><path d=\"M37 97 h11 v14 h-11z M52 97 h11 v14 h-11z\" fill=\"#3b4650\"/><rect x=\"33\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#5a3b25\"/><rect x=\"50\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#5a3b25\"/><path d=\"M30 62 Q50 56 70 62 L72 99 Q50 103 28 99z\" fill=\"#e2b934\"/><path d=\"M50 61 v38\" stroke=\"rgba(0,0,0,.22)\" stroke-width=\"1.5\"/><circle cx=\"25\" cy=\"84\" r=\"6.5\" fill=\"#e2b934\"/><circle cx=\"75\" cy=\"84\" r=\"6.5\" fill=\"#e2b934\"/><circle cx=\"50\" cy=\"38\" r=\"23\" fill=\"#f6d2b3\"/><circle cx=\"37\" cy=\"47\" r=\"3.5\" fill=\"#f19c8b\" opacity=\".55\"/><circle cx=\"63\" cy=\"47\" r=\"3.5\" fill=\"#f19c8b\" opacity=\".55\"/><path d=\"M27 31 Q27 40 30 45 L33 32z M73 31 Q73 40 70 45 L67 32z\" fill=\"#3a2a20\"/><path d=\"M24 36 Q24 6 50 6 Q76 6 76 36z\" fill=\"#e2b934\" stroke=\"#1c252c\" stroke-width=\"1.4\"/><path d=\"M25 32 Q50 27 75 32 L76 36 L24 36z\" fill=\"rgba(0,0,0,.28)\"/><rect x=\"47\" y=\"10\" width=\"6\" height=\"11\" rx=\"3\" fill=\"rgba(0,0,0,.45)\"/><rect x=\"36\" y=\"14\" width=\"5\" height=\"9\" rx=\"2.5\" fill=\"rgba(0,0,0,.4)\" transform=\"rotate(-20 38.5 18.5)\"/><rect x=\"59\" y=\"14\" width=\"5\" height=\"9\" rx=\"2.5\" fill=\"rgba(0,0,0,.4)\" transform=\"rotate(20 61.5 18.5)\"/><path d=\"M28 34 h4 M68 34 h4\" stroke=\"#ffd34a\" stroke-width=\"2.5\"/><circle cx=\"42\" cy=\"40\" r=\"4.5\" fill=\"#fff\"/><circle cx=\"43\" cy=\"41\" r=\"1.98\" fill=\"#1c252c\"/><circle cx=\"58\" cy=\"40\" r=\"4.5\" fill=\"#fff\"/><circle cx=\"57\" cy=\"41\" r=\"1.98\" fill=\"#1c252c\"/><path d=\"M36 33 l10 3 M64 33 l-10 3\" stroke=\"#1c252c\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45 51 h10\" stroke=\"#1c252c\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g>", "rig": {"v": 1, "front": {"head": "<g><circle cx=\"50\" cy=\"38\" r=\"23\" fill=\"#f6d2b3\"/><circle cx=\"37\" cy=\"47\" r=\"3.5\" fill=\"#f19c8b\" opacity=\".55\"/><circle cx=\"63\" cy=\"47\" r=\"3.5\" fill=\"#f19c8b\" opacity=\".55\"/><path d=\"M27 31 Q27 40 30 45 L33 32z M73 31 Q73 40 70 45 L67 32z\" fill=\"#3a2a20\"/><path d=\"M24 36 Q24 6 50 6 Q76 6 76 36z\" fill=\"#e2b934\" stroke=\"#1c252c\" stroke-width=\"1.4\"/><path d=\"M25 32 Q50 27 75 32 L76 36 L24 36z\" fill=\"rgba(0,0,0,.28)\"/><rect x=\"47\" y=\"10\" width=\"6\" height=\"11\" rx=\"3\" fill=\"rgba(0,0,0,.45)\"/><rect x=\"36\" y=\"14\" width=\"5\" height=\"9\" rx=\"2.5\" fill=\"rgba(0,0,0,.4)\" transform=\"rotate(-20 38.5 18.5)\"/><rect x=\"59\" y=\"14\" width=\"5\" height=\"9\" rx=\"2.5\" fill=\"rgba(0,0,0,.4)\" transform=\"rotate(20 61.5 18.5)\"/><path d=\"M28 34 h4 M68 34 h4\" stroke=\"#ffd34a\" stroke-width=\"2.5\"/><circle cx=\"42\" cy=\"40\" r=\"4.5\" fill=\"#fff\"/><circle cx=\"43\" cy=\"41\" r=\"1.98\" fill=\"#1c252c\"/><circle cx=\"58\" cy=\"40\" r=\"4.5\" fill=\"#fff\"/><circle cx=\"57\" cy=\"41\" r=\"1.98\" fill=\"#1c252c\"/><path d=\"M36 33 l10 3 M64 33 l-10 3\" stroke=\"#1c252c\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45 51 h10\" stroke=\"#1c252c\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g>", "body": "<g><ellipse cx=\"50\" cy=\"117\" rx=\"30\" ry=\"3.5\" fill=\"rgba(0,0,0,.14)\"/><rect x=\"22\" y=\"58\" width=\"56\" height=\"34\" rx=\"8\" fill=\"#7a5230\"/><path d=\"M30 62 Q50 56 70 62 L72 99 Q50 103 28 99z\" fill=\"#e2b934\"/><path d=\"M50 61 v38\" stroke=\"rgba(0,0,0,.22)\" stroke-width=\"1.5\"/></g>", "armL": "<g><path d=\"M69 69 L75 84\" stroke=\"#e2b934\" stroke-width=\"8\" stroke-linecap=\"round\"/><circle cx=\"75\" cy=\"84\" r=\"6.5\" fill=\"#e2b934\"/></g>", "armR": "<g><path d=\"M31 69 L25 84\" stroke=\"#e2b934\" stroke-width=\"8\" stroke-linecap=\"round\"/><circle cx=\"25\" cy=\"84\" r=\"6.5\" fill=\"#e2b934\"/></g>", "legL": "<g><clipPath id=\"stc1_sampleA\"><path d=\"M50 -100 H300 V250 H50z\"/></clipPath><g clip-path=\"url(#stc1_sampleA)\"><path d=\"M37 97 h11 v14 h-11z M52 97 h11 v14 h-11z\" fill=\"#3b4650\"/><rect x=\"33\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#5a3b25\"/><rect x=\"50\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#5a3b25\"/></g></g>", "legR": "<g><clipPath id=\"stc2_sampleA\"><path d=\"M-200 -100 H50 V250 H-200z\"/></clipPath><g clip-path=\"url(#stc2_sampleA)\"><path d=\"M37 97 h11 v14 h-11z M52 97 h11 v14 h-11z\" fill=\"#3b4650\"/><rect x=\"33\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#5a3b25\"/><rect x=\"50\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#5a3b25\"/></g></g>"}, "back": {"head": "<g><circle cx=\"50\" cy=\"38\" r=\"23\" fill=\"#f6d2b3\"/><path d=\"M27 38 Q27 14 50 14 Q73 14 73 38 Q73 50 65 55 Q57 52 50 56 Q43 52 35 55 Q27 50 27 38z\" fill=\"#3a2a20\"/><g transform=\"matrix(-1 0 0 1 100 0)\"><path d=\"M24 36 Q24 6 50 6 Q76 6 76 36z\" fill=\"#e2b934\" stroke=\"#1c252c\" stroke-width=\"1.4\"/><path d=\"M25 32 Q50 27 75 32 L76 36 L24 36z\" fill=\"rgba(0,0,0,.28)\"/><rect x=\"47\" y=\"10\" width=\"6\" height=\"11\" rx=\"3\" fill=\"rgba(0,0,0,.45)\"/><rect x=\"36\" y=\"14\" width=\"5\" height=\"9\" rx=\"2.5\" fill=\"rgba(0,0,0,.4)\" transform=\"rotate(-20 38.5 18.5)\"/><rect x=\"59\" y=\"14\" width=\"5\" height=\"9\" rx=\"2.5\" fill=\"rgba(0,0,0,.4)\" transform=\"rotate(20 61.5 18.5)\"/><path d=\"M28 34 h4 M68 34 h4\" stroke=\"#ffd34a\" stroke-width=\"2.5\"/></g></g>", "body": "<g><ellipse cx=\"50\" cy=\"117\" rx=\"30\" ry=\"3.5\" fill=\"rgba(0,0,0,.14)\"/><g transform=\"matrix(-1 0 0 1 100 0)\"><path d=\"M30 62 Q50 56 70 62 L72 99 Q50 103 28 99z\" fill=\"#e2b934\"/></g><path d=\"M36 61 Q33 56 29 60 M64 61 Q67 56 71 60\" stroke=\"#4f351f\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><rect x=\"30\" y=\"61\" width=\"40\" height=\"36\" rx=\"9\" fill=\"#7a5230\"/><rect x=\"26\" y=\"74\" width=\"7\" height=\"18\" rx=\"3\" fill=\"#4f351f\"/><rect x=\"67\" y=\"74\" width=\"7\" height=\"18\" rx=\"3\" fill=\"#4f351f\"/><path d=\"M31 64 Q50 56 69 64 L69 78 Q50 84 31 78z\" fill=\"#4f351f\"/><rect x=\"39\" y=\"70\" width=\"4\" height=\"22\" fill=\"#4a2f1c\"/><rect x=\"57\" y=\"70\" width=\"4\" height=\"22\" fill=\"#4a2f1c\"/><rect x=\"38\" y=\"82\" width=\"6\" height=\"4\" fill=\"none\" stroke=\"#c9a227\" stroke-width=\"1.2\"/><rect x=\"56\" y=\"82\" width=\"6\" height=\"4\" fill=\"none\" stroke=\"#c9a227\" stroke-width=\"1.2\"/></g>", "armL": "<g><path d=\"M31 69 L25 84\" stroke=\"#e2b934\" stroke-width=\"8\" stroke-linecap=\"round\"/><circle cx=\"25\" cy=\"84\" r=\"6.5\" fill=\"#e2b934\"/></g>", "armR": "<g><path d=\"M69 69 L75 84\" stroke=\"#e2b934\" stroke-width=\"8\" stroke-linecap=\"round\"/><circle cx=\"75\" cy=\"84\" r=\"6.5\" fill=\"#e2b934\"/></g>", "legL": "<g><clipPath id=\"stc3_sampleA\"><path d=\"M-200 -100 H50 V250 H-200z\"/></clipPath><g clip-path=\"url(#stc3_sampleA)\"><g transform=\"matrix(-1 0 0 1 100 0)\"><path d=\"M37 97 h11 v14 h-11z M52 97 h11 v14 h-11z\" fill=\"#3b4650\"/><rect x=\"33\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#5a3b25\"/><rect x=\"50\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#5a3b25\"/></g></g></g>", "legR": "<g><clipPath id=\"stc4_sampleA\"><path d=\"M50 -100 H300 V250 H50z\"/></clipPath><g clip-path=\"url(#stc4_sampleA)\"><g transform=\"matrix(-1 0 0 1 100 0)\"><path d=\"M37 97 h11 v14 h-11z M52 97 h11 v14 h-11z\" fill=\"#3b4650\"/><rect x=\"33\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#5a3b25\"/><rect x=\"50\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#5a3b25\"/></g></g></g>"}, "pivot": {"head": [50, 58], "armL": [69, 69], "armR": [31, 69], "legL": [57.5, 98], "legR": [42.5, 98]}, "pivotBack": {"head": [50, 58], "armL": [31, 69], "armR": [69, 69], "legL": [42.5, 98], "legR": [57.5, 98]}, "order": ["legL", "legR", "body", "armL", "armR", "head"]}}, {"name": "B：ニット帽・女子・マウンテンパーカー", "avatar": {"wear": 5, "pack": 2, "hat": 1, "skin": 1, "face": 4, "sex": 2, "eq": {"body": "of_parka"}}, "svg": "<g><ellipse cx=\"50\" cy=\"117\" rx=\"30\" ry=\"3.5\" fill=\"rgba(0,0,0,.14)\"/><rect x=\"22\" y=\"58\" width=\"56\" height=\"34\" rx=\"8\" fill=\"#4a6b3a\"/><path d=\"M37 97 h11 v14 h-11z M52 97 h11 v14 h-11z\" fill=\"#3a4148\"/><rect x=\"33\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#4a3424\"/><rect x=\"50\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#4a3424\"/><rect x=\"33\" y=\"115\" width=\"17\" height=\"2\" rx=\"1\" fill=\"#1c1f23\"/><rect x=\"50\" y=\"115\" width=\"17\" height=\"2\" rx=\"1\" fill=\"#1c1f23\"/><path d=\"M28 62 Q50 55 72 62 L74 101 Q50 105 26 101z\" fill=\"#20262c\"/><clipPath id=\"stc1_sampleB\"><path d=\"M28 62 Q50 55 72 62 L74 101 Q50 105 26 101z\"/></clipPath><g clip-path=\"url(#stc1_sampleB)\"><path d=\"M20 50 H80 V76 L20 84z\" fill=\"#2b3e66\"/><path d=\"M20 84 L80 76\" stroke=\"#f2c230\" stroke-width=\"1.8\"/><path d=\"M50 58 V103\" stroke=\"#f2c230\" stroke-width=\"1.5\"/><path d=\"M56 69 L67 67\" stroke=\"#20262c\" stroke-width=\"1.6\"/><path d=\"M33 75 L36.5 69 L38 71.5 L40 68 L43 75z\" fill=\"#fff\"/></g><circle cx=\"25\" cy=\"84\" r=\"6.5\" fill=\"#2b3e66\"/><circle cx=\"75\" cy=\"84\" r=\"6.5\" fill=\"#2b3e66\"/><rect x=\"20.5\" y=\"87\" width=\"9\" height=\"3\" rx=\"1.5\" fill=\"#20262c\"/><rect x=\"70.5\" y=\"87\" width=\"9\" height=\"3\" rx=\"1.5\" fill=\"#20262c\"/><path d=\"M23 40 Q22 12 50 11 Q78 12 77 40 Q79 58 68 64 L32 64 Q21 58 23 40z\" fill=\"#3a2a20\"/><path d=\"M26 60 Q24 46 34 43 L66 43 Q76 46 74 60 Q50 72 26 60z\" fill=\"#20262c\"/><circle cx=\"50\" cy=\"38\" r=\"23\" fill=\"#e5b48a\"/><circle cx=\"37\" cy=\"47\" r=\"3.5\" fill=\"#f19c8b\" opacity=\".55\"/><circle cx=\"63\" cy=\"47\" r=\"3.5\" fill=\"#f19c8b\" opacity=\".55\"/><path d=\"M26 30 Q27 44 31 51 L35 31z M74 30 Q73 44 69 51 L65 31z\" fill=\"#3a2a20\"/><path d=\"M36 35 l-2 -2 M64 35 l2 -2\" stroke=\"#1c252c\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M22 35 Q22 7 50 7 Q78 7 78 35z\" fill=\"#4a6b3a\"/><rect x=\"20\" y=\"28\" width=\"60\" height=\"10\" rx=\"4\" fill=\"#2b3e66\"/><circle cx=\"50\" cy=\"5\" r=\"6\" fill=\"#2b3e66\"/><circle cx=\"42\" cy=\"39\" r=\"5\" fill=\"#fff\"/><circle cx=\"43\" cy=\"40\" r=\"2.2\" fill=\"#1c252c\"/><path d=\"M53 40 q5 -5 10 0\" stroke=\"#1c252c\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M43 49 q7 7 14 0\" stroke=\"#1c252c\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g>", "rig": {"v": 1, "front": {"head": "<g><path d=\"M23 40 Q22 12 50 11 Q78 12 77 40 Q79 58 68 64 L32 64 Q21 58 23 40z\" fill=\"#3a2a20\"/><path d=\"M26 60 Q24 46 34 43 L66 43 Q76 46 74 60 Q50 72 26 60z\" fill=\"#20262c\"/><circle cx=\"50\" cy=\"38\" r=\"23\" fill=\"#e5b48a\"/><circle cx=\"37\" cy=\"47\" r=\"3.5\" fill=\"#f19c8b\" opacity=\".55\"/><circle cx=\"63\" cy=\"47\" r=\"3.5\" fill=\"#f19c8b\" opacity=\".55\"/><path d=\"M26 30 Q27 44 31 51 L35 31z M74 30 Q73 44 69 51 L65 31z\" fill=\"#3a2a20\"/><path d=\"M36 35 l-2 -2 M64 35 l2 -2\" stroke=\"#1c252c\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M22 35 Q22 7 50 7 Q78 7 78 35z\" fill=\"#4a6b3a\"/><rect x=\"20\" y=\"28\" width=\"60\" height=\"10\" rx=\"4\" fill=\"#2b3e66\"/><circle cx=\"50\" cy=\"5\" r=\"6\" fill=\"#2b3e66\"/><circle cx=\"42\" cy=\"39\" r=\"5\" fill=\"#fff\"/><circle cx=\"43\" cy=\"40\" r=\"2.2\" fill=\"#1c252c\"/><path d=\"M53 40 q5 -5 10 0\" stroke=\"#1c252c\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M43 49 q7 7 14 0\" stroke=\"#1c252c\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g>", "body": "<g><ellipse cx=\"50\" cy=\"117\" rx=\"30\" ry=\"3.5\" fill=\"rgba(0,0,0,.14)\"/><rect x=\"22\" y=\"58\" width=\"56\" height=\"34\" rx=\"8\" fill=\"#4a6b3a\"/><path d=\"M28 62 Q50 55 72 62 L74 101 Q50 105 26 101z\" fill=\"#20262c\"/><clipPath id=\"stc1_sampleB\"><path d=\"M28 62 Q50 55 72 62 L74 101 Q50 105 26 101z\"/></clipPath><g clip-path=\"url(#stc1_sampleB)\"><path d=\"M20 50 H80 V76 L20 84z\" fill=\"#2b3e66\"/><path d=\"M20 84 L80 76\" stroke=\"#f2c230\" stroke-width=\"1.8\"/><path d=\"M50 58 V103\" stroke=\"#f2c230\" stroke-width=\"1.5\"/><path d=\"M56 69 L67 67\" stroke=\"#20262c\" stroke-width=\"1.6\"/><path d=\"M33 75 L36.5 69 L38 71.5 L40 68 L43 75z\" fill=\"#fff\"/></g></g>", "armL": "<g><path d=\"M69 69 L75 84\" stroke=\"#2b3e66\" stroke-width=\"8\" stroke-linecap=\"round\"/><circle cx=\"75\" cy=\"84\" r=\"6.5\" fill=\"#2b3e66\"/><rect x=\"70.5\" y=\"87\" width=\"9\" height=\"3\" rx=\"1.5\" fill=\"#20262c\"></rect></g>", "armR": "<g><path d=\"M31 69 L25 84\" stroke=\"#2b3e66\" stroke-width=\"8\" stroke-linecap=\"round\"/><circle cx=\"25\" cy=\"84\" r=\"6.5\" fill=\"#2b3e66\"/><rect x=\"20.5\" y=\"87\" width=\"9\" height=\"3\" rx=\"1.5\" fill=\"#20262c\"></rect></g>", "legL": "<g><clipPath id=\"stc2_sampleB\"><path d=\"M50 -100 H300 V250 H50z\"/></clipPath><g clip-path=\"url(#stc2_sampleB)\"><path d=\"M37 97 h11 v14 h-11z M52 97 h11 v14 h-11z\" fill=\"#3a4148\"/><rect x=\"33\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#4a3424\"/><rect x=\"50\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#4a3424\"/><rect x=\"33\" y=\"115\" width=\"17\" height=\"2\" rx=\"1\" fill=\"#1c1f23\"/><rect x=\"50\" y=\"115\" width=\"17\" height=\"2\" rx=\"1\" fill=\"#1c1f23\"/></g></g>", "legR": "<g><clipPath id=\"stc3_sampleB\"><path d=\"M-200 -100 H50 V250 H-200z\"/></clipPath><g clip-path=\"url(#stc3_sampleB)\"><path d=\"M37 97 h11 v14 h-11z M52 97 h11 v14 h-11z\" fill=\"#3a4148\"/><rect x=\"33\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#4a3424\"/><rect x=\"50\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#4a3424\"/><rect x=\"33\" y=\"115\" width=\"17\" height=\"2\" rx=\"1\" fill=\"#1c1f23\"/><rect x=\"50\" y=\"115\" width=\"17\" height=\"2\" rx=\"1\" fill=\"#1c1f23\"/></g></g>"}, "back": {"head": "<g><g transform=\"matrix(-1 0 0 1 100 0)\"><path d=\"M23 40 Q22 12 50 11 Q78 12 77 40 Q79 58 68 64 L32 64 Q21 58 23 40z\" fill=\"#3a2a20\"/></g><circle cx=\"50\" cy=\"38\" r=\"23\" fill=\"#3a2a20\"/><path d=\"M30 50 Q50 66 70 50 L72 60 Q50 70 28 60z\" fill=\"#3a2a20\"/><g transform=\"matrix(-1 0 0 1 100 0)\"><path d=\"M22 35 Q22 7 50 7 Q78 7 78 35z\" fill=\"#4a6b3a\"/><rect x=\"20\" y=\"28\" width=\"60\" height=\"10\" rx=\"4\" fill=\"#2b3e66\"/><circle cx=\"50\" cy=\"5\" r=\"6\" fill=\"#2b3e66\"/></g></g>", "body": "<g><ellipse cx=\"50\" cy=\"117\" rx=\"30\" ry=\"3.5\" fill=\"rgba(0,0,0,.14)\"/><g transform=\"matrix(-1 0 0 1 100 0)\"><path d=\"M28 62 Q50 55 72 62 L74 101 Q50 105 26 101z\" fill=\"#20262c\"/><clipPath id=\"stc1_sampleB\"><path d=\"M28 62 Q50 55 72 62 L74 101 Q50 105 26 101z\"/></clipPath><g clip-path=\"url(#stc1_sampleB)\"><path d=\"M20 50 H80 V76 L20 84z\" fill=\"#2b3e66\"/><path d=\"M20 84 L80 76\" stroke=\"#f2c230\" stroke-width=\"1.8\"/><path d=\"M50 58 V103\" stroke=\"#f2c230\" stroke-width=\"1.5\"/><path d=\"M56 69 L67 67\" stroke=\"#20262c\" stroke-width=\"1.6\"/><path d=\"M33 75 L36.5 69 L38 71.5 L40 68 L43 75z\" fill=\"#fff\"/></g></g><g transform=\"matrix(-1 0 0 1 100 0)\"><path d=\"M26 60 Q24 46 34 43 L66 43 Q76 46 74 60 Q50 72 26 60z\" fill=\"#20262c\"/></g><path d=\"M36 61 Q33 56 29 60 M64 61 Q67 56 71 60\" stroke=\"#304626\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><rect x=\"31\" y=\"62\" width=\"38\" height=\"35\" rx=\"7\" fill=\"#4a6b3a\"/><rect x=\"32\" y=\"55\" width=\"36\" height=\"9\" rx=\"3\" fill=\"#304626\"/><path d=\"M33 58 h34 M33 61 h34\" stroke=\"#728c65\" stroke-width=\"1\"/><rect x=\"37\" y=\"72\" width=\"26\" height=\"20\" rx=\"4\" fill=\"#728c65\" opacity=\".55\"/><path d=\"M37 76 h26 M37 80 h26 M37 84 h26 M37 88 h26 M41 72 v20 M46 72 v20 M51 72 v20 M56 72 v20 M61 72 v20\" stroke=\"#304626\" stroke-width=\".6\" opacity=\".7\"/><rect x=\"66\" y=\"74\" width=\"7\" height=\"14\" rx=\"3\" fill=\"#6fa8c9\"/><rect x=\"66.5\" y=\"72\" width=\"6\" height=\"3\" rx=\"1\" fill=\"#2b3e66\"/></g>", "armL": "<g><path d=\"M31 69 L25 84\" stroke=\"#2b3e66\" stroke-width=\"8\" stroke-linecap=\"round\"/><circle cx=\"25\" cy=\"84\" r=\"6.5\" fill=\"#2b3e66\"/><g transform=\"matrix(-1 0 0 1 100 0)\"><rect x=\"70.5\" y=\"87\" width=\"9\" height=\"3\" rx=\"1.5\" fill=\"#20262c\"></rect></g></g>", "armR": "<g><path d=\"M69 69 L75 84\" stroke=\"#2b3e66\" stroke-width=\"8\" stroke-linecap=\"round\"/><circle cx=\"75\" cy=\"84\" r=\"6.5\" fill=\"#2b3e66\"/><g transform=\"matrix(-1 0 0 1 100 0)\"><rect x=\"20.5\" y=\"87\" width=\"9\" height=\"3\" rx=\"1.5\" fill=\"#20262c\"></rect></g></g>", "legL": "<g><clipPath id=\"stc4_sampleB\"><path d=\"M-200 -100 H50 V250 H-200z\"/></clipPath><g clip-path=\"url(#stc4_sampleB)\"><g transform=\"matrix(-1 0 0 1 100 0)\"><path d=\"M37 97 h11 v14 h-11z M52 97 h11 v14 h-11z\" fill=\"#3a4148\"/><rect x=\"33\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#4a3424\"/><rect x=\"50\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#4a3424\"/><rect x=\"33\" y=\"115\" width=\"17\" height=\"2\" rx=\"1\" fill=\"#1c1f23\"/><rect x=\"50\" y=\"115\" width=\"17\" height=\"2\" rx=\"1\" fill=\"#1c1f23\"/></g></g></g>", "legR": "<g><clipPath id=\"stc5_sampleB\"><path d=\"M50 -100 H300 V250 H50z\"/></clipPath><g clip-path=\"url(#stc5_sampleB)\"><g transform=\"matrix(-1 0 0 1 100 0)\"><path d=\"M37 97 h11 v14 h-11z M52 97 h11 v14 h-11z\" fill=\"#3a4148\"/><rect x=\"33\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#4a3424\"/><rect x=\"50\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#4a3424\"/><rect x=\"33\" y=\"115\" width=\"17\" height=\"2\" rx=\"1\" fill=\"#1c1f23\"/><rect x=\"50\" y=\"115\" width=\"17\" height=\"2\" rx=\"1\" fill=\"#1c1f23\"/></g></g></g>"}, "pivot": {"head": [50, 58], "armL": [69, 69], "armR": [31, 69], "legL": [57.5, 98], "legR": [42.5, 98]}, "pivotBack": {"head": [50, 58], "armL": [31, 69], "armR": [69, 69], "legL": [42.5, 98], "legR": [57.5, 98]}, "order": ["legL", "legR", "body", "armL", "armR", "head"]}}, {"name": "C：バケットハット・えらばない・アンデスのポンチョ", "avatar": {"wear": 0, "pack": 3, "hat": 0, "skin": 2, "face": 8, "sex": 0, "eq": {"head": "bucket", "body": "y2_poncho"}}, "svg": "<g><ellipse cx=\"50\" cy=\"117\" rx=\"30\" ry=\"3.5\" fill=\"rgba(0,0,0,.14)\"/><rect x=\"22\" y=\"58\" width=\"56\" height=\"34\" rx=\"8\" fill=\"#9e3a2e\"/><path d=\"M37 97 h11 v14 h-11z M52 97 h11 v14 h-11z\" fill=\"#3a3f45\"/><rect x=\"33\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#5a3b25\"/><rect x=\"50\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#5a3b25\"/><path d=\"M30 62 Q50 56 70 62 L72 99 Q50 103 28 99z\" fill=\"#3a2f5a\"/><circle cx=\"25\" cy=\"84\" r=\"6.5\" fill=\"#c0392b\"/><circle cx=\"75\" cy=\"84\" r=\"6.5\" fill=\"#c0392b\"/><clipPath id=\"stc1_sampleC\"><path d=\"M21 61 Q50 53 79 61 L87 101 Q50 109 13 101z\"/></clipPath><g clip-path=\"url(#stc1_sampleC)\"><rect x=\"8\" y=\"53\" width=\"84\" height=\"7\" fill=\"#c0392b\"/><rect x=\"8\" y=\"60\" width=\"84\" height=\"7\" fill=\"#e3812f\"/><rect x=\"8\" y=\"67\" width=\"84\" height=\"7\" fill=\"#f2c230\"/><rect x=\"8\" y=\"74\" width=\"84\" height=\"7\" fill=\"#2e8b7a\"/><rect x=\"8\" y=\"81\" width=\"84\" height=\"7\" fill=\"#6a3fa0\"/><rect x=\"8\" y=\"88\" width=\"84\" height=\"7\" fill=\"#c0392b\"/><rect x=\"8\" y=\"95\" width=\"84\" height=\"7\" fill=\"#2f6f99\"/><rect x=\"8\" y=\"102\" width=\"84\" height=\"7\" fill=\"#e3812f\"/><path d=\"M10 66 L13 68.4 L16 68.4 L19 68.4 L22 68.4 L25 68.4 L28 68.4 L31 68.4 L34 68.4 L37 68.4 L40 68.4 L43 68.4 L46 68.4 L49 68.4 L52 68.4 L55 68.4 L58 68.4 L61 68.4 L64 68.4 L67 68.4 L70 68.4 L73 68.4 L76 68.4 L79 68.4 L82 68.4 L85 68.4 L88 68.4\" stroke=\"#fff\" stroke-width=\"1\" fill=\"none\"/><path d=\"M10 87 L13 89.4 L16 89.4 L19 89.4 L22 89.4 L25 89.4 L28 89.4 L31 89.4 L34 89.4 L37 89.4 L40 89.4 L43 89.4 L46 89.4 L49 89.4 L52 89.4 L55 89.4 L58 89.4 L61 89.4 L64 89.4 L67 89.4 L70 89.4 L73 89.4 L76 89.4 L79 89.4 L82 89.4 L85 89.4 L88 89.4\" stroke=\"#fff\" stroke-width=\"1\" fill=\"none\"/></g><path d=\"M15 101.63111760409058 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M18 102.51205259313367 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M21 103.31409788166545 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M24 104.03725346968591 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M27 104.68151935719503 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M30 105.24689554419284 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M33 105.73338203067932 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M36 106.1409788166545 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M39 106.46968590211833 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M42 106.71950328707085 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M45 106.89043097151205 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M48 106.98246895544193 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M51 106.99561723886049 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M54 106.92987582176771 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M57 106.78524470416362 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M60 106.56172388604821 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M63 106.25931336742147 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M66 105.87801314828342 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M69 105.41782322863403 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M72 104.87874360847334 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M75 104.26077428780131 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M78 103.56391526661797 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M81 102.7881665449233 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M84 101.9335281227173 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M44 57 Q50 64 56 57\" fill=\"#3a2f5a\"/><circle cx=\"50\" cy=\"38\" r=\"23\" fill=\"#c48b5f\"/><circle cx=\"37\" cy=\"47\" r=\"3.5\" fill=\"#f19c8b\" opacity=\".55\"/><circle cx=\"63\" cy=\"47\" r=\"3.5\" fill=\"#f19c8b\" opacity=\".55\"/><path d=\"M37 40 q5 -6 10 0 M53 40 q5 -6 10 0\" stroke=\"#1c252c\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M42 47 h16 q0 9 -8 9 q-8 0 -8 -9z\" fill=\"#1c252c\"/><path d=\"M45 52 q5 3 10 0 q-1 3 -5 3 q-4 0 -5 -3z\" fill=\"#e66a6a\"/><path d=\"M28 31 Q29 9 50 9 Q71 9 72 31z\" fill=\"#23272c\"/><path d=\"M26 30 Q50 26 74 30 L79 38 Q50 32 21 38z\" fill=\"#2e3338\"/><path d=\"M29 26 Q50 22 71 26\" stroke=\"#4a5058\" stroke-width=\".8\" stroke-dasharray=\"1.5 1.5\" fill=\"none\"/><path d=\"M45.5 20.7 L48.65 15.3 L50 17.55 L51.8 14.4 L54.5 20.7z\" fill=\"#e9ecee\"/></g>", "rig": {"v": 1, "front": {"head": "<g><circle cx=\"50\" cy=\"38\" r=\"23\" fill=\"#c48b5f\"/><circle cx=\"37\" cy=\"47\" r=\"3.5\" fill=\"#f19c8b\" opacity=\".55\"/><circle cx=\"63\" cy=\"47\" r=\"3.5\" fill=\"#f19c8b\" opacity=\".55\"/><path d=\"M37 40 q5 -6 10 0 M53 40 q5 -6 10 0\" stroke=\"#1c252c\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M42 47 h16 q0 9 -8 9 q-8 0 -8 -9z\" fill=\"#1c252c\"/><path d=\"M45 52 q5 3 10 0 q-1 3 -5 3 q-4 0 -5 -3z\" fill=\"#e66a6a\"/><path d=\"M28 31 Q29 9 50 9 Q71 9 72 31z\" fill=\"#23272c\"/><path d=\"M26 30 Q50 26 74 30 L79 38 Q50 32 21 38z\" fill=\"#2e3338\"/><path d=\"M29 26 Q50 22 71 26\" stroke=\"#4a5058\" stroke-width=\".8\" stroke-dasharray=\"1.5 1.5\" fill=\"none\"/><path d=\"M45.5 20.7 L48.65 15.3 L50 17.55 L51.8 14.4 L54.5 20.7z\" fill=\"#e9ecee\"/></g>", "body": "<g><ellipse cx=\"50\" cy=\"117\" rx=\"30\" ry=\"3.5\" fill=\"rgba(0,0,0,.14)\"/><rect x=\"22\" y=\"58\" width=\"56\" height=\"34\" rx=\"8\" fill=\"#9e3a2e\"/><path d=\"M30 62 Q50 56 70 62 L72 99 Q50 103 28 99z\" fill=\"#3a2f5a\"/><clipPath id=\"stc1_sampleC\"><path d=\"M21 61 Q50 53 79 61 L87 101 Q50 109 13 101z\"></path></clipPath><g clip-path=\"url(#stc1_sampleC)\"><rect x=\"8\" y=\"53\" width=\"84\" height=\"7\" fill=\"#c0392b\"></rect><rect x=\"8\" y=\"60\" width=\"84\" height=\"7\" fill=\"#e3812f\"></rect><rect x=\"8\" y=\"67\" width=\"84\" height=\"7\" fill=\"#f2c230\"></rect><rect x=\"8\" y=\"74\" width=\"84\" height=\"7\" fill=\"#2e8b7a\"></rect><rect x=\"8\" y=\"81\" width=\"84\" height=\"7\" fill=\"#6a3fa0\"></rect><rect x=\"8\" y=\"88\" width=\"84\" height=\"7\" fill=\"#c0392b\"></rect><rect x=\"8\" y=\"95\" width=\"84\" height=\"7\" fill=\"#2f6f99\"></rect><rect x=\"8\" y=\"102\" width=\"84\" height=\"7\" fill=\"#e3812f\"></rect><path d=\"M10 66 L13 68.4 L16 68.4 L19 68.4 L22 68.4 L25 68.4 L28 68.4 L31 68.4 L34 68.4 L37 68.4 L40 68.4 L43 68.4 L46 68.4 L49 68.4 L52 68.4 L55 68.4 L58 68.4 L61 68.4 L64 68.4 L67 68.4 L70 68.4 L73 68.4 L76 68.4 L79 68.4 L82 68.4 L85 68.4 L88 68.4\" stroke=\"#fff\" stroke-width=\"1\" fill=\"none\"></path><path d=\"M10 87 L13 89.4 L16 89.4 L19 89.4 L22 89.4 L25 89.4 L28 89.4 L31 89.4 L34 89.4 L37 89.4 L40 89.4 L43 89.4 L46 89.4 L49 89.4 L52 89.4 L55 89.4 L58 89.4 L61 89.4 L64 89.4 L67 89.4 L70 89.4 L73 89.4 L76 89.4 L79 89.4 L82 89.4 L85 89.4 L88 89.4\" stroke=\"#fff\" stroke-width=\"1\" fill=\"none\"></path></g><path d=\"M15 101.63111760409058 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M18 102.51205259313367 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M21 103.31409788166545 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M24 104.03725346968591 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M27 104.68151935719503 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M30 105.24689554419284 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M33 105.73338203067932 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M36 106.1409788166545 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M39 106.46968590211833 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M42 106.71950328707085 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M45 106.89043097151205 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M48 106.98246895544193 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M51 106.99561723886049 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M54 106.92987582176771 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M57 106.78524470416362 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M60 106.56172388604821 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M63 106.25931336742147 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M66 105.87801314828342 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M69 105.41782322863403 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M72 104.87874360847334 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M75 104.26077428780131 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M78 103.56391526661797 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M81 102.7881665449233 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M84 101.9335281227173 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M44 57 Q50 64 56 57\" fill=\"#3a2f5a\"></path></g>", "armL": "<g><path d=\"M69 69 L75 84\" stroke=\"#c0392b\" stroke-width=\"8\" stroke-linecap=\"round\"/><circle cx=\"75\" cy=\"84\" r=\"6.5\" fill=\"#c0392b\"/><mask id=\"stc4_sampleC\" maskUnits=\"userSpaceOnUse\" x=\"-200\" y=\"-100\" width=\"500\" height=\"350\"><rect x=\"-200\" y=\"-100\" width=\"500\" height=\"350\" fill=\"black\"/><path d=\"M69 69 L75 84\" stroke=\"white\" stroke-width=\"17\" stroke-linecap=\"round\" fill=\"none\"/></mask><g mask=\"url(#stc4_sampleC)\"><clipPath id=\"stc1_sampleC\"><path d=\"M21 61 Q50 53 79 61 L87 101 Q50 109 13 101z\"></path></clipPath><g clip-path=\"url(#stc1_sampleC)\"><rect x=\"8\" y=\"53\" width=\"84\" height=\"7\" fill=\"#c0392b\"></rect><rect x=\"8\" y=\"60\" width=\"84\" height=\"7\" fill=\"#e3812f\"></rect><rect x=\"8\" y=\"67\" width=\"84\" height=\"7\" fill=\"#f2c230\"></rect><rect x=\"8\" y=\"74\" width=\"84\" height=\"7\" fill=\"#2e8b7a\"></rect><rect x=\"8\" y=\"81\" width=\"84\" height=\"7\" fill=\"#6a3fa0\"></rect><rect x=\"8\" y=\"88\" width=\"84\" height=\"7\" fill=\"#c0392b\"></rect><rect x=\"8\" y=\"95\" width=\"84\" height=\"7\" fill=\"#2f6f99\"></rect><rect x=\"8\" y=\"102\" width=\"84\" height=\"7\" fill=\"#e3812f\"></rect><path d=\"M10 66 L13 68.4 L16 68.4 L19 68.4 L22 68.4 L25 68.4 L28 68.4 L31 68.4 L34 68.4 L37 68.4 L40 68.4 L43 68.4 L46 68.4 L49 68.4 L52 68.4 L55 68.4 L58 68.4 L61 68.4 L64 68.4 L67 68.4 L70 68.4 L73 68.4 L76 68.4 L79 68.4 L82 68.4 L85 68.4 L88 68.4\" stroke=\"#fff\" stroke-width=\"1\" fill=\"none\"></path><path d=\"M10 87 L13 89.4 L16 89.4 L19 89.4 L22 89.4 L25 89.4 L28 89.4 L31 89.4 L34 89.4 L37 89.4 L40 89.4 L43 89.4 L46 89.4 L49 89.4 L52 89.4 L55 89.4 L58 89.4 L61 89.4 L64 89.4 L67 89.4 L70 89.4 L73 89.4 L76 89.4 L79 89.4 L82 89.4 L85 89.4 L88 89.4\" stroke=\"#fff\" stroke-width=\"1\" fill=\"none\"></path></g><path d=\"M15 101.63111760409058 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M18 102.51205259313367 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M21 103.31409788166545 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M24 104.03725346968591 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M27 104.68151935719503 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M30 105.24689554419284 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M33 105.73338203067932 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M36 106.1409788166545 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M39 106.46968590211833 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M42 106.71950328707085 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M45 106.89043097151205 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M48 106.98246895544193 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M51 106.99561723886049 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M54 106.92987582176771 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M57 106.78524470416362 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M60 106.56172388604821 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M63 106.25931336742147 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M66 105.87801314828342 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M69 105.41782322863403 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M72 104.87874360847334 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M75 104.26077428780131 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M78 103.56391526661797 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M81 102.7881665449233 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M84 101.9335281227173 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M44 57 Q50 64 56 57\" fill=\"#3a2f5a\"></path></g></g>", "armR": "<g><path d=\"M31 69 L25 84\" stroke=\"#c0392b\" stroke-width=\"8\" stroke-linecap=\"round\"/><circle cx=\"25\" cy=\"84\" r=\"6.5\" fill=\"#c0392b\"/><mask id=\"stc5_sampleC\" maskUnits=\"userSpaceOnUse\" x=\"-200\" y=\"-100\" width=\"500\" height=\"350\"><rect x=\"-200\" y=\"-100\" width=\"500\" height=\"350\" fill=\"black\"/><path d=\"M31 69 L25 84\" stroke=\"white\" stroke-width=\"17\" stroke-linecap=\"round\" fill=\"none\"/></mask><g mask=\"url(#stc5_sampleC)\"><clipPath id=\"stc1_sampleC\"><path d=\"M21 61 Q50 53 79 61 L87 101 Q50 109 13 101z\"></path></clipPath><g clip-path=\"url(#stc1_sampleC)\"><rect x=\"8\" y=\"53\" width=\"84\" height=\"7\" fill=\"#c0392b\"></rect><rect x=\"8\" y=\"60\" width=\"84\" height=\"7\" fill=\"#e3812f\"></rect><rect x=\"8\" y=\"67\" width=\"84\" height=\"7\" fill=\"#f2c230\"></rect><rect x=\"8\" y=\"74\" width=\"84\" height=\"7\" fill=\"#2e8b7a\"></rect><rect x=\"8\" y=\"81\" width=\"84\" height=\"7\" fill=\"#6a3fa0\"></rect><rect x=\"8\" y=\"88\" width=\"84\" height=\"7\" fill=\"#c0392b\"></rect><rect x=\"8\" y=\"95\" width=\"84\" height=\"7\" fill=\"#2f6f99\"></rect><rect x=\"8\" y=\"102\" width=\"84\" height=\"7\" fill=\"#e3812f\"></rect><path d=\"M10 66 L13 68.4 L16 68.4 L19 68.4 L22 68.4 L25 68.4 L28 68.4 L31 68.4 L34 68.4 L37 68.4 L40 68.4 L43 68.4 L46 68.4 L49 68.4 L52 68.4 L55 68.4 L58 68.4 L61 68.4 L64 68.4 L67 68.4 L70 68.4 L73 68.4 L76 68.4 L79 68.4 L82 68.4 L85 68.4 L88 68.4\" stroke=\"#fff\" stroke-width=\"1\" fill=\"none\"></path><path d=\"M10 87 L13 89.4 L16 89.4 L19 89.4 L22 89.4 L25 89.4 L28 89.4 L31 89.4 L34 89.4 L37 89.4 L40 89.4 L43 89.4 L46 89.4 L49 89.4 L52 89.4 L55 89.4 L58 89.4 L61 89.4 L64 89.4 L67 89.4 L70 89.4 L73 89.4 L76 89.4 L79 89.4 L82 89.4 L85 89.4 L88 89.4\" stroke=\"#fff\" stroke-width=\"1\" fill=\"none\"></path></g><path d=\"M15 101.63111760409058 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M18 102.51205259313367 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M21 103.31409788166545 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M24 104.03725346968591 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M27 104.68151935719503 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M30 105.24689554419284 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M33 105.73338203067932 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M36 106.1409788166545 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M39 106.46968590211833 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M42 106.71950328707085 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M45 106.89043097151205 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M48 106.98246895544193 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M51 106.99561723886049 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M54 106.92987582176771 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M57 106.78524470416362 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M60 106.56172388604821 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M63 106.25931336742147 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M66 105.87801314828342 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M69 105.41782322863403 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M72 104.87874360847334 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M75 104.26077428780131 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M78 103.56391526661797 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M81 102.7881665449233 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M84 101.9335281227173 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M44 57 Q50 64 56 57\" fill=\"#3a2f5a\"></path></g></g>", "legL": "<g><clipPath id=\"stc2_sampleC\"><path d=\"M50 -100 H300 V250 H50z\"/></clipPath><g clip-path=\"url(#stc2_sampleC)\"><path d=\"M37 97 h11 v14 h-11z M52 97 h11 v14 h-11z\" fill=\"#3a3f45\"/><rect x=\"33\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#5a3b25\"/><rect x=\"50\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#5a3b25\"/></g></g>", "legR": "<g><clipPath id=\"stc3_sampleC\"><path d=\"M-200 -100 H50 V250 H-200z\"/></clipPath><g clip-path=\"url(#stc3_sampleC)\"><path d=\"M37 97 h11 v14 h-11z M52 97 h11 v14 h-11z\" fill=\"#3a3f45\"/><rect x=\"33\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#5a3b25\"/><rect x=\"50\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#5a3b25\"/></g></g>"}, "back": {"head": "<g><circle cx=\"50\" cy=\"38\" r=\"23\" fill=\"#c48b5f\"/><path d=\"M27 38 Q27 14 50 14 Q73 14 73 38 Q73 50 65 55 Q57 52 50 56 Q43 52 35 55 Q27 50 27 38z\" fill=\"#3a2a20\"/><g transform=\"matrix(-1 0 0 1 100 0)\"><path d=\"M28 31 Q29 9 50 9 Q71 9 72 31z\" fill=\"#23272c\"/><path d=\"M26 30 Q50 26 74 30 L79 38 Q50 32 21 38z\" fill=\"#2e3338\"/><path d=\"M29 26 Q50 22 71 26\" stroke=\"#4a5058\" stroke-width=\".8\" stroke-dasharray=\"1.5 1.5\" fill=\"none\"/><path d=\"M45.5 20.7 L48.65 15.3 L50 17.55 L51.8 14.4 L54.5 20.7z\" fill=\"#e9ecee\"/></g></g>", "body": "<g><ellipse cx=\"50\" cy=\"117\" rx=\"30\" ry=\"3.5\" fill=\"rgba(0,0,0,.14)\"/><g transform=\"matrix(-1 0 0 1 100 0)\"><path d=\"M30 62 Q50 56 70 62 L72 99 Q50 103 28 99z\" fill=\"#3a2f5a\"/></g><g transform=\"matrix(-1 0 0 1 100 0)\"><clipPath id=\"stc1_sampleC\"><path d=\"M21 61 Q50 53 79 61 L87 101 Q50 109 13 101z\"></path></clipPath><g clip-path=\"url(#stc1_sampleC)\"><rect x=\"8\" y=\"53\" width=\"84\" height=\"7\" fill=\"#c0392b\"></rect><rect x=\"8\" y=\"60\" width=\"84\" height=\"7\" fill=\"#e3812f\"></rect><rect x=\"8\" y=\"67\" width=\"84\" height=\"7\" fill=\"#f2c230\"></rect><rect x=\"8\" y=\"74\" width=\"84\" height=\"7\" fill=\"#2e8b7a\"></rect><rect x=\"8\" y=\"81\" width=\"84\" height=\"7\" fill=\"#6a3fa0\"></rect><rect x=\"8\" y=\"88\" width=\"84\" height=\"7\" fill=\"#c0392b\"></rect><rect x=\"8\" y=\"95\" width=\"84\" height=\"7\" fill=\"#2f6f99\"></rect><rect x=\"8\" y=\"102\" width=\"84\" height=\"7\" fill=\"#e3812f\"></rect><path d=\"M10 66 L13 68.4 L16 68.4 L19 68.4 L22 68.4 L25 68.4 L28 68.4 L31 68.4 L34 68.4 L37 68.4 L40 68.4 L43 68.4 L46 68.4 L49 68.4 L52 68.4 L55 68.4 L58 68.4 L61 68.4 L64 68.4 L67 68.4 L70 68.4 L73 68.4 L76 68.4 L79 68.4 L82 68.4 L85 68.4 L88 68.4\" stroke=\"#fff\" stroke-width=\"1\" fill=\"none\"></path><path d=\"M10 87 L13 89.4 L16 89.4 L19 89.4 L22 89.4 L25 89.4 L28 89.4 L31 89.4 L34 89.4 L37 89.4 L40 89.4 L43 89.4 L46 89.4 L49 89.4 L52 89.4 L55 89.4 L58 89.4 L61 89.4 L64 89.4 L67 89.4 L70 89.4 L73 89.4 L76 89.4 L79 89.4 L82 89.4 L85 89.4 L88 89.4\" stroke=\"#fff\" stroke-width=\"1\" fill=\"none\"></path></g><path d=\"M15 101.63111760409058 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M18 102.51205259313367 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M21 103.31409788166545 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M24 104.03725346968591 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M27 104.68151935719503 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M30 105.24689554419284 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M33 105.73338203067932 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M36 106.1409788166545 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M39 106.46968590211833 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M42 106.71950328707085 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M45 106.89043097151205 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M48 106.98246895544193 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M51 106.99561723886049 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M54 106.92987582176771 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M57 106.78524470416362 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M60 106.56172388604821 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M63 106.25931336742147 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M66 105.87801314828342 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M69 105.41782322863403 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M72 104.87874360847334 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M75 104.26077428780131 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M78 103.56391526661797 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M81 102.7881665449233 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M84 101.9335281227173 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M44 57 Q50 64 56 57\" fill=\"#3a2f5a\"></path></g><path d=\"M36 61 Q33 56 29 60 M64 61 Q67 56 71 60\" stroke=\"#67261e\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><rect x=\"30\" y=\"54\" width=\"40\" height=\"44\" rx=\"8\" fill=\"#9e3a2e\"/><rect x=\"31\" y=\"51\" width=\"38\" height=\"11\" rx=\"5\" fill=\"#67261e\"/><path d=\"M50 64 V92\" stroke=\"#67261e\" stroke-width=\"3\"/><path d=\"M47.5 68 h5 M47.5 73 h5 M47.5 78 h5 M47.5 83 h5 M47.5 88 h5\" stroke=\"#b3655c\" stroke-width=\"1.2\"/><path d=\"M31 70 h38 M31 82 h38\" stroke=\"#1c252c\" stroke-width=\"1.6\"/><rect x=\"28\" y=\"95\" width=\"44\" height=\"8\" rx=\"4\" fill=\"#d9c9a0\"/><path d=\"M34 95 v8 M66 95 v8\" stroke=\"#8a7650\" stroke-width=\"1.4\"/></g>", "armL": "<g><path d=\"M31 69 L25 84\" stroke=\"#c0392b\" stroke-width=\"8\" stroke-linecap=\"round\"/><circle cx=\"25\" cy=\"84\" r=\"6.5\" fill=\"#c0392b\"/><mask id=\"stc8_sampleC\" maskUnits=\"userSpaceOnUse\" x=\"-200\" y=\"-100\" width=\"500\" height=\"350\"><rect x=\"-200\" y=\"-100\" width=\"500\" height=\"350\" fill=\"black\"/><path d=\"M31 69 L25 84\" stroke=\"white\" stroke-width=\"17\" stroke-linecap=\"round\" fill=\"none\"/></mask><g mask=\"url(#stc8_sampleC)\"><g transform=\"matrix(-1 0 0 1 100 0)\"><clipPath id=\"stc1_sampleC\"><path d=\"M21 61 Q50 53 79 61 L87 101 Q50 109 13 101z\"></path></clipPath><g clip-path=\"url(#stc1_sampleC)\"><rect x=\"8\" y=\"53\" width=\"84\" height=\"7\" fill=\"#c0392b\"></rect><rect x=\"8\" y=\"60\" width=\"84\" height=\"7\" fill=\"#e3812f\"></rect><rect x=\"8\" y=\"67\" width=\"84\" height=\"7\" fill=\"#f2c230\"></rect><rect x=\"8\" y=\"74\" width=\"84\" height=\"7\" fill=\"#2e8b7a\"></rect><rect x=\"8\" y=\"81\" width=\"84\" height=\"7\" fill=\"#6a3fa0\"></rect><rect x=\"8\" y=\"88\" width=\"84\" height=\"7\" fill=\"#c0392b\"></rect><rect x=\"8\" y=\"95\" width=\"84\" height=\"7\" fill=\"#2f6f99\"></rect><rect x=\"8\" y=\"102\" width=\"84\" height=\"7\" fill=\"#e3812f\"></rect><path d=\"M10 66 L13 68.4 L16 68.4 L19 68.4 L22 68.4 L25 68.4 L28 68.4 L31 68.4 L34 68.4 L37 68.4 L40 68.4 L43 68.4 L46 68.4 L49 68.4 L52 68.4 L55 68.4 L58 68.4 L61 68.4 L64 68.4 L67 68.4 L70 68.4 L73 68.4 L76 68.4 L79 68.4 L82 68.4 L85 68.4 L88 68.4\" stroke=\"#fff\" stroke-width=\"1\" fill=\"none\"></path><path d=\"M10 87 L13 89.4 L16 89.4 L19 89.4 L22 89.4 L25 89.4 L28 89.4 L31 89.4 L34 89.4 L37 89.4 L40 89.4 L43 89.4 L46 89.4 L49 89.4 L52 89.4 L55 89.4 L58 89.4 L61 89.4 L64 89.4 L67 89.4 L70 89.4 L73 89.4 L76 89.4 L79 89.4 L82 89.4 L85 89.4 L88 89.4\" stroke=\"#fff\" stroke-width=\"1\" fill=\"none\"></path></g><path d=\"M15 101.63111760409058 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M18 102.51205259313367 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M21 103.31409788166545 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M24 104.03725346968591 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M27 104.68151935719503 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M30 105.24689554419284 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M33 105.73338203067932 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M36 106.1409788166545 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M39 106.46968590211833 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M42 106.71950328707085 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M45 106.89043097151205 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M48 106.98246895544193 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M51 106.99561723886049 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M54 106.92987582176771 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M57 106.78524470416362 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M60 106.56172388604821 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M63 106.25931336742147 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M66 105.87801314828342 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M69 105.41782322863403 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M72 104.87874360847334 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M75 104.26077428780131 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M78 103.56391526661797 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M81 102.7881665449233 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M84 101.9335281227173 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M44 57 Q50 64 56 57\" fill=\"#3a2f5a\"></path></g></g></g>", "armR": "<g><path d=\"M69 69 L75 84\" stroke=\"#c0392b\" stroke-width=\"8\" stroke-linecap=\"round\"/><circle cx=\"75\" cy=\"84\" r=\"6.5\" fill=\"#c0392b\"/><mask id=\"stc9_sampleC\" maskUnits=\"userSpaceOnUse\" x=\"-200\" y=\"-100\" width=\"500\" height=\"350\"><rect x=\"-200\" y=\"-100\" width=\"500\" height=\"350\" fill=\"black\"/><path d=\"M69 69 L75 84\" stroke=\"white\" stroke-width=\"17\" stroke-linecap=\"round\" fill=\"none\"/></mask><g mask=\"url(#stc9_sampleC)\"><g transform=\"matrix(-1 0 0 1 100 0)\"><clipPath id=\"stc1_sampleC\"><path d=\"M21 61 Q50 53 79 61 L87 101 Q50 109 13 101z\"></path></clipPath><g clip-path=\"url(#stc1_sampleC)\"><rect x=\"8\" y=\"53\" width=\"84\" height=\"7\" fill=\"#c0392b\"></rect><rect x=\"8\" y=\"60\" width=\"84\" height=\"7\" fill=\"#e3812f\"></rect><rect x=\"8\" y=\"67\" width=\"84\" height=\"7\" fill=\"#f2c230\"></rect><rect x=\"8\" y=\"74\" width=\"84\" height=\"7\" fill=\"#2e8b7a\"></rect><rect x=\"8\" y=\"81\" width=\"84\" height=\"7\" fill=\"#6a3fa0\"></rect><rect x=\"8\" y=\"88\" width=\"84\" height=\"7\" fill=\"#c0392b\"></rect><rect x=\"8\" y=\"95\" width=\"84\" height=\"7\" fill=\"#2f6f99\"></rect><rect x=\"8\" y=\"102\" width=\"84\" height=\"7\" fill=\"#e3812f\"></rect><path d=\"M10 66 L13 68.4 L16 68.4 L19 68.4 L22 68.4 L25 68.4 L28 68.4 L31 68.4 L34 68.4 L37 68.4 L40 68.4 L43 68.4 L46 68.4 L49 68.4 L52 68.4 L55 68.4 L58 68.4 L61 68.4 L64 68.4 L67 68.4 L70 68.4 L73 68.4 L76 68.4 L79 68.4 L82 68.4 L85 68.4 L88 68.4\" stroke=\"#fff\" stroke-width=\"1\" fill=\"none\"></path><path d=\"M10 87 L13 89.4 L16 89.4 L19 89.4 L22 89.4 L25 89.4 L28 89.4 L31 89.4 L34 89.4 L37 89.4 L40 89.4 L43 89.4 L46 89.4 L49 89.4 L52 89.4 L55 89.4 L58 89.4 L61 89.4 L64 89.4 L67 89.4 L70 89.4 L73 89.4 L76 89.4 L79 89.4 L82 89.4 L85 89.4 L88 89.4\" stroke=\"#fff\" stroke-width=\"1\" fill=\"none\"></path></g><path d=\"M15 101.63111760409058 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M18 102.51205259313367 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M21 103.31409788166545 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M24 104.03725346968591 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M27 104.68151935719503 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M30 105.24689554419284 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M33 105.73338203067932 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M36 106.1409788166545 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M39 106.46968590211833 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M42 106.71950328707085 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M45 106.89043097151205 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M48 106.98246895544193 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M51 106.99561723886049 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M54 106.92987582176771 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M57 106.78524470416362 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M60 106.56172388604821 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M63 106.25931336742147 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M66 105.87801314828342 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M69 105.41782322863403 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M72 104.87874360847334 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M75 104.26077428780131 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M78 103.56391526661797 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M81 102.7881665449233 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M84 101.9335281227173 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"></path><path d=\"M44 57 Q50 64 56 57\" fill=\"#3a2f5a\"></path></g></g></g>", "legL": "<g><clipPath id=\"stc6_sampleC\"><path d=\"M-200 -100 H50 V250 H-200z\"/></clipPath><g clip-path=\"url(#stc6_sampleC)\"><g transform=\"matrix(-1 0 0 1 100 0)\"><path d=\"M37 97 h11 v14 h-11z M52 97 h11 v14 h-11z\" fill=\"#3a3f45\"/><rect x=\"33\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#5a3b25\"/><rect x=\"50\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#5a3b25\"/></g></g></g>", "legR": "<g><clipPath id=\"stc7_sampleC\"><path d=\"M50 -100 H300 V250 H50z\"/></clipPath><g clip-path=\"url(#stc7_sampleC)\"><g transform=\"matrix(-1 0 0 1 100 0)\"><path d=\"M37 97 h11 v14 h-11z M52 97 h11 v14 h-11z\" fill=\"#3a3f45\"/><rect x=\"33\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#5a3b25\"/><rect x=\"50\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#5a3b25\"/></g></g></g>"}, "pivot": {"head": [50, 58], "armL": [69, 69], "armR": [31, 69], "legL": [57.5, 98], "legR": [42.5, 98]}, "pivotBack": {"head": [50, 58], "armL": [31, 69], "armR": [69, 69], "legL": [42.5, 98], "legR": [57.5, 98]}, "order": ["legL", "legR", "body", "armL", "armR", "head"]}}];
const MOCK={
  gameInit(){const sm=SAMPLES[MOCKOPT.sample]||null;return{
    me:{uid:(location.hash.match(/uid=(\w+)/)||[])[1]||'test01',label:MOCKOPT.teacher?'先生（ためし）':'8年A組の登山者',rank:'中堅',title:'岩場の案内人',teacher:MOCKOPT.teacher,
        avatar:sm?sm.avatar:{wear:2,pack:1,hat:2,skin:0,face:1,sex:1,eq:{}},avatarSvg:sm?sm.svg:'',avatarRig:sm?sm.rig:null},
    open:MOCKOPT.teacher?{ok:true,msg:'先生は時間にかかわらず試せます（記録とポイントは残りません）。'}:{ok:!MOCKOPT.closed,msg:'今は授業の時間なので遊べません。15時30分から遊べます。'},
    mountains:[
      {unitId:'8歴05',name:'欧米諸国における近代化',field:'歴史',nen:'8',level:3,questions:12,best:{summit:false,at:'',plays:0}},
      {unitId:'8歴01',name:'ためしの山 レベル1',field:'歴史',nen:'8',level:1,questions:12,best:{summit:true,at:'2026-11-20',plays:3}},
      {unitId:'8歴02',name:'ためしの山 レベル2',field:'歴史',nen:'8',level:2,questions:12,best:{summit:false,at:'',plays:0}},
      {unitId:'8歴03',name:'ためしの山 レベル4',field:'歴史',nen:'8',level:4,questions:12,best:{summit:false,at:'',plays:0}},
      {unitId:'8歴04',name:'ためしの山 レベル5',field:'歴史',nen:'8',level:5,questions:12,best:{summit:false,at:'',plays:0}}
    ],
    rules:{timeLimit:20,questionsPerClimb:8,maxPlayers:4,climbLimit:240,helpPlus:10,charms:3,marksShow:15,marksScope:'学年',blood:MOCKOPT.blood,firebase:decodeURIComponent((location.hash.match(/fb=([^&]+)/)||[])[1]||''),chooseLevel:true,levels:[{level:1,name:'ハイキング',mix:{easy:70,normal:30,hard:0}},{level:2,name:'山歩き',mix:{easy:50,normal:40,hard:10}},{level:3,name:'登山',mix:{easy:30,normal:45,hard:25}},{level:4,name:'険しい山',mix:{easy:15,normal:40,hard:45}},{level:5,name:'吹雪の山',mix:{easy:5,normal:35,hard:60}}]},
    phrases:[
      {id:'p01',kind:'応援',text:'ここまで来れば、頂上は近いです。'},{id:'p02',kind:'応援',text:'落ち着いて問題を読めば、越えられます。'},
      {id:'p03',kind:'応援',text:'この先に登る人の健闘を祈ります。'},{id:'p04',kind:'応援',text:'ここを越えたら、ぜひ頂上まで。'},
      {id:'p05',kind:'無念',text:'ここで滑落しました。次は越えます。'},{id:'p06',kind:'無念',text:'時間が足りませんでした。'},
      {id:'p07',kind:'無念',text:'あと少しでした。'},{id:'p08',kind:'無念',text:'覚えなおして、また来ます。'},
      {id:'p09',kind:'注意',text:'この先、落石に注意してください。'},{id:'p10',kind:'注意',text:'ここの問題は、年代に気をつけてください。'},
      {id:'p11',kind:'注意',text:'人物の取りちがえに注意してください。'},{id:'p12',kind:'注意',text:'足場がくずれやすい場所です。'}
    ],
    dayLeft:{points:2}
  }},
  gameQuestions(unitId,n){
    if(MOCKOPT.closed&&!MOCKOPT.teacher)return{closed:true,msg:'今は授業の時間なので遊べません。15時30分から遊べます。'};
    if(!n)return[];
    const pool=QBANK.slice();for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
    return pool.slice(0,n).sort((a,b)=>a.level-b.level);
  },
  gameMarks(unitId){let m=[];try{m=JSON.parse(localStorage.getItem('yama_marks_'+unitId)||'[]')}catch(e){}return m.reverse().slice(0,15)},
  gameResult(r){
    if(r.mark){try{const k='yama_marks_'+r.unitId;const m=JSON.parse(localStorage.getItem(k)||'[]');m.push(Object.assign({id:'m'+Date.now().toString(36),at:new Date().toISOString().slice(0,10),avatarSvg:(INIT&&INIT.me.avatarSvg)||''},r.mark));localStorage.setItem(k,JSON.stringify(m.slice(-30)))}catch(e){}}
    if(MOCKOPT.teacher)return{points:0,newAch:[],best:{summit:!!r.summit},test:true};
    MOCKN=(typeof MOCKN==='number'?MOCKN:0)+1;{const lv=+r.level||3,lr=[.5,.75,1,1.3,1.6][lv-1]||1,cr=MOCKN>3?.5:1;const fp=MOCKN>5?0:(r.finds|0)*1;return{points:(r.summit?Math.round(10*lr*cr):0)+fp,newAch:r.summit?['初登頂']:[],best:{summit:r.summit},dayLeft:{points:Math.max(0,5-MOCKN)},detail:r.summit||fp?{level:lv,levelRate:r.summit?lr:0,nth:MOCKN,countRate:cr,cargoPoints:0,findPoints:fp}:null}}
  }
};
const LIVE=!!(window.google&&google.script&&google.script.run);
function call(fn,...a){
  if(LIVE){
    return new Promise((ok,ng)=>google.script.run.withSuccessHandler(ok).withFailureHandler(ng)[fn](...a));
  }
  return new Promise(ok=>setTimeout(()=>ok(MOCK[fn](...a)),120));
}

/* 仮の問題（記憶から書いたもの。正式な問題はソーシャルトレイルの問題集から出す） */
const QBANK=[
 {id:'T01',level:1,text:'権利の章典が出された国はどこですか。',choices:['フランス','イギリス','アメリカ','ドイツ'],answer:1,note:'名誉革命のあと、1689年にイギリスで出され、議会が国王の権力を制限しました。'},
 {id:'T02',level:1,text:'産業革命が最初に始まった国はどこですか。',choices:['イギリス','フランス','アメリカ','ロシア'],answer:0,note:'18世紀後半のイギリスで、綿織物の工業から機械化が始まりました。'},
 {id:'T03',level:1,text:'蒸気機関を改良し、工場の動力として広めた人物はだれですか。',choices:['エジソン','ワット','ニュートン','ダーウィン'],answer:1,note:'ワットが改良した蒸気機関が、工場や鉄道・蒸気船の動力になりました。'},
 {id:'T04',level:2,text:'1688年、イギリスの議会が国王を追放し、新しい国王を迎えたできごとを何といいますか。',choices:['ピューリタン革命','名誉革命','フランス革命','産業革命'],answer:1,note:'血を流さずに国王が替わったので名誉革命とよばれます。翌年、権利の章典が出されました。'},
 {id:'T05',level:2,text:'『法の精神』を書き、三権分立を説いた人物はだれですか。',choices:['ロック','ルソー','モンテスキュー','ナポレオン'],answer:2,note:'モンテスキューは、立法・行政・司法の三つの権力を分けることを説きました。'},
 {id:'T06',level:2,text:'『社会契約論』を書き、人民主権を説いた人物はだれですか。',choices:['ルソー','ロック','モンテスキュー','リンカン'],answer:0,note:'ルソーは、国の主権は人民にあると説き、フランス革命に影響をあたえました。'},
 {id:'T07',level:2,text:'南北戦争の中で奴隷解放宣言を出したアメリカの大統領はだれですか。',choices:['ワシントン','リンカン','ジェファーソン','ルーズベルト'],answer:1,note:'リンカンは1863年に奴隷解放宣言を出し、北部が南北戦争に勝ちました。'},
 {id:'T08',level:3,text:'アメリカの独立宣言が出された年はいつですか。',choices:['1689年','1776年','1789年','1861年'],answer:1,note:'1776年、イギリスの植民地だった13の州が独立宣言を出しました。1789年はフランス革命が始まった年です。'},
 {id:'T09',level:3,text:'フランス革命の中で出された、人は生まれながらに自由で平等であるとうたった宣言を何といいますか。',choices:['権利の章典','独立宣言','人権宣言','奴隷解放宣言'],answer:2,note:'1789年、フランス革命が始まった年に人権宣言が出されました。'},
 {id:'T10',level:3,text:'プロイセンの首相として、ドイツの統一を進めた人物はだれですか。',choices:['ナポレオン','ビスマルク','クロムウェル','ルイ16世'],answer:1,note:'ビスマルクは軍備を強める政策で戦争に勝ち、1871年にドイツ帝国が成立しました。'},
 {id:'T11',level:1,text:'アメリカ独立戦争で総司令官をつとめ、初代大統領になった人物はだれですか。',choices:['リンカン','ワシントン','ジェファーソン','フランクリン'],answer:1,note:'ワシントンは独立戦争で植民地の軍を率い、のちに初代大統領になりました。'},
 {id:'T12',level:2,text:'フランス革命のあと皇帝となり、ヨーロッパの大部分を支配した人物はだれですか。',choices:['ルイ14世','ビスマルク','ナポレオン','クロムウェル'],answer:2,note:'ナポレオンは1804年に皇帝となり、ヨーロッパの大部分を支配しましたが、ロシア遠征に失敗して没落しました。'}
];


/* avatarSvg が空のとき：avatar の数字から代わりの姿を描く */
function avatarFromNums(a){
  a=a||{};const pick=(arr,i)=>arr[Math.abs(Math.floor(Number(i)||0))%arr.length];
  const wear=pick(['#c0392b','#2c6383','#e2b934','#4a6b3a','#6a3fa0','#2b3e66','#9e3a2e','#20262c'],a.wear),
        pack=pick(['#7a5230','#4a6b3a','#9e3a2e','#2f5d50'],a.pack),skin=pick(['#f6d2b3','#e5b48a','#c48b5f','#8d5a3b'],a.skin),
        hat=pick(['#23272c','#4a6b3a','#e2b934','#2b3e66'],a.hat);
  return `<ellipse cx="50" cy="117" rx="30" ry="3.5" fill="rgba(0,0,0,.14)"/><rect x="22" y="58" width="56" height="34" rx="8" fill="${pack}"/>
<path d="M37 97 h11 v14 h-11z M52 97 h11 v14 h-11z" fill="#3b4650"/><rect x="33" y="110" width="17" height="7" rx="3" fill="#5a3b25"/><rect x="50" y="110" width="17" height="7" rx="3" fill="#5a3b25"/>
<path d="M30 62 Q50 56 70 62 L72 99 Q50 103 28 99z" fill="${wear}"/><circle cx="25" cy="84" r="6.5" fill="${wear}"/><circle cx="75" cy="84" r="6.5" fill="${wear}"/>
<circle cx="50" cy="38" r="23" fill="${skin}"/><path d="M24 36 Q24 6 50 6 Q76 6 76 36z" fill="${hat}" stroke="#1c252c" stroke-width="1.4"/>
<circle cx="42" cy="40" r="4.5" fill="#fff"/><circle cx="43" cy="41" r="2" fill="#1c252c"/><circle cx="58" cy="40" r="4.5" fill="#fff"/><circle cx="57" cy="41" r="2" fill="#1c252c"/>
<path d="M45 51 h10" stroke="#1c252c" stroke-width="2.4" stroke-linecap="round"/>`;
}
/* 滑落のときに切り分ける範囲（仕様書の図より：x,y,w,h） */
const PARTS=[[17,0,67,63],[19,57,63,42],[13,74,20,22],[67,74,20,22],[28,96,44,24]];

/* ===== 共通 ===== */
const $=s=>document.querySelector(s);const ui=$('#ui');const cv=$('#cv');const g=cv.getContext('2d');
const VW=960,VH=540;
function rng(seed){let h=1779033703^seed.length;for(const c of seed){h=Math.imul(h^c.charCodeAt(0),3432918353);h=h<<13|h>>>19}
  return function(){h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return(h>>>0)/4294967296}}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function iconSvg(i,sz=34){
  const c='#222';const P=[
    `<line x1="10" y1="4" x2="10" y2="30" stroke="${c}" stroke-width="2.5"/><path d="M11 5 L28 10 L11 16 Z" fill="#c8541e" stroke="${c}"/>`,
    `<path d="M17 3 L21 13 L32 13 L23 20 L26 31 L17 24 L8 31 L11 20 L2 13 L13 13 Z" fill="#f2c230" stroke="${c}"/>`,
    `<path d="M17 3 L32 30 L2 30 Z" fill="#f2c230" stroke="${c}" stroke-width="1.5"/><rect x="15.5" y="12" width="3" height="10" fill="${c}"/><rect x="15.5" y="24" width="3" height="3" fill="${c}"/>`,
    `<path d="M17 3 C24 14 28 18 28 23 A11 9 0 0 1 6 23 C6 18 10 14 17 3 Z" fill="#6fa8dc" stroke="${c}"/>`,
    `<path d="M17 2 L31 17 L22 17 L22 32 L12 32 L12 17 L3 17 Z" fill="#7cbf6a" stroke="${c}"/>`,
    `<circle cx="17" cy="9" r="6" fill="#e9a0b5" stroke="${c}"/><circle cx="9" cy="17" r="6" fill="#e9a0b5" stroke="${c}"/><circle cx="25" cy="17" r="6" fill="#e9a0b5" stroke="${c}"/><circle cx="17" cy="24" r="6" fill="#e9a0b5" stroke="${c}"/><circle cx="17" cy="17" r="4" fill="#f2c230"/>`];
  return `<svg viewBox="0 0 34 34" width="${sz}" height="${sz}" aria-hidden="true">${P[i]||''}</svg>`}
const ICONIMG=[];function loadIcons(){for(let i=0;i<6;i++){const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 34 34">${iconSvg(i).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>`);ICONIMG[i]=im}}
loadIcons();

/* ===== 状態 ===== */
let INIT=null,R=null,S=null;   // INIT=gameInit の値、R=rules、S=1回の登山
let avatarImg=null,partImgs=[],walkImgs=null;
function makeAvatar(svg){return new Promise(ok=>{
  const im=new Image();im.onload=()=>{
    const c=document.createElement('canvas');c.width=200;c.height=240;const x=c.getContext('2d');x.drawImage(im,0,0,200,240);
    partImgs=PARTS.map(([px,py,pw,ph],k)=>{const p=document.createElement('canvas');p.width=pw*2;p.height=ph*2;const q=p.getContext('2d');q.drawImage(c,px*2,py*2,pw*2,ph*2,0,0,pw*2,ph*2);
      if(k===1){[PARTS[2],PARTS[3]].forEach(([ax,ay,aw,ah])=>q.clearRect((ax-px)*2,(ay-py)*2,aw*2,ah*2))}
      if(k===0)q.clearRect(0,(57-py)*2,pw*2,12);
      return{c:p,x:px,y:py,w:pw,h:ph,k}});
    // 歩くときに動かす部品：上半身（脚を消したもの）と、左右の脚
    const up=document.createElement('canvas');up.width=200;up.height=240;const u=up.getContext('2d');u.drawImage(c,0,0);u.clearRect(54,206,92,34);
    const leg=(lx)=>{const p=document.createElement('canvas');p.width=44;p.height=48;p.getContext('2d').drawImage(c,lx*2,96*2,44,48,0,0,44,48);return p};
    walkImgs={up,legL:leg(28),legR:leg(50)};
    avatarImg=c;BACK=null;ok()};
  im.onerror=()=>ok();
  im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120" width="200" height="240">${svg}</svg>`);
})}

/* ===== 画面：山を選ぶ ===== */
async function boot(){
  ui.innerHTML=`<div class="ov"><div class="card"><p>読みこんでいます…</p></div></div>`;
  try{INIT=await call('gameInit')}catch(e){ui.innerHTML=`<div class="ov"><div class="card"><h2>山の入口を開けませんでした</h2><p>${esc(e&&e.message||e)}</p><p>ソーシャルトレイルの画面にもどって、もう一度「山に挑む」を押してください。</p></div></div>`;return}
  R=INIT.rules;await makeAvatar(INIT.me.avatarSvg||avatarFromNums(INIT.me.avatar));
  await makeRig(INIT.me.avatarRig);

  showSelect();
}

function phrase(id){const p=(INIT.phrases||[]).find(p=>p.id===id);return p?p.text:''}
function toast(html,sec=2.4){S.toast={html:tchTx(html),until:S.t+sec};renderToast()}
function renderToast(){let el=$('#toast');const t=S&&S.toast;
  if(!t||S.t>t.until||S.state==='quiz'||S.state==='note'||S.state==='hut'||S.state==='hutres'||S.paused||(S.state==='done'&&ui.firstElementChild)){if(el)el.remove();return}
  if(!el){el=document.createElement('div');el.id='toast';el.className='toast';$('#lay').appendChild(el)}
  if(el._h!==t.html){el.innerHTML=t.html;el._h=t.html}}

// ポイントのうちわけ（ソーシャルトレイルの gameResult が返す detail）。例：（レベル5 ×1.6・今日4回目 ×0.5・物資 +2）
let MOCKN=0;
function ptDetail(d){if(!d||typeof d!=='object')return'';const f=v=>String(Math.round(Number(v)*100)/100),a=[];
  if(d.level!=null)a.push(`レベル${esc(d.level)} ×${f(d.levelRate)}`);if(d.nth!=null)a.push(`今日${esc(d.nth)}回目${Number(d.countRate)!==1?' ×'+f(d.countRate):''}`);if(Number(d.cargoPoints)>0)a.push(`物資 ＋${esc(d.cargoPoints)}`);if(Number(d.findPoints)>0)a.push(`落とし物 ＋${esc(d.findPoints)}`);
  return a.length?`<span class="small">（${a.join('・')}）</span>`:''}
function grayAvatar(svg,done){const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=100;c.height=120;const x=c.getContext('2d');x.drawImage(im,0,0,100,120);
    try{const d=x.getImageData(0,0,100,120),p=d.data;for(let i=0;i<p.length;i+=4){const v=(p[i]*.3+p[i+1]*.59+p[i+2]*.11)*.8+30;p[i]=p[i+1]=p[i+2]=v}x.putImageData(d,0,0)}
    catch(e){const c2=document.createElement('canvas');c2.width=100;c2.height=120;const y=c2.getContext('2d');y.filter='grayscale(1) brightness(.85)';y.drawImage(c,0,0);done(c2);return}
    done(c)};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120" width="100" height="120">${svg}</svg>`)}
const BG={imgs:{},tried:false};
const BGL={npfar:{sc:1.2,y:.29,k:.02,pf:.03},npterr:{sc:1.12,y:.45,k:.05,pf:.1},nphigh:{sc:1.12,y:.44,k:.05,pf:.1},npgorge:{sc:1.15,y:.46,k:.05,pf:.1},far:{sc:.62,y:.30,k:.02,pf:.03},mid:{sc:.72,y:.42,k:.04,pf:.07},near:{sc:.85,y:.5,k:.08,pf:.13},volcano:{sc:.66,y:.33,k:.02,pf:.03}};
function loadBg(){if(BG.tried)return;BG.tried=true;const emb=window.__yamaBG||{},base=window.__yamaBase;
  ['sky','far','mid','near','volcano','npfar','npterr','nphigh','npgorge'].forEach(n=>{const src=emb[n]||(base?base+'bg/'+n+'.webp':null);if(!src)return;const im=new Image();if(!emb[n])im.crossOrigin='anonymous';
    im.onload=()=>{const L=BGL[n];if(!L){BG.imgs[n]=im;return}const w=Math.round(im.width*L.sc),h=Math.round(im.height*L.sc),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);BG.imgs[n]=c};
    im.src=src})}
const BGINFO={"sky": {}, "far": {"w": 1721, "h": 580, "sky": 215.1, "top": 190.6}, "mid": {"w": 1880, "h": 580, "sky": 165.1, "top": 107.2}, "near": {"w": 1924, "h": 580, "sky": 191.9, "top": 176.8}, "volcano": {"w": 1991, "h": 580, "sky": 336.7, "top": 33.9}, "npfar": {"w": 1796, "h": 300, "sky": 73.8, "top": 0.0}, "nphigh": {"w": 1491, "h": 300, "sky": 48.3, "top": 0.0}, "npterr": {"w": 1532, "h": 300, "sky": 48.3, "top": 0.0}, "npgorge": {"w": 1327, "h": 300, "sky": 41.4, "top": 0.0}};
/* ===== 山の形をつくる（レベルごとの決まりの中で、登るたびにちがう形にする） =====
   座標は上がマイナス。道（plat）は左から右の順に点を並べる。walls＝岩壁（rope:true は一枚岩）、gaps＝すき間・クレバス
   legs＝ふもとから山頂までの道のりの順番。
   branch＝右の折り返しから、さらに右へ進んで岩壁（ロープ）を登る近道の数（つくれる場所があるときだけ）。
   wallH＝岩壁の高さ、ropeH＝一枚岩（ロープ）の高さ、fork＝岩壁の手前に巻き道（遠回りだが安全な道）をつける割合。
   river＝川（樹林帯と岩場に出る。どのレベルにも出す）。w＝出やすさ、max＝1つの山に出る数の上限、deep＝深い川（吊り橋かロープでわたる）になる割合、
     rise＝雨がふっていない日にも、上流の雨や雪どけで水かさが増える川になる割合（雨の日は、すべての川の水かさが増える）
   big＝大岩壁（アルパインの大きな岩壁）。[ピッチの数, 1ピッチの高さの下限, 上限, 出はじめる高さの割合]。ピッチの間に、休める小さな岩だな（テラス）がある。
     空気がうすい所（thin）より下で登り終わるようにしてある。高さを変えるときは、出はじめる割合＋ピッチの高さの合計が thin をこえないようにする。
     巻き道はない。0 のレベルには出さない */
const GEN={
 1:{H:1100,big:0,w:{trail:3,sw:2,wall:1.3,gap:.8,slab:0,ice:0},wallH:[120,160],ropeH:[110,140],fork:.6,trav:[0,30],slope:[6,28],steep:.25,tiers:[2,2],thin:0,snowFrom:2,crev:0,branch:1,river:{w:1.3,max:2,deep:.35,rise:.2}},
 2:{H:1200,big:0,w:{trail:3,sw:2,wall:1.4,gap:1,slab:.8,ice:0},wallH:[150,200],ropeH:[130,170],fork:.6,trav:[0,50],slope:[8,32],steep:.35,tiers:[2,4],thin:0,snowFrom:.72,crev:0,branch:1,river:{w:1.3,max:3,deep:.45,rise:.3}},
 3:{H:1300,big:0,w:{trail:2.5,sw:2,wall:1.6,gap:1,slab:1,ice:.9},wallH:[190,250],ropeH:[170,220],fork:.55,trav:[0,70],slope:[10,36],steep:.45,tiers:[2,4],thin:0,snowFrom:.58,crev:1,branch:2,river:{w:1.2,max:3,deep:.5,rise:.4}},
 4:{H:1400,big:[2,200,250,.33],w:{trail:2.2,sw:2,wall:1.8,gap:1.1,slab:1,ice:1},wallH:[230,300],ropeH:[210,260],fork:.5,trav:[0,90],slope:[12,40],steep:.5,tiers:[2,4],thin:.74,snowFrom:.52,crev:1,branch:2,river:{w:1.1,max:3,deep:.55,rise:.5}},
 5:{H:1500,big:[3,170,220,.22],w:{trail:2,sw:2,wall:2,gap:1.2,slab:1.2,ice:1.2},wallH:[260,340],ropeH:[240,300],fork:.5,trav:[0,90],slope:[14,42],steep:.55,tiers:[2,4],thin:.68,snowFrom:.45,crev:1,branch:2,river:{w:1,max:3,deep:.6,rise:.6}}};
/* ===== ミスを誘うしかけ（レベルごと。先生が数値を変えられる） =====
   rhythm＝リズム崩し：同じ間かくの岩のすき間が n 個続き、最後の1つだけ間かくが短い。w＝出やすさ、n＝すき間の数、step＝ふつうの間かく、short＝最後の短い間かく、gapW＝すき間の幅
   crumble＝崩れる足場：乗ると delay 秒で崩れる足場が、谷の上に len の長さで続く（止まらずにわたれば落ちない）。w＝出やすさ
   lost＝1つの山に置く落とし物（遺失物）の数。危ない場所（崩れる足場の上・短い間かくの上・つづら折りの折り返しの道のはし・凍った斜面・ガレ場）の地面に置く。そばで立ち止まると拾える
   どの山にも、リズム崩しと崩れる足場を1つずつは出す（出せる場所があるとき） */
const LURE={
 1:{rhythm:{w:.7,n:3,step:[140,155],short:78,gapW:36},crumble:{w:.5,len:[110,140],delay:1.6},lost:3},
 2:{rhythm:{w:.8,n:3,step:[140,155],short:74,gapW:38},crumble:{w:.6,len:[130,160],delay:1.5},lost:3},
 3:{rhythm:{w:.9,n:4,step:[135,150],short:70,gapW:40},crumble:{w:.7,len:[140,180],delay:1.35},lost:4},
 4:{rhythm:{w:1,n:4,step:[135,150],short:66,gapW:42},crumble:{w:.8,len:[160,200],delay:1.2},lost:4},
 5:{rhythm:{w:1,n:4,step:[130,145],short:64,gapW:42},crumble:{w:.8,len:[160,210],delay:1.1},lost:5}};
// 落とし物の種類（名前は画面に出す。img＝assets の画像の名前。画像がないときは、ゲームの中でかんたんな絵をかく）
const LOST=[{k:'bottle',name:'水筒'},{k:'glove',name:'手袋'},{k:'map',name:'地図'},{k:'cap',name:'帽子'},{k:'compass',name:'方位磁針'},{k:'binoc',name:'双眼鏡'}];
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hashStr(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
// opt.rivers＝出す川の種類を順に決める（練習の山で使う。例：['ford','deep']）
function genCourse(lv,seed,opt){const OR=opt&&opt.rivers||null;
  const G=GEN[lv],r=rng(hashStr(seed));let sn=null;try{sn=new SimplexNoise(String(seed))}catch(e){}
  const N=(a,b)=>sn?sn.noise2D(a,b):Math.sin(a*2.3+b)*.6;
  const C={lv,seed,H:G.H,plats:[],walls:[],gaps:[],signs:[],hints:[],legs:[],bigs:{},thinY:G.thin?-G.H*G.thin:-1e9,snow:G.snowFrom<1};
  let x=0,y=0,pid=0,wid=0;const R=(a,b)=>a+(b-a)*r();
  const ZN={forest:['樹林帯','#9c7b52'],rock:['岩場','#a58c6c'],scree:['ガレ場','#9d978c'],snow:['雪の斜面','#e9eef4'],
    ridge:[G.snowFrom<1?'雪の稜線':'岩の稜線',G.snowFrom<1?'#eef2f7':'#b1a79a']};
  const zoneOf=yy=>{const f=-yy/G.H;if(f<.2)return'forest';if(f<G.snowFrom)return f>.42?'scree':'rock';if(f<.9)return'snow';return'ridge'};
  const hint=(p,hx,t)=>C.hints.push({p:p.id,x:hx,t});
  const once={};
  function trail(dir,len,o={}){
    const z=o.zone||zoneOf(y),x0=x,y0=y;const pts=[[x,y]];let left=len,cx=x,cy=y,first=true,lastSteep=0;
    while(left>4){let run=Math.min(left,28+r()*44);
      if(!o.flat&&!first&&!lastSteep&&left>80&&r()<G.steep*.25){lastSteep=1;const sr=R(18,24),rise=R(24,32);cx+=dir*sr;cy-=rise;pts.push([cx,cy]);left-=sr;
        if(!once.steep){once.steep=1;o.steepAt=cx-dir*(sr+30)}continue}
      let ang=G.slope[0]+(G.slope[1]-G.slope[0])*(.5+.5*N(cx*.006,cy*.004+lv));ang=Math.min(ang,first?24:38);if(o.flat)ang*=.45;if(!first&&r()<.1)ang=-ang*.35;
      cx+=dir*run;cy-=Math.tan(ang*Math.PI/180)*run;pts.push([cx,cy]);left-=run;first=false;lastSteep=0}
    // つづら折りの段は、上下の道の間をあける（足りなければ、道をのばして高さをかせぐ）
    while(o.minRise&&y0-cy<o.minRise){const run=30+r()*20,ang=22+r()*12;cx+=dir*run;cy-=Math.tan(ang*Math.PI/180)*run;pts.push([cx,cy])}
    pts.sort((a,b)=>a[0]-b[0]);
    const p={id:'p'+(pid++),zk:z,zone:ZN[z][0],col:ZN[z][1],pts,dir,exposed:['scree','snow','ridge'].includes(z)};
    const lo=Math.min(x0,cx),hi=Math.max(x0,cx);
    if(z==='forest'&&len>200&&!o.flat2){p.logs=[];const n=1+Math.floor(r()*2);for(let i=0;i<n;i++)p.logs.push(lo+(hi-lo)*(.3+.4*i/Math.max(1,n-1)+r()*.08))}
    if(z==='scree'&&len>220&&r()<.7)p.scree=[[lo+(hi-lo)*.3,lo+(hi-lo)*.7]];
    if(o.ice){p.ice=[[lo+(hi-lo)*.3,lo+(hi-lo)*.75]];const sx=dir>0?p.ice[0][0]-60:p.ice[0][1]+60;C.signs.push({p:p.id,x:sx,icon:'cramp',t:['この先 凍った斜面','4 キーでアイゼン']});
      if(!once.ice){once.ice=1;hint(p,sx,'凍った斜面です。アイゼンをつけないとすべります。4 キーでアイゼンをつけます。')}}
    if(o.steepAt!=null)hint(p,o.steepAt,'急な段は歩いて登れません。ジャンプ（スペース）で上がります。');
    if(p.logs&&!once.log){once.log=1;hint(p,p.logs[0]-dir*45,'倒れた木は、ジャンプ（スペース）でこえます。')}
    if(p.scree&&!once.scree){once.scree=1;hint(p,dir>0?p.scree[0][0]:p.scree[0][1],'ガレ場です。止まると足もとがくずれて、ずり落ちます。')}
    if(C.thinY>-1e9&&cy<C.thinY&&!once.thin){once.thin=1;const tx=x0+dir*20;C.signs.push({p:p.id,x:tx,icon:'oxy',t:['この先 空気がうすい','5 キーで酸素ボンベ']});hint(p,tx,'空気がうすくなってきました。酸素ボンベを使わないと、すぐにつかれて動きがにぶります。5 キーで酸素ボンベを使います。')}
    C.plats.push(p);C.legs.push({p:p.id,a:x0,b:cx});x=cx;y=cy;return p}
  function wall(rope,o={}){const z=zoneOf(y),last=C.plats[C.plats.length-1];
    // 岩壁の下に、立てる小さな平らな所をつける
    last.pts.push([x+40,y]);if(last.dir>0)C.legs[C.legs.length-1].b=x+40;
    const h=o.h||(rope?R(G.ropeH[0],G.ropeH[1]):R(G.wallH[0],G.wallH[1])),trav=rope?0:R(G.trav[0],G.trav[1])*(r()<.55?1:0);
    const w={id:'w'+(wid++),rope:!!rope,bx:x+22,by:y,top:y-h,ex:x+40+trav,seed:Math.floor(r()*1e6),zone:o.zone||(rope?'一枚岩（ロープ）':trav>20?'岩壁（右へ横切る）':'岩壁'),snowy:z==='snow'||z==='ridge',big:o.big||0};
    last.wall=w.id;C.walls.push(w);C.legs.push({w:w.id});
    if(rope){C.signs.push({p:last.id,x:x-30,icon:'rope',t:['この先 一枚岩','1 キーでロープ']});if(!once.rope){once.rope=1;hint(last,x-60,'手がかりのない一枚岩です。1 キーでロープを出してから進みます。')}}
    else if(o.big){}
    else if(!once.wall){once.wall=1;hint(last,x-20,'岩壁です。光っている手がかりをクリック（タップ）すると、手がそこへのびます。')}
    // 巻き道：岩壁の手前で道が分かれ、左へ折り返して、ゆるい坂を2段登って岩壁の上に出る
    if(!o.big&&(r()<G.fork||!once.fork))detour(last,w);
    x=w.ex;y=w.top}
  function detour(last,w){const F=w.bx-22-70,yF=surfAt(last,F);if(yF==null)return;const D=yF-w.top,end=w.bx-12;
    for(const deg of [7,9,11,13]){const s=Math.tan(deg*Math.PI/180),L1=(D-(end-F)*s)/(2*s);if(L1<160)return;if(L1>1100)continue;
      const z=zoneOf(yF),A=F-L1,yA=yF-L1*s;
      const q1=[[A,yA]],q2=[[A,yA]];
      // 分かれ道のすぐ先は少し急にして、下の道と見分けやすくする
      for(let k=1;k<=8;k++){const xx=A+L1*k/8;q1.push([xx,yA+(xx-A)*s])}q1[q1.length-1]=[F,yF];q1[q1.length-2][1]-=4;
      for(let k=1;k<=10;k++){const xx=A+(end-A)*k/10;q2.push([xx,yA-(xx-A)*s])}q2[q2.length-1]=[end,w.top];q2.push([w.ex,w.top]);
      // ほかの道や岩壁とぶつからないか確かめる
      const bad=[q1,q2].some(pts=>{for(let i=1;i<pts.length;i++)for(let f=0;f<1;f+=.2){const xx=pts[i-1][0]+(pts[i][0]-pts[i-1][0])*f,yy=pts[i-1][1]+(pts[i][1]-pts[i-1][1])*f;
        for(const p of C.plats){if(p===last)continue;const sy=surfAt(p,xx);if(sy!=null&&Math.abs(sy-yy)<75)return true}
        for(const o of C.walls)if(o!==w&&xx>o.bx-30&&xx<o.ex+30&&yy>o.top-60&&yy<o.by+20)return true}return false});
      if(bad)continue;
      const mk=(pts,dir)=>{const p={id:'p'+(pid++),zk:z,zone:ZN[z][0],col:ZN[z][1],pts,dir,exposed:false,det:{w:w.id,y0:yF,y1:w.top}};C.plats.push(p);return p};
      const p1=mk(q1,-1);mk(q2,1);once.fork=1;w.det=p1.id;p1.fork={plat:last.id,x:F};

      return}}
  function surfAt(p,xx){const a=p.pts;if(xx<a[0][0]-.5||xx>a[a.length-1][0]+.5)return null;for(let i=1;i<a.length;i++)if(xx<=a[i][0]){const f=(xx-a[i-1][0])/((a[i][0]-a[i-1][0])||1);return a[i-1][1]+(a[i][1]-a[i-1][1])*f}return a[a.length-1][1]}
  function gap(){const z=zoneOf(y),crev=G.crev&&(z==='snow'||z==='ridge');const wd=crev?R(70,78):R(40,47);const last=C.plats[C.plats.length-1];
    C.gaps.push({a:x,b:x+wd,kind:crev?'crev':'rock'});
    if(crev&&!once.crev){once.crev=1;hint(last,x-90,'クレバスです。幅が広いので、ダッシュ（Shift）しながらジャンプします。')}
    if(!crev&&!once.gap){once.gap=1;hint(last,x-40,'岩のすき間です。手前でジャンプします。')}
    x+=wd;y+=R(-4,2)}
  // リズム崩し：同じ間かくの岩のすき間が続き、最後の1つだけ間かくが短い（ジャンプのリズムがくずれる）
  C.crumbles=[];const LS=[];   // LS＝落とし物を置ける危ない場所
  // 大岩壁：岩壁を何ピッチも続けて登る。ピッチの間に、立って休める小さな岩だな（テラス）がある。巻き道はない
  function bigwall(){const [n,h0,h1]=G.big,last=C.plats[C.plats.length-1];
    C.signs.push({p:last.id,x:x-40,icon:'',t:['この先 大岩壁',`${n}ピッチ・巻き道なし`]});
    hint(last,x-90,`大岩壁です。${n}つの岩壁が、小さな岩だなをはさんで続きます。岩だなで立ち止まると、スタミナが少しもどります。風が強い間は、手をのばさずに待ちます。`);
    for(let i=0;i<n;i++){wall(false,{h:R(h0,h1),big:i+1,zone:`大岩壁（${i+1}／${n}ピッチ）`});
      if(i<n-1){const t=trail(1,R(110,140),{flat:1});t.zone='岩だな（テラス）';t.terrace=1;t.exposed=true}}
    C.big={n}}
  function rhythm(){const L=LURE[lv].rhythm,st=R(L.step[0],L.step[1]);let last=C.plats[C.plats.length-1];
    // 最初のすき間の手前は、ふつうの間かくと同じ長さの平らな道にする（リズムをつくる）
    last=trail(1,st,{flat:1,flat2:1});
    for(let i=0;i<L.n;i++){C.gaps.push({a:x,b:x+L.gapW,kind:'rock',rhy:1});x+=L.gapW;y+=R(-2,1);
      if(i===0&&!once.gap){once.gap=1;hint(last,x-L.gapW-40,'岩のすき間です。手前でジャンプします。')}
      const len=i===L.n-2?L.short:st;last=trail(1,len,{flat:1,flat2:1});
      if(i===L.n-2)LS.push({p:last.id,x:x-len/2,at:'short'})}}
  // 崩れる足場：谷の上にかかった、もろい岩棚（雪の所では雪の橋）。乗ると少しして崩れる。足場は小さな板に分けて、1枚ずつ崩れる
  function crumble(){const L=LURE[lv].crumble,z=zoneOf(y),snow=z==='snow'||z==='ridge',len=R(L.len[0],L.len[1]),n=Math.max(3,Math.round(len/34)),pw=len/n,last=C.plats[C.plats.length-1],id='c'+C.crumbles.length;
    C.gaps.push({a:x,b:x+len,kind:'crumble',cr:id,snow});const ps=[];
    for(let i=0;i<n;i++){const x0=x+i*pw,p={id:'p'+(pid++),zk:z,zone:snow?'雪の橋':'もろい岩棚',col:snow?'#e9eef4':'#a58c6c',pts:[[x0,y],[x0+pw,y]],dir:1,exposed:false,cr:id,keep:1};C.plats.push(p);C.legs.push({p:p.id,a:x0,b:x0+pw});ps.push(p.id)}
    C.crumbles.push({id,a:x,b:x+len,y,ps,snow,delay:L.delay});
    // 崩れる足場の前には、立て看板を置かない（先生の希望）。はじめての1つ目だけ、近づいたときに知らせの文が出る
    if(!once.crumble){once.crumble=1;hint(last,x-70,snow?'雪の橋です。乗ると少しして雪がくずれます。止まらずに、ひと続きにわたります。':'もろい岩棚です。乗ると少しして岩がくずれます。止まらずに、ひと続きにわたります。')}
    LS.push({p:ps[Math.floor(n/2)],x:x+(Math.floor(n/2)+.5)*pw,at:'crumble'});x+=len}
  // 川：浅い川（ford）は道を川底まで下げて、歩いてわたる。深い川（deep）は谷にして、吊り橋（板の列が2つ）と、わたるためのロープをかける
  C.rivers=[];
  function river(){const z=zoneOf(y),dr=r()<G.river.deep,deep=OR&&OR[C.rivers.length]?OR[C.rivers.length]==='deep':dr,id='r'+C.rivers.length,last=C.plats[C.plats.length-1];
    const rise=r()<G.river.rise;
    if(!deep){const D=R(32,40),bank=D*1.7,W=R(150,190),pts=[];   // 岸の坂は 41度より急にしない（歩いて下りて、上がれるように）
      for(let xx=0;xx<=W+.1;xx+=8){const t=Math.min(1,xx/bank,(W-xx)/bank),e=t*t*(3-2*t);pts.push([x+xx,y+D*e+(t>=1?Math.sin(xx*.09)*2:0)])}
      const p={id:'p'+(pid++),zk:z,zone:ZN[z][0],col:ZN[z][1],pts,dir:1,exposed:false,river:id,keep:1};C.plats.push(p);C.legs.push({p:p.id,a:x,b:x+W});
      C.rivers.push({id,kind:'ford',a:x,b:x+W,y,wy:y+R(10,14),D,p:p.id,rise});
      C.signs.push({p:last.id,x:x-50,icon:'',t:['この先 川','歩いてわたる']});
      if(!once.ford){once.ford=1;hint(last,x-70,'川です。水の中ではスタミナが急に減ります。食料を食べてスタミナをもどしてから、止まらずにわたります。')}
      x+=W;return}
    const W=R(150,190),pts=[];for(let xx=0;xx<=W+.1;xx+=6){const t=xx/W;pts.push([x+xx,y+12*4*t*(1-t)])}
    const p={id:'p'+(pid++),zk:z,zone:ZN[z][0],col:ZN[z][1],pts,dir:1,exposed:true,river:id,bridge:1,keep:1};C.plats.push(p);C.legs.push({p:p.id,a:x,b:x+W});
    // 板がぬけた穴：奥（0）と手前（1）の列に、同じ所で両方ぬけないように置く
    const holes=[];let hx=x+R(26,40),ln=r()<.5?0:1;while(hx<x+W-34){const w=R(16,22);holes.push({lane:ln,x0:hx,x1:hx+w});hx+=w+R(26,44);ln=r()<.7?1-ln:ln}
    C.rivers.push({id,kind:'deep',a:x,b:x+W,y,wy:y+R(72,88),holes,p:p.id,bank:last.id,rise});
    if(!once.deep){once.deep=1;hint(last,x-60,'深い川です。歩いてはわたれません。岸で → を押してロープにつかまり、F・J を交互に押してわたります。')}
    x+=W}
  trail(1,R(480,620),{flat:1});
  let prev='',nRiv=0,nRhy=0,nBig=0;const firstRiv=G.H*R(.04,.12);
  while(-y<G.H*.88){const z=zoneOf(y);
    const opts=[['trail',G.w.trail],['sw',z!=='ridge'?G.w.sw:0],['wall',z!=='forest'&&prev!=='wall'?G.w.wall:0],['gap',prev!=='gap'?G.w.gap:0],
      ['slab',z!=='forest'&&prev!=='slab'?G.w.slab:0],['ice',(z==='snow'||z==='ridge')&&prev!=='ice'?G.w.ice:0],
      ['river',G.river&&(z==='forest'||z==='rock')&&prev!=='river'&&prev!=='sw'&&nRiv<G.river.max?G.river.w:0],
      ['rhythm',z!=='ridge'&&prev!=='gap'&&prev!=='rhythm'&&nRhy<2?LURE[lv].rhythm.w:0],['crumble',z!=='forest'&&prev!=='gap'&&prev!=='crumble'&&C.crumbles.length<2?LURE[lv].crumble.w:0]];
    let tot=opts.reduce((a,o)=>a+o[1],0),k=r()*tot,ty='trail';for(const o of opts){if((k-=o[1])<=0){ty=o[0];break}}
    // どの山にも川を1つは出す（ふもとから少し登った所）
    if(G.river&&nRiv<(OR?OR.length:1)&&G.river.max>0&&-y>firstRiv&&(z==='forest'||z==='rock'||z==='scree')&&prev!=='sw')ty='river';
    // リズム崩しと崩れる足場も、どの山にも1つは出す
    if(ty!=='river'&&!nRhy&&-y>G.H*.12&&z!=='ridge'&&prev!=='gap')ty='rhythm';
    else if(ty!=='river'&&!C.crumbles.length&&-y>G.H*.38&&z!=='forest'&&prev!=='gap')ty='crumble';
    // 大岩壁（高いレベルだけ）：決めた高さをこえたら、1つ出す
    if(G.big&&!nBig&&-y>G.H*G.big[3]){bigwall();nBig++;trail(1,R(220,320));prev='wall';continue}
    if(ty==='river'){river();nRiv++;trail(1,R(220,320));prev=ty;continue}
    if(ty==='rhythm'){rhythm();nRhy++;trail(1,R(200,300));prev=ty;continue}
    if(ty==='crumble'){crumble();trail(1,R(200,300));prev=ty;continue}
    if(ty==='trail')trail(1,R(260,420));
    else if(ty==='sw'){const n=G.tiers[0]+2*Math.floor(r()*((G.tiers[1]-G.tiers[0])/2+1));
      for(let i=0;i<n;i++){const p=trail(i%2?1:-1,R(210,320),{minRise:90});if(i===0&&!once.sw){once.sw=1;hint(C.plats[C.plats.length-2],x+40,'つづら折りです。曲がり角で向きを変えて、上の道へ進みます。')}}}
    else if(ty==='wall'){wall(false);trail(1,R(180,300))}
    else if(ty==='slab'){wall(true);trail(1,R(180,300))}
    else if(ty==='gap'){gap();trail(1,R(200,320))}
    else if(ty==='ice'){trail(1,R(300,420),{ice:1})}
    prev=ty}
  const last=trail(1,R(320,420),{zone:'ridge'});C.summit=x-70;C.summitPlat=last.id;
  // 大きなできごとの場所
  const pick=(zs,fr)=>{const c=C.plats.filter(p=>!p.det&&!p.river&&zs.includes(p.zk)&&Math.abs(p.pts[p.pts.length-1][0]-p.pts[0][0])>200);if(!c.length)return null;const p=c[Math.floor(r()*c.length)];
    const a=p.pts[0][0],b=p.pts[p.pts.length-1][0];return{p:p.id,x:a+(b-a)*fr}};
  C.bigs={collapse:pick(['rock','scree'],.5),avalanche:pick(['snow'],.5),lightning:pick(['ridge','snow'],.45)};
  for(const k in C.bigs)if(!C.bigs[k])delete C.bigs[k];
  // 道を曲線にする（角を少しずつ削る）。両はし・急な段・分かれ道の点は動かさない
  for(const p of C.plats)if(!p.keep)p.pts=smoothPts(p.pts);
  for(const p of C.plats)if(p.fork){const q=PLf(p.fork.plat),y=surfAt(q,p.fork.x);if(y!=null)p.pts[p.pts.length-1]=[p.fork.x,y]}
  // 近道：つづら折りの右の折り返しから、さらに右へ進み、岩壁（一枚岩）を登って上の道に出る
  makeBranches();
  placeLost();
  return C
  // 落とし物：危ない場所の候補から、山ごとに決まった数を選ぶ。つづら折りの道のはし（曲がり角の外側の、道が切れる所）も候補にする
  function placeLost(){const main=new Set(C.legs.filter(l=>l.p).map(l=>l.p));
    for(const p of C.plats)for(const q of C.plats){if(p===q||!main.has(p.id)||!main.has(q.id)||p.cr||q.cr)continue;const a=p.pts[p.pts.length-1],b=q.pts[q.pts.length-1];
      // つづら折りの右の折り返し（下の道が右へ進み、上の道が左へもどる所）の外側
      if(p.dir>0&&q.dir<0&&!p.wall&&!q.wall&&X1f(p)-X0f(p)>120&&X1f(q)-X0f(q)>120&&Math.hypot(a[0]-b[0],a[1]-b[1])<3&&!(C.brk||[]).some(k=>Math.abs(k.x-a[0])<3))LS.push({p:p.id,x:a[0]+5,at:'edge'})}
    // 凍った斜面（アイゼンなしで止まるとすべる）とガレ場（止まると足もとがくずれる）の上も候補にする
    for(const p of C.plats){if(!main.has(p.id))continue;for(const s of p.ice||[])LS.push({p:p.id,x:(s[0]+s[1])/2,at:'ice'});for(const s of p.scree||[])LS.push({p:p.id,x:(s[0]+s[1])/2,at:'scree'})}
    const pool=LS.slice();for(let i=pool.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
    // 崩れる足場と短い間かくの上を先に使い、足りない分をほかの場所から選ぶ
    const rk={crumble:0,short:0,edge:1,ice:1,scree:2};pool.sort((u,v)=>rk[u.at]-rk[v.at]);
    C.lost=[];for(const s of pool){if(C.lost.length>=LURE[lv].lost)break;if(C.lost.some(o=>Math.abs(o.x-s.x)<120&&o.p===s.p))continue;
      const used=C.lost.map(o=>o.k),left=LOST.filter(o=>!used.includes(o.k)),k=(left.length?left:LOST)[Math.floor(r()*(left.length||LOST.length))];C.lost.push({i:C.lost.length,p:s.p,x:s.x,at:s.at,k:k.k,name:k.name})}}
  function makeBranches(){let made=0;const main=new Set(C.legs.filter(l=>l.p).map(l=>l.p));
    const cand=[];for(const p of C.plats)for(const q of C.plats){if(p===q||!main.has(p.id)||!main.has(q.id))continue;const a=p.pts[p.pts.length-1],b=q.pts[q.pts.length-1];
      if(p.dir>0&&q.dir<0&&!p.wall&&Math.hypot(a[0]-b[0],a[1]-b[1])<3&&a[1]>b[1]-1)cand.push({p,q,k:a})}
    for(let i=cand.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[cand[i],cand[j]]=[cand[j],cand[i]]}
    for(const c of cand){if(made>=(G.branch||0))break;if(tryBranch(c))made++}}
  function tryBranch({p,q,k}){const [kx,ky]=k,s=Math.tan(R(6,11)*Math.PI/180),pmax=G.wallH[1]*1.05,hmin=90;
    const near=(xx,yy,skip)=>C.plats.some(o=>{if(skip.includes(o))return false;const sy=surfAt(o,xx);return sy!=null&&Math.abs(sy-yy)<70});
    for(let Lb=180;Lb<=600;Lb+=40){const x1=kx+Lb,y1=ky-Lb*s;
      // 上を通る道で、岩壁の上に出られるもの（いちばん低いもの）。高すぎるときは、とちゅうに小さな岩だなをはさんで2〜3段に分けて登る
      let T=null,top=0,n=1,ex=0;
      for(const o of C.plats){if(o===p||o===q||o.det||o.br)continue;for(let nn=1;nn<=3;nn++){const exx=x1+40+(nn-1)*90;if(!(X0f(o)<=exx-4&&X1f(o)>=exx+30))continue;const ty=surfAt(o,exx),h=y1-ty;
        if(h>=hmin*nn&&h<=pmax*nn){if(!T||ty>top){T=o;top=ty;n=nn;ex=exx}break}}}
      if(!T)continue;if(C.gaps.some(g=>g.a<ex+70&&g.b>x1-30))continue;
      let bad=false;for(let xx=kx+40;xx<=x1+40&&!bad;xx+=10)if(near(xx,ky-(Math.min(xx,x1)-kx)*s,[p,q]))bad=true;if(bad)continue;
      for(const o of C.plats){if(o===T)continue;for(let xx=x1-10;xx<=ex+30;xx+=10){const sy=surfAt(o,xx);if(sy!=null&&sy>top+20&&sy<y1+15){bad=true;break}}if(bad)break}if(bad)continue;
      if(C.walls.some(o=>o.bx<ex+60&&o.ex>x1-60&&o.top<y1+20&&o.by>top-20))continue;
      const br={r0:{p:p.id,x:kx},r1:{p:T.id,x:ex+8},y0:ky,y1:top},z=zoneOf(y1);
      const pts=[[kx,ky]];for(let xx=kx+12;xx<x1;xx+=12)pts.push([xx,ky-(xx-kx)*s]);pts.push([x1,y1]);pts.push([x1+40,y1]);
      let prev={id:'p'+(pid++),zk:z,zone:ZN[z][0],col:ZN[z][1],pts:smoothPts(pts),dir:1,exposed:true,br};C.plats.push(prev);
      const kinds=[];let by=y1,end=x1+40;
      for(let i=0;i<n;i++){const last=i===n-1,tp=last?top:by-(y1-top)/n,rope=lv>=2&&r()<.4,bx=end-18,wex=end;
        const w={id:'w'+(wid++),rope,bx,by,top:tp,ex:wex,seed:Math.floor(r()*1e6),zone:rope?'一枚岩（ロープ）':'岩壁',snowy:['snow','ridge'].includes(zoneOf(tp)),br};
        if(last)w.land={plat:T.id,x:wex+8};prev.wall=w.id;C.walls.push(w);kinds.push(rope?'一枚岩':'岩壁');
        if(!last){const zz=zoneOf(tp);prev={id:'p'+(pid++),zk:zz,zone:ZN[zz][0],col:ZN[zz][1],pts:[[wex,tp],[wex+45,tp-3],[wex+90,tp-3]],dir:1,exposed:true,br};C.plats.push(prev);by=tp-3;end=wex+90}}
      C.brk=(C.brk||[]).concat([{x:kx,y:ky}]);

      return true}return false}
  function X0f(o){return o.pts[0][0]}function X1f(o){return o.pts[o.pts.length-1][0]}
  function PLf(id){return C.plats.find(q=>q.id===id)}}
function smoothPts(a){if(a.length<3)return a;const steep=(u,v)=>{const an=Math.abs(Math.atan2(v[1]-u[1],v[0]-u[0]))*180/Math.PI;return an>48&&an<132};
  // 急な段で道を区切り、区切りごとに角を削る
  const runs=[];let cur=[a[0]];for(let i=1;i<a.length;i++){if(steep(a[i-1],a[i])){runs.push(cur);runs.push(null);cur=[a[i]]}else cur.push(a[i])}runs.push(cur);
  // 点を通るなめらかな曲線（y を x の関数として、行き過ぎない3次曲線でつなぐ）。8 ごとに点を打つ
  const ch=r=>{const n=r.length;if(n<3)return r;const h=[],d=[];for(let i=0;i<n-1;i++){h.push(r[i+1][0]-r[i][0]);d.push((r[i+1][1]-r[i][1])/(h[i]||1e-6))}
    const m=[d[0]];for(let i=1;i<n-1;i++)m.push(d[i-1]*d[i]<=0?0:(3*(h[i-1]+h[i]))/((2*h[i]+h[i-1])/d[i-1]+(h[i]+2*h[i-1])/d[i]));m.push(d[n-2]);
    const out=[r[0]];for(let i=0;i<n-1;i++){const k=Math.max(1,Math.round(h[i]/8));for(let j=1;j<=k;j++){const s=j/k,s2=s*s,s3=s2*s,x=r[i][0]+h[i]*s;
      const y=(2*s3-3*s2+1)*r[i][1]+(s3-2*s2+s)*h[i]*m[i]+(-2*s3+3*s2)*r[i+1][1]+(s3-s2)*h[i]*m[i+1];out.push(j===k?r[i+1]:[x,y])}}return out};
  // ゆるやかなうねり（両はしでは0にして、つなぎ目の点は動かさない）
  const wav=s=>{if(s.length<3)return s;const x0=s[0][0],x1=s[s.length-1][0],ph=(x0*.013)%6.28,ph2=(x1*.021)%6.28;
    return s.map((q,i)=>{if(i===0||i===s.length-1)return q;const e=Math.min(q[0]-x0,x1-q[0]),tp=Math.min(1,e/50),tq=tp*tp*(3-2*tp);return [q[0],q[1]+tq*(Math.sin(q[0]*.019+ph)*4.5+Math.sin(q[0]*.051+ph2)*1.8)]})};
  const out=[];for(const r of runs){if(!r)continue;const s=wav(ch(r));for(const q of s)if(!out.length||Math.abs(out[out.length-1][0]-q[0])>.01||Math.abs(out[out.length-1][1]-q[1])>.01)out.push(q)}return out}
if(typeof module!=='undefined')module.exports={genCourse,GEN,LURE,LOST,rng,hashStr};

/* ===== トレイルランナー 物理の試しコース =====
   体・岩壁・ロープ・落石は Matter.js（物理エンジン）で動かし、絵はアバターの部品で描く。 */
let Engine,Bodies,Body,Composite,Constraint,Events;function initMatter(){({Engine,Bodies,Body,Composite,Constraint,Events}=Matter)}
// 画面の大きさ（論理の長さ）。高さはいつも 720。横は窓の形に合わせて変わる（src/t4_stage.js の stageFit）
let LW=1280;const LH=720;let Z=1.5;
const TT={walk:2.1,jx:2,dash:1.7,jump:6.2,maxDrive:48,step:1000/60,
  st:{max:100,up:.1,upk:.012,down:.04,dash:5,jump:2.5,move:.9,food:45,eat:2.5,rest:15,restSt:15,still:3,stillT:1,terrace:8,low:25,tired:.6}};
// still＝道で立ち止まっている間、1秒にもどるスタミナ（stillT 秒止まってから。川の中・めまい中はもどらない）
// terrace＝大岩壁の岩だな（テラス）で立ち止まっている間、1秒にもどるスタミナ
// food＝行動食1つでもどるスタミナ　eat＝食べ終わるまでの秒数（歩きながら食べる）　rest・restSt＝食料がないときに座って休む秒数と、もどるスタミナ
// 倒木の当たりの大きさ（横・高さ）
const LOG={w:60,h:20};
/* ---- レベルごとの条件 ---- */
// gust＝突風の強さ（0〜1）。強いほど、ときどき体が風に流されて、思いどおりに歩けなくなる
// stamK＝スタミナの減り方（1が標準）　food＝最初に持っている行動食の数　trip＝スタミナが0のとき、1秒あたりにつまずいて転ぶ割合
// huts＝山小屋の数（山小屋の問題は、ミスの問題とは別に、配られた問題の最後のほうから使う）
// thinSt＝空気がうすい所で酸素を使わないとき、1秒あたりに減るスタミナ　dizzyT・dizzy＝酸素を使わずに何秒いると、めまいが起きはじめるかと、そのあと1秒あたりに起きる割合
const LEVELS=[
 {n:1,name:'晴れ',gust:0,dy:22,extra:1,loose:.08,wind:.25,wet:0,snow:0,hang:.2,reach:0,cold:0,guide:'on',sky:0,posts:1,stamK:1,food:2,trip:.15,thinSt:0,dizzyT:0,dizzy:0,huts:1},
 {n:2,name:'くもり・風',gust:0.25,dy:24,extra:.8,loose:.14,wind:.45,wet:0,snow:0,hang:.25,reach:4,cold:0,guide:'on',sky:.18,posts:1,stamK:1.3,food:2,trip:.2,thinSt:0,dizzyT:0,dizzy:0,huts:1},
 {n:3,name:'雨',gust:0.35,dy:26,extra:.5,loose:.2,wind:.55,wet:.25,snow:0,hang:.3,reach:6,cold:.1,guide:'late',sky:.42,rain:1,stamK:1.5,food:2,trip:.3,thinSt:0,dizzyT:0,dizzy:0,huts:2},
 {n:4,name:'強風',gust:1,dy:28,extra:.2,loose:.26,wind:.95,wet:.1,snow:0,hang:.35,reach:7,cold:.1,guide:'off',sky:.3,rain:.3,stamK:1.65,food:2,trip:.35,thinSt:2.4,dizzyT:8,dizzy:.3,huts:2},
 {n:5,name:'吹雪',gust:0.8,dy:30,extra:0,loose:.3,wind:1,wet:0,snow:.45,hang:.4,reach:8,cold:.18,guide:'off',sky:.55,blizzard:1,stamK:1.8,food:2,trip:.4,thinSt:3,dizzyT:6,dizzy:.35,huts:2}];
/* ---- 登山の道具 ---- */
// kg＝重さ。PACK.cap＝リュックに入る重さ（kg）　PACK.k＝いっぱいに入れたとき、スタミナが何割多く減るか　PACK.foodMax＝食料を持てる数
const GUSTW=1,GUSTV=.55;   // 突風の何秒前に知らせるか
const PACK={cap:7,k:.3,foodMax:4};
const ITEMS=[
 {k:'rope',name:'ロープ',kg:2,slot:'hand',desc:'一枚岩を登るときに使う'},
 {k:'axe',name:'ピッケル',kg:1,slot:'hand',desc:'雪の上ですべっても止まれる'},
 {k:'pole',name:'ストック',kg:0.5,slot:'hand',desc:'坂道でつかれにくく、体がふらつきにくい'},
 {k:'cramp',name:'アイゼン',kg:1,slot:'feet',desc:'凍った斜面を歩ける（土や岩の道では歩きにくい）'},
 {k:'oxy',name:'酸素ボンベ',kg:3,slot:'oxy',desc:'空気がうすい所で使う（使うと減る）'},
 {k:'lamp',name:'ヘッドランプ',kg:0.2,slot:'lamp',desc:'日がくれても足もとが見える'},
 {k:'rain',name:'雨具',kg:0.5,slot:'rain',desc:'雨や雪で体が冷えない'},
 {k:'food',name:'食料',kg:0.5,slot:'food',desc:'歩きながら食べる行動食。スタミナが40もどる'}];
let LV=LEVELS[0],C=null,E1=null,E2=null,CH=null,cam={x:0,y:0},T=0;
const WIND={t:0,v:0},KEY={L:0,R:0,S:0,U:0,D:0};let jumpQ=0,foodQ=0,usedKeys=0,hover=null,shownHint={},toastT=0;
const PL={},WL={};const PH=64,PS=PH/120;
/* ---- アバター（見本Aの部品） ---- */
const RIG={front:null,back:null,pivot:null};let RIGD=null,RC={arm:'#e2b934',leg:'#3b4650',boot:'#5a3b25'};
const RIGK=3;   // 部品の絵の細かさ（100×120 の座標の何倍で焼くか）
function svgImg(gs){return new Promise(ok=>{const im=new Image(),W=100*RIGK,H=120*RIGK;im.onload=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(im,0,0,W,H);ok(c)};im.onerror=()=>ok(null);
  // 足もとの影の輪は、体といっしょに回ると変なので取りのぞく（影は body.js が地面にかく）
  gs=String(gs).replace(/<ellipse[^>]*cy="11\d"[^>]*fill="rgba\(0,0,0[^>]*\/>/,'');
  im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120" width="'+W+'" height="'+H+'">'+gs+'</svg>')})}
const col=(s,re,d)=>{const m=String(s||'').match(re);return m?m[1]:d};
// アバターの部品（ソーシャルトレイルの avatarRig）を読みこむ
async function loadRig(rd){RIGD=rd;RIG.front=RIG.back=null;if(!rd||!rd.front||!rd.back)return;RIG.pivot=rd.pivot;
  RC={arm:col(rd.back.armL,/stroke="(#[0-9a-fA-F]{3,6})"/,'#e2b934'),leg:col(rd.back.legL,/fill="(#[0-9a-fA-F]{3,6})"/,'#3b4650'),boot:col(rd.back.legL,/rect[^>]*fill="(#[0-9a-fA-F]{3,6})"/,'#5a3b25')};
  const o={};for(const v of ['front','back']){o[v]={};for(const k of ['head','body','armL','armR','legL','legR'])o[v][k]=rd[v][k]?await svgImg(rd[v][k]):null}RIG.front=o.front;RIG.back=o.back}
const ready=()=>RIG.back&&RIG.back.body&&RIG.front&&RIG.front.head;

/* ---- 地形の計算 ---- */
const X0=p=>p.pts[0][0],X1=p=>p.pts[p.pts.length-1][0];
function surf(p,x){const a=p.pts;if(x<=a[0][0])return a[0][1];for(let i=1;i<a.length;i++)if(x<=a[i][0]){const f=(x-a[i-1][0])/((a[i][0]-a[i-1][0])||1);return a[i-1][1]+(a[i][1]-a[i-1][1])*f}return a[a.length-1][1]}
const inR=(rs,x)=>(rs||[]).some(s=>x>=s[0]&&x<=s[1]);
function makeHolds(w){const r=rng(w.seed*31+LV.n),H=[];if(w.rope){w.holds=[];return}const dy=LV.dy,n=Math.ceil((w.by-w.top-6)/dy);let id=0;
  for(let i=1;i<=n;i++){const f=i/n,y=Math.max(w.top+6,w.by-i*dy),cx=w.bx+14+(w.ex-w.bx-14)*f;
    const a={id:w.id+'_'+(id++),x:cx-13+(r()-.5)*7,y:y+(r()-.5)*5},b={id:w.id+'_'+(id++),x:cx+13+(r()-.5)*7,y:y+(r()-.5)*5};
    if(i>1&&i<n-1&&r()<LV.loose){const L=r()<.5?a:b;L.loose=true;H.push({id:w.id+'_'+(id++),x:L.x+(L===a?-9:9),y:L.y+9})}
    H.push(a,b);if(i%3===0&&r()<LV.extra)H.push({id:w.id+'_'+(id++),x:cx+(i%2?-30:30)+(r()-.5)*6,y:y-6+(r()-.5)*6})}
  for(const h of H){if(r()<LV.wet)h.wet=true;if(r()<LV.snow)h.snow=true}w.holds=H}
let ROUTE_LEN=1;
// 近道（br）の上では、折り返しの地点と合流する地点の道のりを、高さの割合でつなぐ
function rxAt(r){const L=C.legs.find(l=>l.p===r.p);return L?L.s+Math.max(0,Math.min(L.len,Math.abs(r.x-L.a))):0}
function rxBr(br){const f=Math.max(0,Math.min(1,(br.y0-CH.base.position.y)/(br.y0-br.y1)));const a=rxAt(br.r0),b=rxAt(br.r1);return a+(b-a)*f}
function rxNow(){if(!S)return 0;const w=S.cl?S.cl.w:S.rp?S.rp.w:null;if(w){if(w.br)return rxBr(w.br);const L=C.legs.find(l=>l.w===w.id);return L.s+Math.max(0,Math.min(L.len,w.by-CH.base.position.y))}
  if(S.mode==='mant'&&S.mant&&S.mant.w&&S.mant.w.br)return rxBr(S.mant.w.br);
  const L=C.legs.find(l=>l.p===S.plat);if(!L){const p=PL[S.plat];if(p&&p.br)return rxBr(p.br);if(p&&p.det){const WLg=C.legs.find(l=>l.w===p.det.w);return WLg.s+WLg.len*Math.max(0,Math.min(1,(p.det.y0-CH.base.position.y)/(p.det.y0-p.det.y1)))}return 0}return L.s+Math.max(0,Math.min(L.len,Math.abs(CH.base.position.x-L.a)))}

/* ---- 物理の世界をつくる ---- */
const CAT={ter:1,ch:2,fx:4,cur:8};
function segBody(a,b,th,opt){const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len,vx=-uy,vy=ux;
  return Bodies.rectangle((a[0]+b[0])/2+vx*th/2,(a[1]+b[1])/2+vy*th/2,len+1.5,th,Object.assign({isStatic:true,angle:Math.atan2(dy,dx)},opt))}
function buildWorld(){
  E1=Engine.create({gravity:{x:0,y:1,scale:.001}});E2=Engine.create({gravity:{x:0,y:1,scale:.001}});
  for(const p of C.plats){p.segs=[];for(let i=1;i<p.pts.length;i++){const a=p.pts[i-1],b=p.pts[i],mx=(a[0]+b[0])/2;const ice=inR(p.ice,mx);
      const s1=segBody(a,b,12,{friction:ice?.02:.9,frictionStatic:ice?.05:2,label:'ter',collisionFilter:{category:CAT.ter,mask:CAT.ch}});s1.plat=p;s1.ice=ice;p.segs.push(s1);Composite.add(E1.world,s1);
      const s2=segBody(a,b,12,{friction:.4,collisionFilter:{category:CAT.ter,mask:CAT.fx}});(p.fxSegs=p.fxSegs||[]).push(s2);Composite.add(E2.world,s2)}
    for(const L of p.logs||[]){const y=surf(p,L),an=Math.atan2(surf(p,L+5)-surf(p,L-5),10);const lg=Bodies.rectangle(L,y-LOG.h/2+.5,LOG.w,LOG.h,{isStatic:true,angle:an,chamfer:{radius:9},label:'ter',friction:.8,collisionFilter:{category:CAT.ter,mask:CAT.ch}});lg.plat=p;lg.log=1;Composite.add(E1.world,lg)}}
  // 岩壁・一枚岩の下では、それ以上前へ進めないようにする（ロープを出していないときに、道のはしから落ちないように）
  for(const p of C.plats)if(p.wall){const e=p.pts[p.pts.length-1];Composite.add(E1.world,Bodies.rectangle(e[0]+4,e[1]-25,6,50,{isStatic:true,label:'post',friction:0,collisionFilter:{category:CAT.ter,mask:CAT.ch}}))}
  // つづら折りの曲がり角には、行き過ぎないように岩を置く（posts:1 のレベルだけ。レベル3からは置かない）
  C.posts=[];const brk=C.brk||[];if(LV.posts)for(const p of C.plats)for(const q of C.plats){if(p===q)continue;for(const [ep,eq] of [[p.pts[p.pts.length-1],q.pts[q.pts.length-1]],[p.pts[0],q.pts[0]]]){if(Math.abs(ep[0]-eq[0])<1&&Math.abs(ep[1]-eq[1])<1&&!brk.some(k=>Math.abs(k.x-ep[0])<2&&Math.abs(k.y-ep[1])<2)&&!C.posts.some(o=>Math.abs(o.x-ep[0])<2&&Math.abs(o.y-ep[1])<2)){
    const right=ep===p.pts[p.pts.length-1];const o={x:ep[0]+(right?9:-9),y:ep[1]-10};C.posts.push(o);Composite.add(E1.world,Bodies.rectangle(o.x,o.y,10,28,{isStatic:true,chamfer:{radius:3},label:'post',friction:.2,collisionFilter:{category:CAT.ter,mask:CAT.ch}}))}}}
  Events.on(E1,'collisionStart',e=>{for(const pr of e.pairs)contact(pr,true)});
  Events.on(E1,'collisionActive',e=>{for(const pr of e.pairs)contact(pr,false)});
}
// 道は下からはすり抜け、上からは乗れる（つづら折りの下の道を歩けるように）
function contact(pr,start){const a=pr.bodyA,b=pr.bodyB;const ter=a.label==='ter'?a:b.label==='ter'?b:null;if(!ter||!CH)return;const part=ter===a?b:a;
  const body=part.parent||part,p=ter.plat;
  if(S&&S.ign===p&&!S.dead){pr.isActive=false;return}
  if(S&&p&&p.bridge&&(S.mode==='trav'||S.dead)){pr.isActive=false;return}
  if(start&&!ter.log){const sy=surfLine(ter,part.position.x);const fb=S&&!S.dead?CH.base:body,bot=S&&!S.dead?CH.base.bounds.max.y:part.bounds.max.y;const dy=Math.max(0,fb.position.y-fb.positionPrev.y);if(bot-dy>sy+5){pr.isActive=false;return}}
  if(body===CH.base&&pr.isActive){const n=pr.collision.normal;S.gnd=T;S.gndN=Math.abs(n.y);S.gndPlat=p;S.gndIce=!!ter.ice}}
function surfLine(seg,x){const p=seg.plat;return surf(p,Math.max(X0(p),Math.min(X1(p),x)))}
/* ---- 体（頭と胴は1つ、足の玉、2本の腕） ---- */
function makeChar(x,y){const grp=Body.nextGroup(true);const F={group:grp,category:CAT.ch,mask:CAT.ter};
  const base=Bodies.circle(x,y-5,5,{friction:0,frictionStatic:0,inertia:Infinity,restitution:0,density:.006,collisionFilter:F,label:'base'});
  const tb=Bodies.rectangle(x,y-20,22,20,{chamfer:{radius:6}}),hc=Bodies.circle(x,y-42,11);
  const torso=Body.create({parts:[tb,hc],friction:.4,frictionAir:.02,collisionFilter:{group:grp,category:CAT.ch,mask:0},label:'torso'});
  const o0={x:tb.position.x-torso.position.x,y:tb.position.y-torso.position.y};
  const arm=(sx)=>Bodies.rectangle(x+sx,y-26+8,4,16,{density:.0008,frictionAir:.04,collisionFilter:{group:grp,category:CAT.ch,mask:0}});
  const armL=arm(-10),armR=arm(10);
  const sh=(b,sx)=>Constraint.create({bodyA:torso,pointA:{x:o0.x+sx,y:o0.y-6},bodyB:b,pointB:{x:0,y:-8},length:0,stiffness:.9,damping:.1});
  const hip=sx=>Constraint.create({bodyA:torso,pointA:{x:o0.x+sx,y:o0.y+10},bodyB:base,pointB:{x:0,y:0},length:Math.hypot(sx,5),stiffness:.45,damping:.12});
  const cs=[sh(armL,-10),sh(armR,10),hip(-4),hip(4)];
  Composite.add(E1.world,[base,torso,armL,armR,...cs]);
  return{base,torso,armL,armR,o0,shL:cs[0],shR:cs[1],hips:[cs[2],cs[3]],grab:{LH:null,RH:null},foot:null}}
function setChar(x,y){const c=CH;Body.setPosition(c.base,{x,y:y-5});Body.setPosition(c.torso,{x:x-c.o0.x,y:y-20-c.o0.y});Body.setAngle(c.torso,0);
  Body.setPosition(c.armL,{x:x-10,y:y-18});Body.setPosition(c.armR,{x:x+10,y:y-18});Body.setAngle(c.armL,0);Body.setAngle(c.armR,0);
  for(const b of [c.base,c.torso,c.armL,c.armR]){Body.setVelocity(b,{x:0,y:0});Body.setAngularVelocity(b,0)}}
const tp=(b,lx,ly)=>{const c=Math.cos(b.angle),s=Math.sin(b.angle);return{x:b.position.x+lx*c-ly*s,y:b.position.y+lx*s+ly*c}};
const shoulder=l=>tp(CH.torso,CH.o0.x+(l==='LH'?-10:10),CH.o0.y-6);
const handPt=l=>tp(l==='LH'?CH.armL:CH.armR,0,8);
const feetY=()=>CH.base.position.y+5;

/* ---- 状態 ---- */
// 山小屋と看板：道のりの決まった割合の所の、平らで安全な道に置く。看板は小屋の手前に2つ（seed から決めるので、みんなで登るときも同じ場所）
// HUT_TOP＝山頂の手前、この道のり（ゲームの中の長さ）より上には山小屋を置かない
const HUT_TOP=420;
function placeHuts(seed){C.huts=[];C.boards=[];const n=LV.huts||0;if(!n)return;const lastLeg=C.legs[C.legs.length-1];const fr=n===1?[.5]:n===2?[.36,.7]:Array.from({length:n},(_,i)=>(i+1)/(n+1));
  const busy=(p,x,w)=>p.river||(C.rivers||[]).some(r=>x>r.a-w-60&&x<r.b+w+40)||(p.logs||[]).some(v=>Math.abs(v-x)<w+30)||inR(p.scree,x)||inR(p.ice,x)||C.gaps.some(g=>x>g.a-w-40&&x<g.b+w+40)
    ||Object.values(C.bigs||{}).some(b=>b&&b.p===p.id&&Math.abs(b.x-x)<w+100)||(C.signs||[]).some(s=>s.p===p.id&&Math.abs(s.x-x)<w+20);
  // 道のりの長さ（rx）の所が道（岩壁でない）なら、その道と x を返す
  const at=rx=>{for(const l of C.legs){if(rx>=l.s&&rx<=l.s+l.len){if(!l.p)return null;const k=rx-l.s;if(k<12||l.len-k<12)return null;return{p:l.p,x:l.a+Math.sign(l.b-l.a)*k}}}return null};
  for(const f of fr){const want=f*ROUTE_LEN;let best=null,bd=1e9;
    for(const l of C.legs){if(!l.p||l.len<120||l===lastLeg)continue;const p=PL[l.p],d0=l.b>l.a?1:-1;   // 山頂の道には、山小屋を置かない
      for(let k=50;k<=l.len-50;k+=10){const x=l.a+d0*k,rx=l.s+k;if(rx>ROUTE_LEN-HUT_TOP)continue;if(busy(p,x,50)||Math.abs(surf(p,x-50)-surf(p,x+50))>34)continue;
        // 看板を置けない所は、少し遠くても選ばない（看板2つ＞看板1つ）
        const b1=at(rx-110),b2=at(rx-230)||at(rx-180),nb=(b1&&!busy(PL[b1.p],b1.x,10)?1:0)+(b2&&!busy(PL[b2.p],b2.x,10)?1:0);const d=Math.abs(rx-want)+(2-nb)*400;
        if(d<bd&&!C.huts.some(h=>Math.abs(h.rx-rx)<350)){bd=d;best={p:l.p,x,rx,d:d0,b1:nb&&b1&&!busy(PL[b1.p],b1.x,10)?b1:null,b2:b2&&!busy(PL[b2.p],b2.x,10)?b2:null}}}}
    if(best){const i=C.huts.length;C.huts.push({i,p:best.p,x:best.x,rx:best.rx,d:best.d});
      if(best.b2)C.boards.push({p:best.b2.p,x:best.b2.x,hut:i,k:best.b1?'next':'hut'});if(best.b1)C.boards.push({p:best.b1.p,x:best.b1.x,hut:i,k:'hut'})}}}
function hutTick(dt){const x=CH.base.position.x,b=CH.base;S.board=null;
  for(const bd of C.boards||[])if(S.plat===bd.p&&Math.abs(x-bd.x)<60){S.board=bd;break}
  for(const h of C.huts||[]){if(h.done||S.plat!==h.p)continue;const d=Math.abs(x-h.x);
    if(d<120&&!h.told){h.told=1;toast('山小屋があります。入り口の前で止まると、中に入れます。',2.6)}
    // 入り口の前で止まった（体が0.5秒ほど、ほとんど動かない）
    if(d<26&&T-S.gnd<.12&&!KEY.L&&!KEY.R){if(S.hutX==null||Math.abs(x-S.hutX)>4){S.hutX=x;S.hutWait=0}S.hutWait+=dt;if(S.hutWait>.5){S.hutWait=0;S.hutX=null;h.done=1;if(typeof onHut==='function')onHut(h)}return}}
  S.hutWait=0;S.hutX=null}
function useSt(v){S.stam=Math.max(0,S.stam-v*(LV.stamK||1)*(S.packK||1));
  if(S.stam<TT.st.low&&S.stam>0&&!S.toldLow){S.toldLow=1;toast(S.food>0?'スタミナが少なくなりました。8 キーで食料を食べると、歩きながらスタミナがもどります。立ち止まっても少しずつもどります。':'スタミナが少なくなりました。食料はもうありません。立ち止まると少しずつもどります。',3.4)}
  if(S.stam<=0&&!S.toldEmpty){S.toldEmpty=1;toast('スタミナがなくなりました。足がもつれて転びやすくなり、岩壁やロープも登れません。食料を食べます。',3.4)}}
function startCourse(lv,seed,extra){initMatter();LV=LEVELS[lv-1];seed=seed||('t'+Date.now().toString(36));C=genCourse(lv,seed,extra&&extra.practice?{rivers:['ford','deep']}:null);
  for(const k in PL)delete PL[k];for(const k in WL)delete WL[k];C.plats.forEach(p=>PL[p.id]=p);C.walls.forEach(w=>{WL[w.id]=w;makeHolds(w)});
  let acc=0;for(const l of C.legs){l.len=l.p?Math.abs(l.b-l.a):(WL[l.w].by-WL[l.w].top);l.s=acc;acc+=l.len}ROUTE_LEN=acc;placeHuts(seed);
  buildWorld();riverInit();dirtReset();scrReset();RVK={U:0,D:0};CH=makeChar(40,surf(C.plats[0],40));
  S=Object.assign({x:40,plat:C.plats[0].id,mode:'walk',stam:TT.st.max,food:LV.food==null?2:LV.food,oxy:100,rest:0,t:0,limit:240,mis:0,face:1,safe:{x:40,plat:C.plats[0].id},
     eq:{hand:null,feet:'boots',oxy:false,lamp:false,rain:false},bag:false,gnd:-9,gndN:1,bigDone:{},fx:[],cl:null,rp:null,dead:null,ign:null,tilt:0,thinT:0},extra||{});
  invInit();lureInit();buildScenery();WIND.t=0;T=0;shownHint={};usedKeys=0;cam.x=-200;cam.y=-400;Z=ZOOM.walk;if(typeof sndNewClimb==='function')sndNewClimb()}
/* ---- 風 ---- */
function windNow(){if(!LV.wind)return 0;const t=WIND.t,dirn=Math.sin(t*.045+1)>-.35?-1:1;
  const gust=Math.max(0,Math.sin(t*.55)+Math.sin(t*1.37+1)*.6+Math.sin(t*.23+2)*.5-.35)/1.6;return dirn*Math.min(1.25,LV.wind*(.3+gust*1.1))}
/* ---- ミス（本番では、ここで問題が出る） ---- */
const DIEMSG={gap:'穴の底へ落ちる',crumble:'崩れた足場とともに谷へ落ちる',edge:'縁から手がはなれて落ちる',crevasse:'クレバスに落ちる',blow:'風に飛ばされる',fallover:'転んで斜面を転げ落ちる',loose:'岩壁から落ちる',windhand:'岩壁から落ちる',threepoint:'岩壁から落ちる',tired:'岩壁から落ちる',swing:'ロープから落ちる',
  iceslip:'凍った斜面をすべり落ちる',snowslip:'雪の斜面をすべり落ちる',rainslip:'ぬれた道ですべり落ちる',hypoxia:'息が苦しくなって倒れる',trip:'つまずいて転び、斜面を転げ落ちる',dizzy:'めまいでたおれ、斜面を転げ落ちる',collapse:'落石に当たる',flood:'鉄砲水に流される',avalanche:'雪崩にのまれる',lightning:'雷に打たれる',ford:'川の流れに足をとられて、流される',bridge:'吊り橋の穴から、川へ落ちる',trav:'ロープから手がはなれて、川へ落ちる'};
function miss(type,msg,big){S.mis++;(window.__mlog=window.__mlog||[]).push(type+'@'+Math.round(CH.base.position.x));onMiss(type,msg,big)}
function backToSafe(){const p=PL[S.safe.plat];S.dig=null;if(typeof lureBack==='function')lureBack();releaseAll();S.tv=null;S.brg=null;S.wade=0;S.ign=null;S.mode='walk';S.cl=null;S.rp=null;S.plat=p.id;setChar(S.safe.x,surf(p,S.safe.x));useSt(6)}

/* ---- 歩く・跳ぶ ---- */
function geoGround(){const b=CH.base,x=b.position.x,fy=b.position.y+5;let best=null,bd=1e9;
  for(const p of C.plats){if(p===S.ign||p.gone||x<X0(p)||x>X1(p))continue;const d=surf(p,x)-fy;if(d>-2.5&&d<3.5&&Math.abs(d)<bd){bd=Math.abs(d);best=p}}
  for(const p of C.plats){if(!p.logs||x<X0(p)-20||x>X1(p)+20)continue;for(const L of p.logs){if(Math.abs(x-L)<LOG.w/2){const d=surf(p,L)-LOG.h+.5-fy;if(d>-2.5&&d<3.5){S.gnd=T;S.gndN=1;S.gndAng=0;S.gndPlat=p;return}}}}
  if(best){const a=best.pts;let i=1;while(i<a.length-1&&x>a[i][0])i++;const an=Math.atan2(a[i][1]-a[i-1][1],a[i][0]-a[i-1][0]);S.gnd=T;S.gndN=Math.abs(Math.cos(an));S.gndAng=an;S.gndPlat=best}}
function zoneOfY(y){const f=-y/C.H,sf=GEN[C.lv].snowFrom;if(f<.2)return'forest';if(f<sf)return f>.42?'scree':'rock';if(f<.9)return'snow';return'ridge'}
function walkCtl(dt){const c=CH,b=c.base,dir=(S.pick||S.dig)?0:(KEY.R?1:0)-(KEY.L?1:0);geoGround();const gnd=T-S.gnd<.12;if(dir)S.face=dir;
  if(foodQ){foodQ=0;if(gnd){useItem('food');return}}
  const p=PL[S.plat];const x=b.position.x;
  // 今いる道（足もとの道）と、つづら折りの曲がり角
  if(gnd&&S.gndPlat){S.plat=S.gndPlat.id}
  if(S.ign&&Math.abs(x-S.ignX)>34)S.ign=null;
  if(gnd&&dir&&b.velocity.x*dir>-.3&&!S.ign){for(const q of C.plats){if(q===p)continue;for(const e of [q.pts[0],q.pts[q.pts.length-1]]){if(Math.abs(e[0]-x)<18&&Math.abs(e[1]-feetY())<16){
      const nx=e[0]+dir*20;if(nx<X0(q)||nx>X1(q)||nx<X0(p)||nx>X1(p))continue;if(x>=X0(q)-1&&x<=X1(q)+1&&surf(q,nx)<surf(p,nx)-3){S.ign=p;S.ignX=e[0];S.plat=q.id;Body.setPosition(b,{x:b.position.x,y:Math.min(b.position.y,surf(q,x)-5.5)})}}}}}
  // 岩壁・一枚岩の下まで来た
  if(dir>0&&p.wall&&x>X1(p)-8&&gnd&&(S.stam<=0||S.eat)){if(S.t>(S.toldNoSt||0)){S.toldNoSt=S.t+4;toast(S.eat?'食べ終わってから登ります。':S.food>0?'力が残っていないので、登りはじめられません。8 キーで食料を食べます。':'力が残っていないので、登りはじめられません。食料がないので、8 キーを押して、座って休みます。',3)}Body.setVelocity(b,{x:Math.min(0,b.velocity.x),y:b.velocity.y})}
  else if(dir>0&&p.wall&&x>X1(p)-8&&gnd){const w=WL[p.wall];if(w.rope){if(S.eq.hand==='rope'){startRope(w);return}if(!S.toldRope){S.toldRope=1;toast('手がかりのない一枚岩です。1 キーでロープを出します。',3)}}else{startWall(w);return}}
  S.brace=!!(KEY.D&&!dir&&T-S.gnd<.12&&(S.burst||S.gustW||Math.abs(WIND.v)>.72));
  const dash=KEY.S&&dir&&S.stam>0&&!S.eat&&!S.dizzy;S.dashing=dash;if(dash)useSt(TT.st.dash*dt);
  let sp=TT.walk*(dash?TT.dash:1)*(S.stam<=0?TT.st.tired:1);
  const onIce=inR(p.ice,x);if(S.eq.feet==='cramp'&&!onIce&&!(p.zk==='snow'||p.zk==='ridge'))sp*=.8;
  const thin=b.position.y<C.thinY&&!S.eq.oxy;if(thin)sp*=.72;if(S.eat)sp*=.7;if(S.dizzy)sp*=.5;
  const wv=WIND.v,gs=LV.gust||0;if(dir)sp*=dir*wv>0?1+(.1+.3*gs)*Math.abs(wv):Math.max(.35,1-(.25+.3*gs)*Math.abs(wv));
  if(inR(p.scree,x)&&!dash)sp*=.7;if(S.wade)sp*=S.wadeK||1;
  const slopeOK=S.gndN>Math.cos(TT.maxDrive*Math.PI/180);
  // 雪の斜面で強い風を受けながら進もうとすると、足をすべらせて道をすべり落ちる
  const snowy=C.snow&&(p.zk==='snow'||p.zk==='ridge'||['snow','ridge'].includes(zoneOfY(b.position.y)));
  if(!S.slip&&snowy&&gnd&&dir&&S.t>(S.slipCool||0)){const ws=Math.abs(WIND.v)+(S.burst?.5:0);if(ws>.55){const ch=(ws-.45)*1.1*(S.eq.feet==='cramp'?.35:1)*(dir*WIND.v<0?1.3:1);
      if(Math.random()<ch*dt){S.slip={t:0,dur:S.eq.hand==='axe'?.5:1.1+Math.random()*.7,v:0};
        if(!S.toldSlip){S.toldSlip=1;toast('強い風で、雪の斜面で足をすべらせました。風が弱いときに進むか、アイゼンをつけます。ピッケルがあると早く止まれます。',3.6)}}}}
  if(S.slip){const L=S.slip;L.t+=dt;const an=S.gndAng||0,sd=Math.abs(an)>.04?Math.sign(an):Math.sign(WIND.v||1),end=L.t>L.dur;
    L.v=end?L.v*.85:Math.min(3.4,L.v+dt*7);if(gnd)Body.setVelocity(b,{x:Math.cos(an)*sd*L.v,y:Math.sin(an)*sd*L.v});
    Body.setAngularVelocity(CH.torso,CH.torso.angularVelocity*.9+sd*.012);
    if(Math.random()<dt*14)puff(b.position.x-sd*4,b.position.y-2,1);
    if(end&&L.v<.4){S.slip=null;S.slipCool=S.t+2.5;if(S.eq.hand==='axe'&&typeof sndPlay==='function')sndPlay('axe');if(S.eq.hand==='axe')toast('ピッケルを雪に突きさして、止まりました。',1.8)}}
  else if(gnd&&slopeOK){const an=S.gndAng||0,up=dir*-an>0,f=up?Math.max(.45,1-Math.abs(an)*180/Math.PI/75):1;const tx=Math.cos(an)*dir*sp*f,ty=Math.sin(an)*dir*sp*f;
    if(dir){S.holdP=null;window.__dbg=[tx.toFixed(2),ty.toFixed(2),b.velocity.x.toFixed(2),sp.toFixed(2),f.toFixed(2)];Body.setVelocity(b,{x:b.velocity.x+(tx-b.velocity.x)*.8,y:b.velocity.y+(ty-b.velocity.y)*.8})}else if(S.burst&&!S.brace&&gs>0){const q=S.burst,v=q.s*Math.sin(Math.min(1,q.t/q.dur)*Math.PI)*GUSTV;S.holdP=null;Body.setVelocity(b,{x:Math.cos(an)*v,y:Math.sin(an)*v})}   // 立ったままだと、突風で風下へじりじり流される
    else{Body.setVelocity(b,{x:b.velocity.x*.5,y:b.velocity.y*.5});if(!S.holdP||Math.abs(S.holdP.x-b.position.x)>3)S.holdP={x:b.position.x,y:b.position.y};else if(!inR(p.scree,x)&&!(p.ice&&inR(p.ice,x)&&S.eq.feet!=='cramp'))Body.setPosition(b,{x:S.holdP.x,y:Math.min(b.position.y,S.holdP.y)})}}
  else if(!gnd&&dir)Body.setVelocity(b,{x:b.velocity.x+(dir*sp-b.velocity.x)*.08,y:b.velocity.y});
  // 突風：ときどき強い風が吹きつけ、体が風下へ流される。風に向かって進むと少したえられる
  if(gs>0){if(S.nextBurst==null)S.nextBurst=S.t+4;
    // 突風の前ぶれ（GUSTW 秒前）：画面のはしに知らせが出る。↓ でしゃがむと、ほとんど流されない
    if(!S.burst&&!S.gustW&&S.t>S.nextBurst-GUSTW&&Math.abs(wv)>.4)S.gustW={at:S.t+GUSTW,s:Math.sign(wv)};
    if(!S.burst&&S.gustW&&S.t>S.gustW.at){const wv=S.gustW.s;S.gustW=null;S.burst={t:0,dur:.8+Math.random()*.7,s:Math.sign(wv)*(.8+Math.random()*.7)*gs};
      if(!S.toldBurst){S.toldBurst=1;toast('突風です！　体が風に流されます。↓ でしゃがむと、流されにくくなります。',3.2)}}
    if(S.burst){const B=S.burst;B.t+=dt;const k=Math.sin(Math.min(1,B.t/B.dur)*Math.PI),against=dir&&Math.sign(dir)!==Math.sign(B.s);
      if(!(gnd&&!dir)){      const push=B.s*k*(gnd?(S.brace?.12:against?.45:1):1.5);Body.setVelocity(b,{x:b.velocity.x+push*.4,y:b.velocity.y});Body.setAngularVelocity(CH.torso,CH.torso.angularVelocity+B.s*k*.01)}
      if(B.t>=B.dur){S.burst=null;S.nextBurst=S.t+2+Math.random()*(5/gs)}}}
  // 歩いている間は、上半身の重さを足にかけない（坂で後ろへずり落ちないように）
  if(gnd){for(const q of [c.torso,c.armL,c.armR])Body.applyForce(q,q.position,{x:0,y:-q.mass*.001});Body.setVelocity(c.torso,{x:c.torso.velocity.x+(b.velocity.x-c.torso.velocity.x)*.5,y:c.torso.velocity.y+(b.velocity.y-c.torso.velocity.y)*.5})}else Body.setVelocity(c.torso,{x:c.torso.velocity.x+(b.velocity.x-c.torso.velocity.x)*.25,y:c.torso.velocity.y});
  if(gnd&&!dir&&inR(p.scree,x)){Body.setVelocity(b,{x:-p.dir*.18,y:b.velocity.y});S.slide=1}else S.slide=0;
  // ジャンプの受けつけ：着地の少し前に押しても（.14秒）、道のはしをこえたすぐあとに押しても（.16秒）、とべる
  if(jumpQ){if(S.pick||S.dig)jumpQ=0;else if(gnd||T-S.gnd<.16){jumpQ=0;S.gnd=-9;const jx=dir?dir*TT.jx*(dash?TT.dash:1)*(S.stam<=0?.8:1):b.velocity.x;Body.setVelocity(b,{x:jx,y:-TT.jump});Body.setVelocity(c.torso,{x:jx,y:-TT.jump*.95});useSt(TT.st.jump)}else if((jumpQ+=dt)>1.14)jumpQ=0}
  // スタミナ
  if(gnd&&Math.abs(b.velocity.x)>.2){const up=-b.velocity.y*Math.sign(b.velocity.x||1)>0;const ang=Math.acos(Math.min(1,S.gndN))*180/Math.PI;const pk=S.eq.hand==='pole'?.6:1;
    if(up)useSt((TT.st.up+ang*TT.st.upk)*pk*(dash?1.4:1)*dt);else useSt(TT.st.down*pk*dt)}
  if(thin)useSt((LV.thinSt||1.2)*dt);
  if(S.dizzy)Body.setAngularVelocity(c.torso,c.torso.angularVelocity+Math.sin(S.t*2.6)*.0045);
  // つかれて足がもつれる：スタミナが0のまま歩くと、ときどきつまずいて転ぶ
  if(S.stam<=0&&gnd&&dir&&Math.abs(b.velocity.x)>.4&&!S.slip&&!S.burst&&S.t>(S.tripCool||0)&&Math.random()<(LV.trip||0)*dt){startTrip();return}
  // 安全な場所の記録
  if(gnd&&slopeOK&&!S.slip&&!p.river&&!p.cr&&x-X0(p)>40&&X1(p)-x>40&&!onIce)S.safe={x,plat:p.id};
  // 足をすべらせる（雪・雨・氷）
  if(gnd&&dash&&(p.zk==='snow'||p.zk==='ridge')&&C.snow&&Math.acos(Math.min(1,S.gndN))>.35){S.wetT=(S.wetT||0)+dt;if(S.wetT>.7){S.wetT=0;Body.setVelocity(b,{x:-dir*3,y:0});
    if(S.eq.hand==='axe'&&typeof sndPlay==='function')sndPlay('axe');if(S.eq.hand==='axe')toast('雪で足をすべらせましたが、ピッケルを突きさして止まりました。',2.4);else miss('snowslip','急な雪の斜面でダッシュして、足をすべらせました。ピッケルがあれば止まれます。')}}
  if(gnd&&dash&&LV.rain&&Math.acos(Math.min(1,S.gndN))>.4){S.wetT=(S.wetT||0)+dt;if(S.wetT>.7){S.wetT=0;Body.setVelocity(b,{x:-dir*3,y:0});miss('rainslip','ぬれた急な道でダッシュして、足をすべらせました。')}}
  if(onIce&&S.eq.feet!=='cramp'&&gnd&&Math.abs(b.velocity.x)>1.2&&b.velocity.x*p.dir<0&&!S.iceT){S.iceT=1;miss('iceslip','凍った斜面ですべりました。アイゼンをつけてから進みます。');setTimeout(()=>S&&(S.iceT=0),2500)}
  // 穴（すき間・クレバス）に落ちかけたら、向こう側の地面の縁を手でつかむ
  if(b.velocity.y>0&&T-S.gnd>.06){const gp=C.gaps.find(q=>x>q.a+1&&x<q.b-1&&q.kind!=='crumble');
    if(gp){const vx=b.velocity.x,dir=Math.abs(vx)>.3?Math.sign(vx):(S.face||1),rx=dir>0?gp.b:gp.a,fp=C.plats.find(q=>Math.abs((dir>0?X0(q):X1(q))-rx)<4);
      if(fp){const ry=surf(fp,rx);if(feetY()>ry+14){grabLedge(rx,ry,dir,fp,gp.kind==='crev'?'crevasse':'gap');return}}}}
  // 道のはし（つづら折りの曲がり角など）から足をふみはずしたら、その道の縁を手でつかむ
  if(T-S.gnd>.06&&b.velocity.y>0&&!C.gaps.some(q=>x>q.a-30&&x<q.b+30)){const ep=x>X1(p)?p.pts[p.pts.length-1]:x<X0(p)?p.pts[0]:null;
    if(ep&&Math.abs(x-ep[0])>3&&feetY()>ep[1]+14&&!C.plats.some(q=>q!==p&&x>=X0(q)-2&&x<=X1(q)+2&&Math.abs(surf(q,x)-(b.position.y+12))<14)){grabLedge(ep[0],ep[1],x>ep[0]?-1:1,p,'edge');return}}
  // すき間・クレバスに落ちた
  const sp2=PL[S.safe.plat];if(b.position.y>surf(sp2,S.safe.x)+230){const gp=C.gaps.find(q=>x>q.a-60&&x<q.b+60);
    if(gp&&gp.kind==='crev'&&S.eq.hand==='axe'){backToSafe();if(typeof sndPlay==='function')sndPlay('axe');toast('クレバスに落ちかけましたが、ピッケルで体を支えて、はい上がりました。',3);return}
    if(gp&&gp.kind==='crumble'){backToSafe();miss('crumble',(gp.snow?'雪の橋':'もろい岩棚')+'の上で足が止まり、足場ごと落ちました。乗ったら止まらずに、ひと続きにわたります。');return}
    backToSafe();miss(gp&&gp.kind==='crev'?'crevasse':'gap',gp&&gp.kind==='crev'?'クレバスに落ちかけました。ダッシュ（Shift）しながらジャンプします。':'足をふみはずしました。すき間の手前でジャンプします。');return}
}
// 腕：歩くと前後にふる。走ると大きく、跳ぶと広げる（体からぶら下がった物理の腕に、角度の目標をあたえる）
function armCtl(){const c=CH,b=c.base,t=c.torso,gnd=T-S.gnd<.12,mv=Math.min(1,Math.abs(b.velocity.x)/1.1);
  S.ph=(S.ph||0)+Math.abs(b.velocity.x)*.17;const amp=(S.dashing?.95:.6)*mv,k=Math.sin(S.ph)*amp;
  let tl,tr;if(S.mode==='rest'){tl=t.angle+.5;tr=t.angle-.5}else if(!gnd){tl=t.angle+1.3;tr=t.angle-1.3}else{tl=t.angle+k+.08;tr=t.angle-k-.08}
  for(const [arm,tg] of [[c.armL,tl],[c.armR,tr]]){let d=tg-arm.angle;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;Body.setAngularVelocity(arm,arm.angularVelocity*.45+d*.32)}}
// 体を立てる力（ぐらぐらするが、起き上がろうとする）
function uprightCtl(dt,k){const t=CH.torso;let a=t.angle;while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;Body.setAngle(t,a);
  const dir=(KEY.R?1:0)-(KEY.L?1:0);const tgt=S.mode==='walk'?dir*.12+(S.dashing?dir*.1:0)-WIND.v*.18:0;
  Body.setAngularVelocity(t,t.angularVelocity*.86+(tgt-a)*k);
  // 転んだ
  if(S.mode==='walk'){if(Math.abs(a)>1.15)S.tilt+=dt;else S.tilt=0;if(S.tilt>.45){S.tilt=0;setChar(CH.base.position.x,CH.base.position.y+5);
    miss(Math.abs(WIND.v)>.7?'blow':'fallover',Math.abs(WIND.v)>.7?'強い風にあおられて、たおれました。風が強いときは止まってたえます。':'バランスをくずして、たおれました。')}}}
function windForce(){const f=WIND.v*.00011;for(const b of [CH.torso,CH.armL,CH.armR])Body.applyForce(b,b.position,{x:f*b.mass*(S.mode==='walk'?(PL[S.plat].exposed?.6:.25):S.mode==='trav'?.15:1),y:0});
  if(S.rp)for(const s of S.rp.segs)Body.applyForce(s,s.position,{x:f*s.mass*1.5,y:0})}

/* ---- 岩壁（手がかりを、手でつかむ） ---- */
const LIMBS=['LH','RH'],KEYL={LH:'F',RH:'J'},NAME={LH:'左手',RH:'右手'},SPAN={y:40,x:46};
// 岩壁・ロープのテンポ：early＝手の動きがここまで進む前に反対の手を押すと、手をはなしてしまう（三点支持のミス）。それより後に押すと、終わってすぐ次の手を出す（先に押しておける）
// win＝手の動きが終わってから、この秒数のうちに反対の手を押すと「リズム」が続く　k・max＝リズム1つで手の動きが何割速くなるかと、その上限
const CLIMB={early:.2,win:.45,k:.09,max:5,sway:1.25};   // sway＝ロープがこれより速くゆれているときにたぐると、手がはずれる
// F・J（左手・右手）を押した
function handPress(l){if(!S)return;
  if(S.mode==='walk'){if(l==='LH'&&typeof lurePick==='function')lurePick();return}
  if(S.mode==='trav'){travPress(l);return}
  if(S.mode==='climb'){const cl=S.cl;usedKeys=1;if(cl.mv){if(cl.mv.t>=CLIMB.early||cl.next){if(!cl.next)cl.next=l;return}cmd(l,null);return}climbGo(l)}
  else if(S.mode==='rope'){const r=S.rp;if(r.mv){if(!r.next)r.next=l;return}ropeGo(l)}}
function tempo(o,l){const alt=o.lastL&&o.lastL!==l,gap=S.t-(o.endT==null?-9:o.endT);o.combo=alt&&gap<CLIMB.win?Math.min(CLIMB.max,(o.combo||0)+1):0;o.lastL=l;if(o.combo>=2)S.rhythm={n:o.combo,t:S.t}}
function climbGo(l){const cl=S.cl;tempo(cl,l);cmd(l,keyTarget(l))}
function ropeGo(l){const r=S.rp;if(l!==r.last)tempo(r,l);else r.combo=0;ropePull(l)}
function okPair(a,b){if(!a||!b)return true;const dy=Math.abs(a.y-b.y),dx=b.x-a.x;return dy<=SPAN.y&&dx>=-14&&dx<=SPAN.x}
function occupied(h){return S.cl&&LIMBS.some(l=>S.cl.H[l]===h)}
function canMove(l,h){const cl=S.cl;if(!cl||h.gone||occupied(h)||(h.snow&&!h.seen))return false;const o=cl.H[l==='LH'?'RH':'LH'];
  return l==='LH'?okPair(h,o):okPair(o,h)}
function grabC(l,pt,len){const arm=l==='LH'?CH.armL:CH.armR;const c=Constraint.create({pointA:{x:pt.x,y:pt.y},bodyB:arm,pointB:{x:0,y:8},length:len||0,stiffness:.5,damping:.1});Composite.add(E1.world,c);return c}
function releaseAll(){for(const l of LIMBS){if(CH.grab[l]){Composite.remove(E1.world,CH.grab[l]);CH.grab[l]=null}}if(CH.foot){Composite.remove(E1.world,CH.foot);CH.foot=null}
  if(S&&S.rp){for(const l of LIMBS)S.rp.on[l]=null}}
function setFoot(x,y){if(CH.foot)Composite.remove(E1.world,CH.foot);CH.foot=Constraint.create({pointA:{x,y},bodyB:CH.base,pointB:{x:0,y:0},length:0,stiffness:.06,damping:.2});Composite.add(E1.world,CH.foot)}
function startWall(w){let best=null,bs=1e9;const low=w.holds.slice().sort((a,b)=>b.y-a.y).slice(0,10);
  for(const a of low)for(const b of low){if(a===b||a.x>=b.x||a.loose||b.loose||!okPair(a,b))continue;const sc=Math.abs((a.y+b.y)/2-(w.by-44))+Math.abs(a.y-b.y)*.3;if(sc<bs){bs=sc;best=[a,b]}}
  if(!best){toast('手がかりに届きません。');return}
  S.mode='climb';S.cl={w,H:{LH:best[0],RH:best[1]},mv:null,idle:0,slipT:0};CH.grab.LH=grabC('LH',best[0],8);CH.grab.RH=grabC('RH',best[1],8);setFoot((best[0].x+best[1].x)/2,w.by-4);
  if(!S.toldClimb){S.toldClimb=1;toast('岩壁です。左手（F）と右手（J）を交互に押して登ります。輪が光ったときに押すと、早く登れます。<br>光っている手がかりをクリックしても、手がのびます。',4.6)}}
function pickLimb(h){let best=null,bs=-1e9;const c=CH.torso.position;
  for(const l of LIMBS){if(!canMove(l,h))continue;const gain=S.cl.H[l].y-h.y;const side=(h.x<c.x)===(l==='LH');const sc=(gain>2?100:0)+gain*.5+(side?6:0);if(sc>bs){bs=sc;best=l}}return best}
// F・J で手をのばす先：上へ登れる手がかり、横切る岩壁では出口の向きへ進める手がかりを選ぶ。浮き石は、ほかに手がかりがあれば選ばない
function keyTarget(l){const cl=S.cl,w=cl.w,dx=Math.sign((w.ex||0)-(w.bx||0)),o=cl.H[l==='LH'?'RH':'LH'];let best=null,bs=-1e9;
  for(const h of w.holds){if(h.gone||occupied(h)||!canMove(l,h))continue;const up=cl.H[l].y-h.y,side=dx*(h.x-cl.H[l].x),H2={...cl.H,[l]:h},spread=H2.RH.x-H2.LH.x;
    const sc=up+(dx?side*.7:0)-(h.loose?60:0)-(spread<4?20-spread:0)-Math.max(0,o.y-h.y-30)*.5;if((up>2||(dx&&side>4))&&sc>bs){bs=sc;best=h}}
  return best}
function bestMove(){const cl=S&&S.cl;if(!cl||cl.mv)return null;let b=null,f=null;
  for(const l of LIMBS)for(const h of cl.w.holds){if(h.loose||!canMove(l,h))continue;const gain=cl.H[l].y-h.y,H2={...cl.H,[l]:h},spread=H2.RH.x-H2.LH.x;
    const sc=gain+(cl.H[l].y-Math.max(cl.H.LH.y,cl.H.RH.y)+40)*.4-(spread<4?20-spread:0);if(gain>0&&(!b||sc>b.sc))b={l,h,sc};const fs=gain*.3+spread;if(!f||fs>f.sc)f={l,h,sc:fs}}return b||f}
function cmd(l,h){const cl=S.cl;if(!cl||S.mode!=='climb')return;
  if(cl.mv){const m=cl.mv;cl.mv=null;if(CH.grab[m.l]){Composite.remove(E1.world,CH.grab[m.l]);CH.grab[m.l]=null}CH.grab[m.l]=grabC(m.l,cl.H[m.l],4);useSt(6);
    miss('threepoint','手が止まる前に、もう片方の手をはなしてしまいました。<br>両足と片手で体を支え、手は片方ずつ動かします（三点支持）。');return}
  if(!h){toast(NAME[l]+'（'+KEYL[l]+'）の届く手がかりがありません。もう片方の手を先に上げます。',2);return}
  if(!canMove(l,h)){toast('そこには届きません。もう片方の手を先に上げます。',2);return}
  const wv=Math.abs(WIND.v);const hp=handPt(l);if(CH.grab[l]){Composite.remove(E1.world,CH.grab[l]);CH.grab[l]=null}
  cl.idle=0;cl.mv={l,to:h,t:0,dur:(S.stam<=0?.55:.3)*(LV.rain?1.25:1)*(1-CLIMB.k*(cl.combo||0)),d0:Math.hypot(h.x-hp.x,h.y-hp.y),miss:wv>.72&&Math.random()<(wv-.65)*1.6};useSt(TT.st.move);if(typeof sndPlay==='function')sndPlay('climb')}
function climbCtl(dt){const cl=S.cl,w=cl.w;useSt(LV.hang*dt);if(cl.mv)useSt(LV.reach*dt);cl.idle+=dt;
  for(const h of w.holds)if(h.snow&&!h.seen&&Math.hypot(h.x-CH.torso.position.x,h.y-CH.torso.position.y)<72)h.seen=true;
  if(S.stam<=0){cl.slipT+=dt;if(cl.slipT>1&&Math.random()<.12*dt){cl.slipT=0;miss('tired','力がつきて、手がすべりました。');dropWall();return}}
  if(cl.mv){const m=cl.mv;m.t+=dt/m.dur;
    if(m.t>=.35&&!m.reach){m.reach=1;
      if(m.miss){cl.mv=null;CH.grab[m.l]=grabC(m.l,cl.H[m.l],6);useSt(3);miss('windhand','風にあおられて、手が手がかりからはずれました。<br>風が弱まるのを待ってから、手をのばします。');return}
      if(m.to.wet&&Math.random()<.35){cl.mv=null;CH.grab[m.l]=grabC(m.l,cl.H[m.l],6);useSt(2);toast('ぬれた岩で、手がすべりました。',1.6);return}
      // 手がかりをつかみ、体を引き上げる
      CH.grab[m.l]=grabC(m.l,m.to,m.d0*.6)}
    if(m.reach&&CH.grab[m.l])CH.grab[m.l].length=Math.max(0,CH.grab[m.l].length-dt*90);
    if(m.t>=1){cl.mv=null;cl.endT=S.t;
      if(m.to.loose){m.to.gone=true;crumble(m.to);Composite.remove(E1.world,CH.grab[m.l]);CH.grab[m.l]=null;useSt(4);
        miss('loose','つかんだ石がくずれました（浮き石）。<br>ひびの入った石は、つかまないようにします。');
        setTimeout(()=>{if(S&&S.cl===cl&&!CH.grab[m.l])CH.grab[m.l]=grabC(m.l,cl.H[m.l],10)},700)}
      else cl.H[m.l]=m.to;
      setFoot((cl.H.LH.x+cl.H.RH.x)/2,(cl.H.LH.y+cl.H.RH.y)/2+64);
      if(cl.H.LH.y<=w.top+30&&cl.H.RH.y<=w.top+30){mantle(w);return}
      if(cl.next){const n=cl.next;cl.next=null;climbGo(n)}}}}
function dropWall(){releaseAll();const w=S.cl?S.cl.w:S.rp.w;S.cl=null;if(S.rp){Composite.remove(E1.world,S.rp.comp);S.rp=null}S.mode='walk';const p=C.plats.find(q=>q.wall===w.id);S.plat=p.id;setChar(X1(p)-30,surf(p,X1(p)-30))}
function mantle(w){releaseAll();S.mode='mant';S.mant={t:0,w,from:{x:CH.base.position.x,y:feetY()}}}
/* ---- 縁につかまる（穴に落ちかけたとき・道のはしから足をふみはずしたとき）
   side＝ぶら下がった体から見て、地面がある向き（右なら1）。問題に正しく答えると、はい上がって道にもどる ---- */
const LEDGE_MSG={gap:'穴に落ちかけて、向こう側の縁に手をかけました。すき間の手前でジャンプします。',crevasse:'クレバスに落ちかけて、向こう側の縁に手をかけました。ダッシュ（Shift）しながらジャンプします。',edge:'道のはしから足をふみはずし、縁に手をかけました。つづら折りの曲がり角では止まって、向きを変えます。',bridge:'吊り橋の板がぬけた穴をふんで、板のはしにぶら下がりました。穴のある列は、↑・↓で列を移ってよけます。'};
function grabLedge(rx,ry,side,plat,type){releaseAll();S.ign=null;S.mode='ledge';S.face=side;S.bag=false;
  S.ledge={rx,ry,side,plat:plat.id,type,t:0,ph:'lunge',fx:CH.base.position.x,fy:feetY(),hx:rx-side*7,hy:ry+40};
  for(const b of [CH.base,CH.torso,CH.armL,CH.armR])Body.setVelocity(b,{x:0,y:0});puff(rx,ry,3)}
function ledgeCtl(dt){const L=S.ledge;L.t+=dt;
  if(L.ph==='lunge'){const f=Math.min(1,L.t/.2),e=1-(1-f)*(1-f);setChar(L.fx+(L.hx-L.fx)*e,L.fy+(L.hy-L.fy)*e);
    if(f>=1){CH.grab.LH=grabC('LH',{x:L.rx+L.side*1,y:L.ry+1});CH.grab.RH=grabC('RH',{x:L.rx+L.side*6,y:L.ry+1});setFoot(L.rx-L.side*4,L.ry+40);L.ph='grab';L.t=0;S.shake=.2;puff(L.rx+L.side*3,L.ry,4)}return}
  if(L.ph==='grab'){if(L.t>.3){L.ph='hang';L.t=0;
      if(L.type==='crevasse'&&S.eq.hand==='axe')toast('クレバスに落ちかけましたが、ピッケルを縁に打ちこんで、はい上がりました。',3);
      else miss(L.type,LEDGE_MSG[L.type])}return}
  if(L.ph==='hang'&&L.t>.8){releaseAll();const p=PL[L.plat],tx=L.rx+L.side*10;S.mode='mant';S.mant={t:0,from:{x:CH.base.position.x,y:feetY()},to:{x:tx,y:surf(p,tx),plat:p.id,face:L.side}};S.ledge=null}}
function mantCtl(dt){const m=S.mant,w=m.w,to=m.to;m.t+=dt/.7;const f=Math.min(1,m.t);const x=m.from.x+((to?to.x:w.ex+8)-m.from.x)*f,y=m.from.y+((to?to.y:w.top)-m.from.y)*Math.sin(f*Math.PI/2)-Math.sin(f*Math.PI)*8;
  setChar(x,y);if(m.t>=1&&to){S.mode='walk';S.mant=null;S.plat=to.plat;S.face=to.face;setChar(to.x,to.y);S.safe={x:to.x,plat:to.plat};S.gnd=T;return}
  if(m.t>=1&&w.land){const p=PL[w.land.plat],lx=w.land.x;S.mode='walk';S.cl=null;if(S.rp){Composite.remove(E1.world,S.rp.comp);S.rp=null}S.plat=p.id;setChar(lx,surf(p,lx));S.face=1;S.safe={x:lx,plat:p.id};S.mant=null;return}
  if(m.t>=1){const p=C.plats.find(q=>Math.abs(X0(q)-w.ex)<25&&Math.abs(surf(q,X0(q))-w.top)<8);S.mode='walk';S.cl=null;if(S.rp){Composite.remove(E1.world,S.rp.comp);S.rp=null}S.plat=p.id;setChar(X0(p)+8,surf(p,X0(p)+8));S.face=1}}
function crumble(h){const b=Bodies.polygon(h.x,h.y,5,5,{density:.002,friction:.4,collisionFilter:{category:CAT.fx,mask:CAT.ter}});b.kind='rock';b.r=5;Composite.add(E2.world,b);S.fx.push(b)}

/* ---- ロープ（くさりのようにつながったロープを、手でたぐる） ---- */
function startRope(w){const ax=w.bx+14,ay=w.top-2,n=Math.ceil((w.by-w.top)/9);const segs=[];const comp=Composite.create();
  for(let i=0;i<n;i++){const s=Bodies.circle(ax,ay+9*(i+.5),2.5,{density:.002,frictionAir:.03,collisionFilter:{category:CAT.fx,mask:0}});segs.push(s)}
  Composite.add(comp,segs);Composite.add(comp,Constraint.create({pointA:{x:ax,y:ay},bodyB:segs[0],length:4.5,stiffness:.95}));
  for(let i=1;i<n;i++)Composite.add(comp,Constraint.create({bodyA:segs[i-1],bodyB:segs[i],length:9,stiffness:.95,damping:.05}));
  Composite.add(E1.world,comp);S.mode='rope';const iL=n-6,iR=n-7;S.rp={w,segs,comp,on:{LH:iL,RH:iR},last:null,mv:null};
  CH.grab.LH=Constraint.create({bodyA:segs[iL],bodyB:CH.armL,pointB:{x:0,y:8},length:2,stiffness:.6});CH.grab.RH=Constraint.create({bodyA:segs[iR],bodyB:CH.armR,pointB:{x:0,y:8},length:2,stiffness:.6});
  Composite.add(E1.world,[CH.grab.LH,CH.grab.RH]);
  if(!S.toldRope2){S.toldRope2=1;toast('ロープを岩に固定しました。左手（F）と右手（J）を交互に押して、ロープをたぐって登ります。<br>クリック（タップ）でも登れます。ロープが大きくゆれている間は待ちます。',4.2)}}
function ropePull(l){const r=S.rp;if(!r||r.mv)return;
  if(l===r.last){r.last=null;for(const k of LIMBS){r.on[k]=Math.min(r.segs.length-2,r.on[k]+2);regrab(k)}useSt(2);toast('同じ手を続けて動かすと、すべり落ちます。左右の手を交互に動かします。',1.8);return}
  const sv=Math.abs(r.segs[r.on.LH].velocity.x);if(sv>CLIMB.sway+.15*(r.combo||0)){for(const k of LIMBS){r.on[k]=Math.min(r.segs.length-2,r.on[k]+3);regrab(k)}r.last=null;
    miss('swing','ロープが大きくゆれている間に手をはなしました。ゆれがおさまってから、たぐります。');return}
  r.last=l;const o=l==='LH'?'RH':'LH';r.on[l]=Math.max(0,Math.min(r.on[o]-1,r.on[l])-2-((r.combo||0)>=3?1:0));r.mv={l,t:0};regrab(l,5);useSt(TT.st.move);if(typeof sndPlay==='function')sndPlay('rope');
  if(Math.max(r.on.LH,r.on.RH)<=1)mantle(r.w)}
function regrab(l,len){const r=S.rp;if(CH.grab[l])Composite.remove(E1.world,CH.grab[l]);CH.grab[l]=Constraint.create({bodyA:r.segs[r.on[l]],bodyB:l==='LH'?CH.armL:CH.armR,pointB:{x:0,y:8},length:len||2,stiffness:.6});Composite.add(E1.world,CH.grab[l])}
function ropeCtl(dt){const r=S.rp;useSt(LV.hang*dt);if(r.mv){r.mv.t+=dt/(.25*(1-CLIMB.k*(r.combo||0)));if(CH.grab[r.mv.l])CH.grab[r.mv.l].length=Math.max(2,CH.grab[r.mv.l].length-dt*20);if(r.mv.t>=1){r.mv=null;r.endT=S.t;if(r.next){const n=r.next;r.next=null;ropeGo(n)}}}
  if(S.stam<=0&&Math.random()<.1*dt){miss('tired','力がつきて、ロープから手がすべりました。');dropWall()}}

/* ---- 道具 ---- */
function useItem(k){const it=ITEMS.find(i=>i.k===k);if(!it)return;const e=S.eq;
  if(S.carry&&k!=='food'&&!S.carry[k]){toast(it.name+'は、持ってきていません。',1.8);S.bag=false;return}
  if(S.mode!=='walk'||T-S.gnd>.2){toast('道具は、道に立っているときに出し入れします。',1.8);return}
  if(k==='food'){S.bag=false;if(S.eat)return;
    if(S.food<=0){if(S.stam>=TT.st.max/2){toast('食料はもうありません。');return}if(S.wade||(S.brg&&S.plat===S.brg.r.p)){toast('川の中や吊り橋の上では、座って休めません。向こう岸まで進みます。',2.4);return}S.mode='rest';S.rest=TT.st.rest;toast(`食料がないので、座って${TT.st.rest}秒休みます。スタミナが少しもどります。`,2.6);return}
    S.food--;S.eat={t:0};toast('歩きながら行動食を食べます。',1.8);return}
  // 道具：体の装備の場所と、リュックのます目を行き来する（engine/inv.js）
  invToggle(k);S.bag=false}
function updIce(){for(const p of C.plats)for(const s of p.segs)if(s.ice){s.friction=S.eq.feet==='cramp'?.9:.02;s.frictionStatic=S.eq.feet==='cramp'?2:.05}}

/* ---- 大きなできごと ---- */
function bigTick(){const x=CH.base.position.x;for(const ty in C.bigs){const B=C.bigs[ty];if(S.bigDone[ty]||S.plat!==B.p||Math.abs(x-B.x)>12)continue;S.bigDone[ty]=1;
  const E={collapse:'岩場がくずれます！大きな岩がなだれ落ちてきます！',flood:'沢の水が、いきなり増えてきました！',avalanche:'雪崩です！雪が流れ落ちてきます！',lightning:'雷が近づいています！'}[ty];
  if(typeof sndPlay==='function'){if(ty==='collapse')sndPlay('rockfall');else if(ty==='avalanche')sndPlay('avalanche')}
  // 落石・雪崩は、画面の上の外から落ちてくる。上の道はすりぬけて、今いる道でだけ跳ねたりすべったりし、道のはしから下へ落ちていく
  if(ty==='collapse'||ty==='avalanche'){const p=PL[S.plat],dn=-(p.dir||1),top=cam.y-40,ahead=(S.face||p.dir||1);for(const q of C.plats)for(const s of q.fxSegs||[])s.collisionFilter.category=q===p?CAT.ter|CAT.cur:CAT.ter;
    if(ty==='collapse')for(let i=0;i<10;i++){const r=i<3?9+Math.random()*5:4+Math.random()*3;const b=Bodies.polygon(x+ahead*(40+Math.random()*220),top-Math.random()*420,6,r,{density:.003,friction:.3,restitution:.35,collisionFilter:{category:CAT.fx,mask:CAT.cur|CAT.fx}});
      Body.setVelocity(b,{x:dn*(.5+Math.random()*1.5),y:2+Math.random()*2});Body.setAngularVelocity(b,(Math.random()-.5)*.3);b.kind='rock';b.r=r;b.fall=1;Composite.add(E2.world,b);S.fx.push(b)}
    if(ty==='avalanche')for(let i=0;i<55;i++){const r=4+Math.random()*7;const b=Bodies.circle(x+ahead*(-60+Math.random()*360),top-Math.random()*520,r,{density:.001,friction:.05,frictionAir:.012,collisionFilter:{category:CAT.fx,mask:CAT.cur|CAT.fx}});
      Body.setVelocity(b,{x:dn*(1.5+Math.random()*2.5),y:2+Math.random()*2});b.kind='snow';b.r=r;b.fall=1;Composite.add(E2.world,b);S.fx.push(b)}}
  if(ty==='flood')S.flood={x,y:CH.base.position.y,t:0};if(ty==='lightning')S.flash=1;
  miss(ty,'<b>'+E+'</b>',true)}}

/* ---- 滑落（ラグドール） ---- */
function die(type){if(S.dead)return;if(typeof sndPlay==='function'&&type!=='dusk'&&type!=='lightning')sndPlay(['iceslip','snowslip','rainslip','fallover','hypoxia','trip','dizzy','blow','avalanche','slide','slip'].includes(type)?'slide':'scream');if(type==='collapse')return dieRock();const c=CH;
  const down=-(PL[S.plat]?PL[S.plat].dir||1:1);   // 来た道の方（下り）へ転げ落ちる
  const LG=S.mode==='ledge'?S.ledge:null;S.ledge=null;S.dead={type,t:0,bt:.55,down,blood:BLOOD()};if(LG){S.dead.camMax=LG.ry;S.dead.hole=1}const wasWall=!!(S.cl||S.rp);S.tv=null;releaseAll();if(S.rp){Composite.remove(E1.world,S.rp.comp);S.rp=null}S.cl=null;S.bag=false;
  // もう道には乗らない。体の力が抜けて、山の斜面を転げ落ちていく
  for(const b of [c.base,c.torso,c.armL,c.armR])b.collisionFilter={group:b.collisionFilter.group,category:CAT.ch,mask:0};
  for(const h of CH.hips)h.stiffness=.1;
  const ty=type,wd=WIND.v>=0?1:-1;let k=[down*3,-5],spin=.35;
  if(ty==='blow'||ty==='windhand'){k=[wd*10,-8];spin=.7}
  else if(ty==='avalanche'){k=[down*9,-3];spin=.6}
  else if(ty==='lightning'){k=[down*1.5,-2];S.flash=1;S.dead.stiff=.5}
  else if(ty==='ford'){k=[1,-1.5];spin=.2;S.dead.hole=1}
  else if(LG){k=[-LG.side*.5,.6];spin=-LG.side*.12;S.dead.down=-LG.side*.3}
  else if(wasWall){k=[down*1.5,-1.5];spin=.25}
  else if(['iceslip','snowslip','rainslip','fallover','hypoxia','trip','dizzy'].includes(ty)){k=[down*5,-3];spin=.45}
  for(const b of [c.base,c.torso,c.armL,c.armR])Body.setVelocity(b,{x:k[0]+(Math.random()-.5)*2,y:k[1]+(Math.random()-.5)*2});
  Body.setAngularVelocity(c.torso,spin*down*(.8+Math.random()*.4));
  for(const b of [c.armL,c.armR])Body.setAngularVelocity(b,(Math.random()-.5)*.8);
  puff(c.torso.position.x,c.torso.position.y,10);if(S.dead.blood)splat(c.torso.position.x,c.torso.position.y,ty==='collapse'?30:14);
  S.shake=.5;S.mode='dead'}
function BLOOD(){const el=document.getElementById('blood');return typeof R!=='undefined'&&R&&R.blood!=null?!!R.blood:!!(el&&el.checked)}
function puff(x,y,n){const snow=C.snow&&y<-C.H*GEN[C.lv].snowFrom;for(let i=0;i<n;i++)S.fx.push({puff:1,x:x+(Math.random()-.5)*14,y:y+(Math.random()-.5)*10,vx:(Math.random()-.5)*2,vy:-Math.random()*1.2,r:4+Math.random()*6,life:1+Math.random()*.6,snow})}
function splat(x,y,n){for(let i=0;i<n;i++)S.fx.push({drop:1,x,y,vx:(Math.random()-.5)*7,vy:-1-Math.random()*5,life:1.8})}
// 落石が直撃する：その場で岩が当たり、当たった部分（頭・左腕・右腕）が取れて、その場にくずれ落ちる
function dieRock(){const c=CH;releaseAll();if(S.rp){Composite.remove(E1.world,S.rp.comp);S.rp=null}S.cl=null;S.bag=false;
  const part=['head','LH','RH'][Math.floor(Math.random()*3)];const tgt=part==='head'?tp(c.torso,c.o0.x,c.o0.y-22):handPt(part==='LH'?'LH':'RH');
  const side=part==='LH'?-1:part==='RH'?1:(Math.random()<.5?-1:1);
  S.dead={type:'collapse',t:0,rockHit:false,part,side,blood:BLOOD(),down:-1,off:{},rock:{x:tgt.x+side*70,y:tgt.y-260,tx:tgt.x,ty:tgt.y,vx:0,vy:0,r:11,a:0}};
  // 地面には乗ったまま（転げ落ちない）
  c.torso.collisionFilter={group:c.base.collisionFilter.group,category:CAT.ch,mask:CAT.ter};
  S.mode='dead'}
function rockTick(dt){const d=S.dead,c=CH,r=d.rock;
  if(!d.rockHit){const f=Math.min(1,d.t/.38);r.px=r.x+(r.tx-r.x)*f;r.py=r.y+(r.ty-r.y)*f*f;r.a+=dt*8;
    for(const b of [c.base,c.torso,c.armL,c.armR])Body.setVelocity(b,{x:0,y:Math.min(0,b.velocity.y)});
    if(f>=1){d.rockHit=true;r.vx=d.side*2.2;r.vy=-2.5;S.shake=.7;puff(r.px,r.py,12);
      if(d.part==='head'){const hp=tp(c.torso,c.o0.x,c.o0.y-22);const hb=Bodies.circle(hp.x,hp.y,10,{density:.002,friction:.6,restitution:.3,collisionFilter:{category:CAT.ch,mask:CAT.ter}});
        Composite.add(E1.world,hb);Body.setVelocity(hb,{x:d.side*1.4,y:-2.2});Body.setAngularVelocity(hb,d.side*.15);hb.frictionAir=.04;d.off.head=hb;d.headAng0=c.torso.angle}
      else{const arm=d.part==='LH'?c.armL:c.armR;Composite.remove(E1.world,d.part==='LH'?c.shL:c.shR);arm.collisionFilter={category:CAT.ch,mask:CAT.ter};Body.setVelocity(arm,{x:d.side*3,y:-2.5});Body.setAngularVelocity(arm,d.side*.5);d.off[d.part]=true}
      // 体は、岩に押されてその場にくずれる
      for(const h of c.hips)h.stiffness=.04;Body.setVelocity(c.torso,{x:-d.side*1.2,y:1.5});Body.setAngularVelocity(c.torso,-d.side*.12);
      if(d.blood)for(let i=0;i<22;i++)S.fx.push({drop:1,x:r.tx,y:r.ty,vx:(Math.random()-.5)*5+d.side*1.5,vy:-1-Math.random()*4,life:1.6})}}
  else{r.vy+=.3;r.px+=r.vx;r.py+=r.vy;r.a+=dt*5*d.side;if(r.py>r.ty+6&&r.vy>0){r.vy*=-.3;r.vx*=.6;r.py=r.ty+6}}}
// 転げ落ちる：はずむたびに砂ぼこり（雪けむり）を上げ、回りながら下へ
function deadTick(dt){const d=S.dead,c=CH;d.t+=dt;if(d.type==='collapse'&&d.rock){rockTick(dt);return}
  if(d.stiff&&d.t<d.stiff){for(const b of [c.base,c.torso,c.armL,c.armR])Body.setVelocity(b,{x:0,y:0});return}
  d.bt-=dt;const t=c.torso;
  if(d.hole){if(d.t<.25)puff(t.position.x,t.position.y-10,1);return}
  if(d.bt<=0&&t.velocity.y>2){d.bt=.32+Math.random()*.25;const v=-(2.2+Math.random()*2.2);
    for(const b of [c.base,c.torso,c.armL,c.armR])Body.setVelocity(b,{x:b.velocity.x*.7+d.down*(1+Math.random()*1.5),y:v+(Math.random()-.5)});
    Body.setAngularVelocity(t,t.angularVelocity*.6+d.down*(.25+Math.random()*.35));puff(t.position.x,t.position.y+8,7);S.shake=Math.max(S.shake||0,.25);
    if(d.blood&&Math.random()<.6)splat(t.position.x,t.position.y,5)}
  if(S.dead.type==='avalanche'&&Math.random()<.5)S.fx.push({puff:1,x:t.position.x+(Math.random()-.5)*40,y:t.position.y+(Math.random()-.5)*20,vx:d.down*2,vy:0,r:6+Math.random()*8,life:1.2,snow:true})}
/* ---- 1こま ---- */
function engineStep(dt){T+=dt;if(!S)return;
  S.t+=dt;WIND.t+=dt;WIND.v=windNow();
  if(!S.dead){
    if(S.t>=S.limit){onTimeUp();return}
    lureTick(dt);
    if(LV.cold&&!S.eq.rain)useSt(LV.cold*dt);
    if(S.eq.oxy){S.oxy=Math.max(0,S.oxy-dt*.6);if(S.oxy<=0){S.eq.oxy=false;toast('酸素ボンベが空になりました。')}}
    if(S.mode!=='walk'){S.burst=null;S.gustW=null;S.slip=null}
    if(S.mode==='walk'){quickTick(dt);walkCtl(dt);{const tp0=PL[S.plat];if(S.mode==='walk'&&T-S.gnd<.12&&!KEY.L&&!KEY.R&&!S.dashing&&!S.wade&&!S.dizzy&&!S.eat){S.still=(S.still||0)+dt;if(tp0&&tp0.terrace)S.stam=Math.min(TT.st.max,S.stam+TT.st.terrace*dt);else if(S.still>TT.st.stillT)S.stam=Math.min(TT.st.max,S.stam+TT.st.still*dt)}else S.still=0}if(S.mode==='walk'&&!S.halt){bigTick();if(S.halt)return;hintTick();hutTick(dt);if(S.halt)return;onWalk();if(S.plat===C.summitPlat&&CH.base.position.x>=C.summit){onSummit();return}}}
    else if(S.mode==='climb')climbCtl(dt);else if(S.mode==='rope')ropeCtl(dt);else if(S.mode==='mant')mantCtl(dt);else if(S.mode==='ledge')ledgeCtl(dt);else if(S.mode==='trav')travCtl(dt);
    else if(S.mode==='rest'){S.rest-=dt;if(S.rest<=0){S.mode='walk';S.stam=Math.min(TT.st.max,S.stam+TT.st.restSt);S.toldEmpty=0;S.toldLow=0;toast('休けいを終えました。スタミナが少しもどりました。')}}
    else if(S.mode==='trip')tripCtl(dt);
    if(S.eat){S.eat.t+=dt;if(S.eat.t>=TT.st.eat){S.eat=null;S.stam=Math.min(TT.st.max,S.stam+TT.st.food);S.toldEmpty=0;S.toldLow=0;toast(`行動食を食べ終えました。スタミナが${TT.st.food}もどりました。`,2)}}
    if(!S.halt&&!S.dead){riverTick(dt);dirtTick(dt);scrTick(dt)}
    hypTick(dt);
    if(S.halt)return;
    if(S.mode==='walk'||S.mode==='rest')armCtl();
    if(S.mode!=='trip')uprightCtl(dt,S.mode==='rest'?.12:S.mode==='walk'?(S.eq.hand==='pole'?.1:.07):.03);windForce()}
  else{deadTick(dt);riverTick(dt);if(S.dead.t>3.6&&!S.dead.shown){S.dead.shown=1;onDeadDone(S.dead.type)}}
  physStep(dt)}
// つまずいて転ぶ：たおれる → （問題） → 起き上がる
function startTrip(){S.mode='trip';S.trip={t:0,ph:'down',d:S.face||1};S.dashing=false;S.burst=null;S.slip=null;S.bag=false;S.eat=null}
function tripCtl(dt){const tr=S.trip,t=CH.torso,b=CH.base;tr.t+=dt;Body.setVelocity(b,{x:b.velocity.x*.86,y:b.velocity.y});
  let a=t.angle;while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;Body.setAngle(t,a);
  if(tr.ph==='down'){Body.setAngularVelocity(t,t.angularVelocity*.8+(tr.d*1.5-a)*.07);
    if(tr.t>.75){tr.ph='lie';tr.t=0;puff(t.position.x+tr.d*10,b.position.y,5);miss('trip','つかれて足がもつれ、転びました。食料を食べてスタミナをもどします。')}}
  else if(tr.ph==='lie'){Body.setAngularVelocity(t,t.angularVelocity*.7+(tr.d*1.5-a)*.05);if(tr.t>.6){tr.ph='up';tr.t=0}}
  else{Body.setAngularVelocity(t,t.angularVelocity*.7+(-a)*.12);
    if(tr.t>.8&&Math.abs(a)<.25||tr.t>2){if(tr.t>2)setChar(b.position.x,b.position.y+5);S.mode='walk';S.trip=null;S.tilt=0;S.tripCool=S.t+5+Math.random()*4}}}
// 高山病：空気がうすい所で酸素を使わずにいると、息苦しさがたまり、めまいが起きる（画面がゆがむ）
function hypTick(dt){if(C.thinY<=-1e9||!LV.dizzy){S.hyp=0;return}const inThin=CH.base.position.y<C.thinY;
  S.hyp=inThin&&!S.eq.oxy?(S.hyp||0)+dt:Math.max(0,(S.hyp||0)-dt*2);
  if(!S.dizzy&&S.mode==='walk'&&S.hyp>LV.dizzyT&&S.t>(S.dizCool||0)&&Math.random()<LV.dizzy*dt){S.dizzy={t:0,dur:5,asked:0}}
  const D=S.dizzy;if(!D)return;D.t+=dt;if(S.eq.oxy&&D.dur>D.t+1.5)D.dur=D.t+1.5;
  if(!D.asked&&D.t>1.3&&S.mode==='walk'){D.asked=1;miss('dizzy','空気がうすい所で酸素を使わずにいたので、めまいがしました。5 キーで酸素ボンベを使います。')}
  if(D.t>=D.dur){S.dizzy=null;S.dizCool=S.t+5;S.hyp=LV.dizzyT*.5}}
// 物理を1こま進める（問題に答えている間は、体を止めて落石などだけ動かす）
function physStep(dt,fxOnly){if(S.flash>0)S.flash=Math.max(0,S.flash-dt*2);if(!fxOnly&&S.mode!=='mant'&&!(S.mode==='ledge'&&S.ledge.ph==='lunge'))Engine.update(E1,TT.step);Engine.update(E2,TT.step);
  for(const f of S.fx)if(f.drop){f.vy+=.3;f.x+=f.vx;f.y+=f.vy;f.life-=dt}else if(f.puff){f.x+=f.vx;f.y+=f.vy;f.vy*=.96;f.r+=dt*14;f.life-=dt}S.fx=S.fx.filter(f=>{if(f.drop||f.puff)return f.life>0;if(f.fall&&f.position){f.age=(f.age||0)+dt;
    // 今いる道で少し跳ねたら、その下へ落ちていく（道に当たらなくする）
    if(f.age>2.2+(f.r||5)*.04&&f.collisionFilter.mask){f.collisionFilter={category:CAT.fx,mask:0}}
    if(f.position.y>cam.y+LH/Z+900){Composite.remove(E2.world,f);return false}}return true});if(S.shake>0)S.shake=Math.max(0,S.shake-dt);
  camTick(dt)}
function hintTick(){const x=CH.base.position.x;for(const h of C.hints){const k=h.p+h.x;if(!shownHint[k]&&S.plat===h.p&&Math.abs(x-h.x)<22){shownHint[k]=1;toast(h.t,3.4)}}}
// カメラの近さ（1＝世界の1が画面の1）。大きいほど登山者が大きく見え、見える先が短くなる
const ZOOM={walk:1.75,climb:2.3,ask:2.15},TZ=()=>ZOOM.walk;
function camTick(dt){const b=S.dead?CH.torso:CH.base;let tx,ty;const climbing=S.mode==='climb'||S.mode==='rope'||S.mode==='mant'||S.mode==='ledge'||S.mode==='trav';
  if(climbing){tx=b.position.x-LW/Z*.5;ty=b.position.y-LH/Z*.62}else{tx=b.position.x-LW/Z*(.5-.16*S.face);ty=b.position.y-LH/Z*.6}
  // 問題に答えている間は、登山者に近づいて、画面の下のほうに見せる（上は問題のカード）
  const ask=!S.dead&&(S.state==='event'||S.state==='quiz');if(ask){tx=b.position.x-LW/Z*.5;ty=b.position.y-LH/Z*.86}
  if(S.dead&&S.dead.camMax!=null)ty=Math.min(ty,S.dead.camMax-LH/Z*.45);const k=1-Math.exp(-dt*4);cam.x+=(tx-cam.x)*k;cam.y+=(ty-cam.y)*k;
  const zt=S.dead?1.55:ask?ZOOM.ask:climbing?ZOOM.climb:ZOOM.walk,nz=Z+(zt-Z)*(1-Math.exp(-dt*3));const mx=cam.x+LW/Z/2,my=cam.y+LH/Z/2;Z=nz;cam.x=mx-LW/Z/2;cam.y=my-LH/Z/2}

/* ===== 川（歩いてわたる浅い川・吊り橋かロープでわたる深い川）・増水・体の汚れ・山小屋へ運ぶ物資 =====
   川の場所と形は engine/gen.js の genCourse が決める（C.rivers）。
   水：トレイルドライバーと同じく、4px ごとの水の柱が、高い所から低い所へ流れる。歩くと波が立ち、川底の泥がまい上がって水がにごる。雨の日は泥水の色になる。
   浅い川（ford）：水の中ではスタミナが急に減る。深いほど速く減り、流れに体がゆさぶられる。
     スタミナが ford.ask より少なくなるか、水かさが ford.deep より深くなると、問題が出る。正しく答えるとふんばれる。まちがえると流される。
   深い川（deep）：ロープだけでわたる（吊り橋はなくした）。岸で → を押すとロープにつかまる。
     吊り橋：板が奥と手前の2列にならぶ。ところどころ板がぬけた穴があるので、↑・↓で列を移ってよける。穴をふむと板のはしにぶら下がり、問題が出る。
     ロープ：川の上に張ったロープに両手でぶら下がり、F（左手）と J（右手）を交互に押して一歩ずつ進む。風が吹いても、交互に押せばかならず前へ進む。力（スタミナ）がつきると、問題が出る。
       水かさが増えると足が水につかり、流れに引っぱられて、スタミナが早く減る。
   増水：雨の日はすべての川、そのほかの日は gen.js の river.rise の割合の川で、時間とともに水面が上がる。
   体の汚れ：川の水・雨・泥・雪で、体がぬれたり汚れたりする（足もとから、つかった高さまで）。ぬれたまま寒い所にいると、スタミナが減る。
   先生が変える数値（RIV）
     ford.slow＝ひざまでつかったときの歩く速さ（1がふつう）　ford.st・ford.stand＝水の中で、歩いているとき・止まっているときに1秒で減るスタミナ（ひざまでの深さのとき）
     ford.ask＝スタミナがこれより少なくなると問題が出る　ford.deep＝水かさがこれより深くなると（px。38px で1m）問題が出る　ford.ok＝正しく答えたときにもどるスタミナ
     rise.per＝1秒に水面が上がる高さ（px）　rise.ford・rise.deep＝水面が上がる高さの上限（px）　rise.rain＝雨の日に、出発したときにもう上がっている高さ（px）
     bridge.lane＝板の列を移るのにかかる秒数
     trav.step＝ロープで1回に手を進める長さ　trav.st＝1回たぐるたびに減るスタミナ　trav.hang＝ぶら下がっている間に1秒で減るスタミナ　trav.wet＝足が水につかっているときに、さらに1秒で減るスタミナ
     trav.sway＝体のゆれがこれより大きいときに手をはなすと、手がすべる　trav.y・trav.sag＝岸でのロープの高さと、まん中のたるみ
     dirt.cold＝ぬれた服で寒い所にいるとき、1秒で減るスタミナ　dirt.dry＝ぬれた服が1秒で乾く量（1でずぶぬれ）
     cargo.kg・cargo.max＝物資1つの重さ（kg。リュックのます目に入れて運ぶ。大きさは engine/inv.js の ISZ.cargo）と、持っていける数　cargo.food＝物資1つを届けると、お礼にもらえる食料の数 */
const RIV={ford:{slow:.55,st:5,stand:2,ask:25,deep:46,ok:45},rise:{per:.06,ford:16,deep:34,rain:5},bridge:{lane:.22},
  trav:{step:15,st:1.3,hang:1.3,wet:5,sway:1.05,y:72,sag:44},dirt:{cold:.12,dry:.012},cargo:{kg:2,max:3,food:1}};
const WPX=38,WDX=4;   // 38px で1m。水の柱の幅は 4px
let RVK={U:0,D:0};
// 深い川の谷：上は川はばいっぱい、下へいくほどせまくなる（gorgeHW＝その高さでの谷の半分のはば）
const gorgeBot=r=>r.wy+46;
function gorgeHW(r,t){return (r.b-r.a)/2*(1-.55*Math.pow(Math.max(0,Math.min(1,t)),1.3))}
function gorgeBed(r,x){const W2=(r.b-r.a)/2,d=Math.abs(x-(r.a+r.b)/2)/W2;if(d>=1)return r.y;const t=Math.min(1,Math.pow(Math.max(0,(1-d)/.55),1/1.3));return r.y+t*(gorgeBot(r)-r.y)+(t>=1?Math.sin(x*.07)*2:0)}
function ropeY(r,x){const L=r.b-r.a+16,t=Math.max(0,Math.min(1,(x-(r.a-8))/L));return r.y-RIV.trav.y+RIV.trav.sag*4*t*(1-t)}
/* ---- 水の計算（トレイルドライバーと同じしくみ。高さは m、上がプラス） ---- */
function riverInit(){for(const r of C.rivers||[]){const p=PL[r.p],n=Math.ceil((r.b-r.a)/WDX)+1,gd=new Float32Array(n),h=new Float32Array(n),q=new Float32Array(n+1),tb=new Float32Array(n);
    for(let i=0;i<n;i++){const x=r.a+i*WDX;const by=r.kind==='ford'?surf(p,Math.min(r.b,x)):gorgeBed(r,x);gd[i]=-by/WPX}
    r.W={n,gd,h,q,tb};r.L0=-r.wy/WPX;r.rising=!!(r.rise||LV.rain>=1);r.post=null;
    for(let i=0;i<n;i++)r.W.h[i]=Math.max(0,r.L0-gd[i]);
    if(r.kind==='deep'){r.post=Bodies.rectangle(r.a+3,r.y-25,6,50,{isStatic:true,label:'post',friction:0,collisionFilter:{category:CAT.ter,mask:CAT.ch}});Composite.add(E1.world,r.post)}}}
function riseNow(r){if(!r.rising)return 0;return Math.min(r.kind==='ford'?RIV.rise.ford:RIV.rise.deep,(LV.rain>=1?RIV.rise.rain:0)+RIV.rise.per*S.t)}
function waterStep(r,dt){const w=r.W,{n,gd,h,q}=w,g=9.8,dx=WDX/WPX,k=dt/dx;
  // 増える川：時間とともに水面が上がる
  if(r.rising){const tg=r.L0+riseNow(r)/WPX;for(let i=0;i<n;i++)if(gd[i]+h[i]<tg)h[i]=Math.min(tg-gd[i],h[i]+.5*dt)}
  for(let i=1;i<n;i++){const H0=gd[i-1]+h[i-1],H1=gd[i]+h[i],up=H0>H1?h[i-1]:h[i];q[i]=q[i]*.995+dt*g*Math.min(1.2,up+.02)*(H0-H1)/dx;if(up<.002)q[i]=0}
  q[0]=0;q[n]=0;   // 岸の外へは流れ出ない
  for(let i=0;i<n;i++){const out=Math.max(0,q[i+1])+Math.max(0,-q[i]);if(out*k>h[i]&&out>0){const f=h[i]/(out*k);if(q[i+1]>0)q[i+1]*=f;if(q[i]<0)q[i]*=f}}
  // 濁り：水といっしょに流れ、少しずつ広がり、ゆっくり沈む
  {const tb=w.tb,m=new Float32Array(n);for(let i=0;i<n;i++)m[i]=tb[i]*h[i];for(let i=1;i<n;i++){const F=k*q[i]*(q[i]>0?tb[i-1]:tb[i]);m[i-1]-=F;m[i]+=F}
   for(let i=0;i<n;i++){const hn=h[i]+k*(q[i]-q[i+1]);tb[i]=hn>.02?Math.max(0,Math.min(1,m[i]/hn)):0}for(let i=1;i<n-1;i++)tb[i]+=(tb[i-1]+tb[i+1]-2*tb[i])*.04;for(let i=0;i<n;i++)tb[i]*=1-.03*dt}
  for(let i=0;i<n;i++){h[i]+=k*(q[i]-q[i+1]);if(h[i]<0)h[i]=0}}
// x の所の水面（px）と深さ（px）。水がなければ null
function waterAt(x){for(const r of C.rivers||[]){if(!r.W||x<r.a||x>r.b)continue;const w=r.W,f=(x-r.a)/WDX,i=Math.min(w.n-2,Math.floor(f)),t=f-i,hh=w.h[i]*(1-t)+w.h[i+1]*t;if(hh<.03)return null;
    return{top:-(w.gd[i]*(1-t)+w.gd[i+1]*t+hh)*WPX,d:hh*WPX,r,i}}return null}
// 水に入った体が、波を立て、川底の泥をかき回し、しぶきを上げる
function stirWater(x,vx,dt,k){const wt=waterAt(x);if(!wt)return null;const w=wt.r.W,i=wt.i;if(i>0&&i<w.n)w.q[i]+=vx*.01*Math.min(1,wt.d/WPX)*k;
  for(let j=Math.max(0,i-2);j<=Math.min(w.n-1,i+2);j++)w.tb[j]=Math.min(1,w.tb[j]+2.5*dt*(.3+Math.abs(vx)*.4)*k);
  if(Math.abs(vx)>.8&&Math.random()<dt*14*k)for(let m=0;m<2;m++)S.fx.push({drop:1,x:x+(Math.random()-.5)*8,y:wt.top,vx:(Math.random()-.5)*1.4+vx*.3,vy:-1.5-Math.random()*1.5,life:.7,wet:1});return wt}
/* ---- 毎こま ---- */
function riverTick(dt){if(!C.rivers||!C.rivers.length)return;const b=CH.base,x=b.position.x;
  for(const r of C.rivers){if(Math.abs(x-(r.a+r.b)/2)>LW*1.2)continue;waterStep(r,dt/3);waterStep(r,dt/3);waterStep(r,dt/3)}
  if(S.dead){const d=S.dead;if(!d.swept){const t=CH.torso.position,wt=waterAt(t.x);if(wt&&t.y>wt.top-4){d.swept=1;d.hole=1;splash(t.x,wt.top,10)}}if(d.swept)sweptTick(dt);return}
  if(S.mode!=='walk'&&S.mode!=='trav'&&S.mode!=='ledge'){S.wade=0;return}
  const gnd=T-S.gnd<.12,eU=KEY.U&&!RVK.U,eD=KEY.D&&!RVK.D;RVK.U=KEY.U;RVK.D=KEY.D;
  if(S.mode==='trav'){const wt=waterAt(b.position.x);if(wt&&feetY()>wt.top){stirWater(b.position.x,b.velocity.x,dt,.6);const d=Math.min(30,feetY()-wt.top);useSt(RIV.trav.wet*Math.min(1,d/12)*dt);
      for(const o of [CH.base,CH.torso])Body.applyForce(o,o.position,{x:.00004*o.mass*d*(1+Math.sin(S.t*2.3)),y:0});dirtAdd('wet',dt*3,d+4);
      if(!S.toldTravWet){S.toldTravWet=1;toast('水かさが増えて、足が水につかりました。流れに引っぱられて、スタミナが早く減ります。急いでわたります。',3.4)}}return}
  if(S.mode!=='walk')return;
  // 浅い川を歩いてわたる
  const wt=waterAt(x),dep=wt?Math.max(0,feetY()-wt.top):0;S.wade=wt&&dep>3&&PL[S.plat]&&PL[S.plat].river?dep:0;
  if(S.wade){const mv=Math.abs(b.velocity.x)>.2,kd=Math.max(.5,dep/25);useSt((mv?RIV.ford.st:RIV.ford.stand)*kd*dt);stirWater(x,b.velocity.x,dt,1);
    S.wadeK=Math.max(.25,1-(1-RIV.ford.slow)*dep/25);
    // 流れに体がゆさぶられる
    Body.setAngularVelocity(CH.torso,CH.torso.angularVelocity+(Math.random()-.5)*.012*kd+Math.sin(S.t*1.7)*.0025*kd);
    dirtAdd('wet',dt*3,dep+6);const tb=wt.r.W.tb[wt.i]||0;dirtAdd('mud',tb*dt*.5,dep*.7+3);if(DRT.mud.h<dep+4)DRT.mud.a=Math.max(0,DRT.mud.a-dt*.06);
    if(!S.toldFord){S.toldFord=1;toast('川を歩いてわたります。水の中ではスタミナが急に減ります。止まらずに進みます。<br>深い所ほどスタミナが早く減り、流れに足をとられます。',3.8)}
    if(S.t>(S.fordOK||0)){if(dep>RIV.ford.deep){S.fordOK=S.t+6;miss('ford','水かさが増えて、腰より深くなりました。水かさが増える川は、早いうちにわたります。');return}
      if(S.stam<RIV.ford.ask){S.fordOK=S.t+6;miss('ford','川の流れに足をとられそうになりました。川に入る前に食料を食べて、スタミナをもどしておきます。');return}}}
  else S.wadeK=1;
  // 深い川の岸：→ で進むと、川の上に張ったロープにつかまる（吊り橋はない）
  S.choose=null;
  for(const r of C.rivers){if(r.kind!=='deep')continue;
    if(S.plat===r.bank&&x>r.a-40&&x<r.a+2&&gnd&&!S.brg){S.choose=r;
      if(!S.toldDeep){S.toldDeep=1;toast('深い川です。歩いてはわたれません。<br>岸で → を押すと、川の上に張ったロープにつかまります。',4)}
      if((KEY.R&&x>r.a-16)||eU||eD){startTrav(r);return}}}
  // 吊り橋の上
  const B=S.brg;if(B){const r=B.r;if(x>r.b+30||x<r.a-50){S.brg=null}else{
    if(eU)B.lane=0;if(eD)B.lane=1;B.lz+=Math.sign(B.lane-B.lz)*Math.min(Math.abs(B.lane-B.lz),dt/RIV.bridge.lane);
    if(!S.toldLane&&x>r.a+4){S.toldLane=1;toast('板が奥と手前の2列にならんでいます。板がぬけた穴は、↑（奥の列）・↓（手前の列）で列を移ってよけます。',4)}
    if(gnd&&S.plat===r.p&&Math.abs(B.lane-B.lz)<.35){const ln=B.lz<.5?0:1,h=r.holes.find(o=>o.lane===ln&&x>o.x0+3&&x<o.x1-3);
      if(h){const side=b.velocity.x<-.1?-1:1,rx=side>0?h.x1:h.x0;S.wade=0;grabLedge(rx,surf(PL[r.p],rx),side,PL[r.p],'bridge');return}}}}}
// 吊り橋はなくした（深い川はロープだけでわたる）。前の操作（↑）や自動プレイから呼ばれても、ロープでわたる
function chooseBridge(r){startTrav(r)}
/* ---- ロープでわたる ---- */
function startTrav(r){S.mode='trav';S.choose=null;S.bag=false;S.eat=null;S.wade=0;const u=r.a-4;
  S.tv={r,on:{LH:u,RH:u+7},last:null,mv:null,combo:0,endT:-9};releaseAll();setChar(u+3,ropeY(r,u+3)+60);
  for(const l of LIMBS)CH.grab[l]=grabC(l,{x:S.tv.on[l],y:ropeY(r,S.tv.on[l])},6);
  if(!S.toldTrav){S.toldTrav=1;toast('ロープに両手でぶら下がりました。左手（F）と右手（J）を交互に押して、一歩ずつ進みます。<br>風で体が大きくゆれている間は、手をはなさずに待ちます。',4.4)}}
function travPress(l){const v=S&&S.tv;if(!v||S.mode!=='trav')return;usedKeys=1;if(v.mv){if(!v.next)v.next=l;return}travGo(l)}
function travGo(l){const v=S.tv,r=v.r,o=l==='LH'?'RH':'LH';tempo(v,l);
  // 同じ手を続けて押しても進まない（もどりもしない）。風で体がゆれていても、F・J を交互に押せば、かならず前へ進む
  if(l===v.last){if(S.t>(v.toldSame||0)){v.toldSame=S.t+3;toast('左手（F）と右手（J）を、交互に押して進みます。',1.6)}return}
  if(S.stam<=0){toast('力が残っていません。ゆれがおさまるのを待つと、少し力がもどります。',1.6);return}
  v.last=l;v.on[l]=Math.min(r.b+6,v.on[o]+RIV.trav.step+((v.combo||0)>=3?3:0));v.mv={l,t:0};travGrab(l,12);
  const up=ropeY(r,v.on[l])<ropeY(r,v.on[o]);useSt(RIV.trav.st*(up?1.6:1));if(typeof sndPlay==='function')sndPlay('rope')}
function travGrab(l,len){const v=S.tv;if(CH.grab[l])Composite.remove(E1.world,CH.grab[l]);CH.grab[l]=grabC(l,{x:v.on[l],y:ropeY(v.r,v.on[l])},len)}
function travCtl(dt){const v=S.tv,r=v.r;useSt(RIV.trav.hang*dt);
  // 風や流れで体が横にゆれすぎないように、横の動きをおさえる（進む向きは、手の動きだけで決まる）
  for(const o of [CH.base,CH.torso,CH.armL,CH.armR])Body.setVelocity(o,{x:o.velocity.x*.9,y:o.velocity.y});
  // ぶら下がったまま、ゆれが小さいときは、少しずつ力がもどる
  if(!v.mv&&S.t-v.endT>1.2&&Math.abs(CH.torso.velocity.x)<.3&&S.stam<15)S.stam=Math.min(15,S.stam+dt*3);
  if(v.mv){v.mv.t+=dt/(.26*(1-CLIMB.k*(v.combo||0)));const g=CH.grab[v.mv.l];if(g)g.length=Math.max(0,g.length-dt*45);if(v.mv.t>=1){v.mv=null;v.endT=S.t;if(v.next){const n=v.next;v.next=null;travGo(n)}}}
  for(const k of LIMBS)if(CH.grab[k]&&!(v.mv&&v.mv.l===k))CH.grab[k].length=Math.max(0,CH.grab[k].length-dt*20);
  if(S.stam<=0&&Math.random()<.22*dt){miss('trav','力がつきて、ロープから手がすべりそうになりました。');return}
  if(Math.min(v.on.LH,v.on.RH)>=r.b-2&&!v.mv){releaseAll();const p=C.plats.find(q=>Math.abs(X0(q)-r.b)<3&&q.id!==r.p);S.mode='walk';S.tv=null;
    if(p){S.plat=p.id;setChar(r.b+14,surf(p,r.b+14));S.safe={x:r.b+14,plat:p.id}}S.face=1;S.gnd=T;toast('向こう岸に着きました。',1.6)}}
/* ---- 流される（まちがえたとき） ---- */
function splash(x,y,n){for(let k=0;k<n;k++)S.fx.push({drop:1,x:x+(Math.random()-.5)*16,y,vx:(Math.random()-.5)*3,vy:-2-Math.random()*3,life:.9,wet:1})}
function sweptTick(dt){const d=S.dead,t=CH.torso.position,wt=waterAt(t.x)||waterAt(t.x-6)||waterAt(t.x+6);d.st=(d.st||0)+dt;
  const top=wt?wt.top:t.y,bob=Math.sin(d.st*3)*2+Math.min(14,d.st*4);
  for(const o of [CH.base,CH.torso,CH.armL,CH.armR]){Body.setVelocity(o,{x:o.velocity.x*.8+.25,y:(top+bob-6-o.position.y)*.12})}
  Body.setAngularVelocity(CH.torso,CH.torso.angularVelocity*.9+.01);if(wt&&Math.random()<dt*8)stirWater(t.x,1.5,dt,1);dirtAdd('wet',dt*4,80)}
/* ---- 問題に正しく答えたあと ---- */
function onMissOk(type){if(!S)return;
  if(type==='ford'){S.stam=Math.min(TT.st.max,Math.max(S.stam,RIV.ford.ok));S.fordOK=S.t+6}
  if(type==='trav'&&S.tv){const v=S.tv;v.mv=null;v.next=null;v.last=null;for(const k of LIMBS)travGrab(k,2);for(const b of [CH.base,CH.torso,CH.armL,CH.armR])Body.setVelocity(b,{x:b.velocity.x*.1,y:b.velocity.y*.3});S.stam=Math.max(S.stam,20)}}
/* ---- 体の汚れ（wet＝水にぬれる、mud＝泥、snow＝雪）。a＝濃さ（0〜1）、h＝足もとからの高さ（px） ---- */
let DRT={wet:{a:0,h:0},mud:{a:0,h:0},snow:{a:0,h:0}};
function dirtReset(){DRT={wet:{a:0,h:0},mud:{a:0,h:0},snow:{a:0,h:0}}}
// DIRT_TOP＝どろや水の汚れがつく高さの上限（足もとから。胸より下）。雪だけは顔までつくが、E で画面をぬぐうと顔の雪もとれる
const DIRT_TOP=34;
function dirtAdd(k,da,h){const o=DRT[k];if(!o||!(da>0))return;o.a=Math.min(1,o.a+da);o.h=Math.max(o.h,Math.min(k==='snow'?80:DIRT_TOP,h))}
function dirtTick(dt){if(!S||S.dead||!CH)return;const b=CH.base,p=PL[S.plat],gnd=T-S.gnd<.12,mv=gnd&&Math.abs(b.velocity.x)>.3,zk=zoneOfY(b.position.y),snowy=C.snow&&(zk==='snow'||zk==='ridge'),rain=LV.rain>=1;
  if(rain)dirtAdd('wet',dt*.03,S.eq.rain?24:76);
  if(LV.blizzard)dirtAdd('snow',dt*.02,76);
  if(mv&&rain&&!snowy&&p&&!p.bridge)dirtAdd('mud',dt*.05,10+Math.min(10,Math.abs(b.velocity.x)*4));
  if(mv&&snowy)dirtAdd('snow',dt*.05,10+(S.dashing?8:0));
  if(S.slip)dirtAdd(snowy?'snow':'mud',dt*.9,70);
  // 乾く・とける
  if(!S.wade&&!rain){DRT.wet.a=Math.max(0,DRT.wet.a-RIV.dirt.dry*dt);if(DRT.wet.a<=0)DRT.wet.h=0}
  if(!snowy&&DRT.snow.a>0){const m=Math.min(DRT.snow.a,dt*.025);DRT.snow.a-=m;dirtAdd('wet',m*.6,DRT.snow.h)}
  DRT.mud.a=Math.max(0,DRT.mud.a-dt*.002);for(const k in DRT)if(DRT[k].a<=.01)DRT[k].h=0;
  // ぬれた服で寒い所にいると、体が冷える
  if(DRT.wet.a>.35&&DRT.wet.h>30&&(LV.cold||snowy||zk==='ridge')){useSt(RIV.dirt.cold*DRT.wet.a*dt);if(!S.toldWet){S.toldWet=1;toast('服がぬれたまま寒い所にいるので、体が冷えてスタミナが減っています。<br>ぬれた服は、時間がたつと乾きます。',3.6)}}}
// 転んだり、落ちかけたりしたとき
const DIRT_MISS={trip:70,fallover:70,blow:70,dizzy:70,snowslip:70,rainslip:70,iceslip:60,gap:44,edge:44,crevasse:50,bridge:40};
function dirtMiss(type){const h=DIRT_MISS[type];if(!h||!CH)return;const zk=zoneOfY(CH.base.position.y),snowy=C.snow&&(zk==='snow'||zk==='ridge')||type==='crevasse'||type==='snowslip';
  dirtAdd(snowy?'snow':'mud',snowy?.55:(LV.rain>=1?.6:.35),h)}
// 汚れをぬった部品の絵（部品の形の中だけをぬる）
const DIRTC={};
function dirtTex(im,k){if(!im)return null;const key=k+'|'+(im.src||'').length+'|'+(im.width||0);if(DIRTC[key]&&DIRTC[key].im===im)return DIRTC[key].c;
  const w=im.naturalWidth||im.width||100,h=im.naturalHeight||im.height||120,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(im,0,0,w,h);x.globalCompositeOperation='source-atop';
  let s=hashStr(k+w+'x'+h);const rr=()=>{s=(s*1103515245+12345)>>>0;return s/4294967296};
  if(k==='wet'){x.fillStyle='rgba(18,30,46,.55)';x.fillRect(0,0,w,h)}
  else{const col=k==='mud'?['rgba(92,64,36,','rgba(70,48,28,','rgba(118,86,52,']:['rgba(246,249,252,','rgba(226,234,244,','rgba(255,255,255,'];
    for(let i=0;i<(w*h)/90;i++){const cx=rr()*w,cy=rr()*h,rad=(k==='mud'?1.5:2)+rr()*(k==='mud'?7:9)*(w/100);x.fillStyle=col[i%3]+(.55+rr()*.45)+')';x.beginPath();x.ellipse(cx,cy,rad,rad*(.6+rr()*.6),rr()*3,0,7);x.fill()}
    if(k==='mud'){for(let i=0;i<(w*h)/400;i++){x.fillStyle='rgba(60,40,22,.8)';x.beginPath();x.arc(rr()*w,rr()*h,.8+rr()*1.6,0,7);x.fill()}}}
  DIRTC[key]={im,c};return c}
let DIRTK=null;
function drawDirt(){if(!S||!CH||!ready()||(S.dead&&S.dead.off&&Object.keys(S.dead.off).length))return;const b=CH.base.position,fy=b.y+6;
  for(const k of ['wet','mud','snow']){const o=DRT[k];if(o.a<.03||o.h<2)continue;
    for(const [dh,ka] of [[0,.45],[5,.75]]){G.save();W();G.beginPath();G.rect(b.x-90,fy-o.h+dh,180,o.h+60);G.clip();G.globalAlpha=Math.min(1,o.a)*ka;
    DIRTK={k,col:k==='wet'?'rgba(18,30,46,.5)':k==='mud'?'#5e4126':'#f2f6fa'};try{drawChar()}finally{DIRTK=null}G.restore()}}}
/* ---- 山小屋へ運ぶ物資：転んだり、落ちかけたりすると、1つ落とす ---- */
const CARGO_DROP=['trip','fallover','blow','gap','edge','crevasse','ford','bridge','trav','snowslip','rainslip','iceslip','dizzy'];
function cargoMiss(type){dirtMiss(type);if(!S||!(S.cargo>0)||!CARGO_DROP.includes(type))return;invCargoOut(1);S.cargoLost=(S.cargoLost||0)+1;
  const b=CH.base.position;S.fx.push({drop:1,box:1,x:b.x-(S.face||1)*6,y:b.y-34,vx:-(S.face||1)*1.6,vy:-3,life:2.2});
  setTimeout(()=>{if(S)toast(`リュックの物資を1つ落としました（のこり ${S.cargo} 個）。`,2.4)},900)}
/* ---- かく ---- */
// 奥の物：深い川の谷、吊り橋の奥の列とケーブル、ロープ、選ぶ看板
function drawRiverBack(){if(!C.rivers||!C.rivers.length)return;W();const V=VIEW();
  for(const r of C.rivers){if(r.b<V.x0-80||r.a>V.x1+80)continue;if(r.kind!=='deep')continue;
    if(isFlat()){flGorge(r,gorgeBot(r)+2);flPosts(r);const q=[];for(let x=r.a-8;x<=r.b+8;x+=6)q.push([x,ropeY(r,x)]);flRope(q,2.4);continue}
    const top=r.y,bot=gorgeBot(r)+2,mid=(r.a+r.b)/2,gr=G.createLinearGradient(0,top,0,bot);gr.addColorStop(0,'#5a4c3e');gr.addColorStop(.5,'#2f2820');gr.addColorStop(1,'#17130f');G.fillStyle=gr;G.beginPath();
    const N=14,jag=(f,s2)=>Math.sin(f*11+s2)*2.5+Math.sin(f*27+s2*2)*1.2;G.moveTo(r.a-2,top);
    for(let k=0;k<=N;k++){const f=k/N;G.lineTo(mid-gorgeHW(r,f)+jag(f,r.a),top+(bot-top)*f)}for(let k=N;k>=0;k--){const f=k/N;G.lineTo(mid+gorgeHW(r,f)+jag(f,r.b),top+(bot-top)*f)}G.closePath();G.fill();
    // 谷のふちの影
    G.strokeStyle='rgba(20,14,8,.55)';G.lineWidth=2;G.stroke();
    // 谷の岩のすじ
    G.strokeStyle='rgba(255,240,220,.12)';G.lineWidth=1;for(let k=1;k<9;k++){const f=k/9,yy=top+(bot-top)*f,hw=gorgeHW(r,f);G.beginPath();G.moveTo(mid-hw+3,yy);G.lineTo(mid-hw+12,yy+6);G.moveTo(mid+hw-3,yy);G.lineTo(mid+hw-12,yy+6);G.stroke()}
    drawPosts(r);drawBridge(r,0);drawTravRope(r);if(!S.brg&&!S.tv)drawChooseSign(r)}}
// 手前の物：水（体がしずんで見えるように、体のあとにかく）、吊り橋の手前の列と手すり
function drawRiverFront(){if(!C.rivers||!C.rivers.length)return;W();const V=VIEW(),tt=T;
  for(const r of C.rivers){if(r.b<V.x0-80||r.a>V.x1+80)continue;drawWaterSim(r,tt);if(r.kind==='deep')drawBridge(r,1)}
  for(const q of S.fx)if(q.box&&q.life>0){G.fillStyle='#a07a44';G.strokeStyle='#4a3420';G.save();G.translate(q.x,q.y);G.rotate(q.life*4);G.fillRect(-6,-4.5,12,9);G.strokeRect(-6,-4.5,12,9);G.restore()}}
function drawWaterSim(r,tt){if(isFlat()){flWater(r,tt);return}const w=r.W;if(!w)return;const n=w.n,X=i=>r.a+i*WDX,top=i=>-(w.gd[i]+w.h[i])*WPX,bed=i=>-w.gd[i]*WPX,rain=LV.rain>=1;
  const run=[];let st=-1;for(let i=0;i<=n;i++){const on=i<n&&w.h[i]*WPX>.8;if(on&&st<0)st=i;if(!on&&st>=0){run.push([st,i-1]);st=-1}}
  for(const [a,b] of run){let ya=1e9;for(let i=a;i<=b;i++)ya=Math.min(ya,top(i));const wav=i=>top(i)+Math.sin(i*.9+tt*3)*.6*Math.min(1,w.h[i]*3);
    G.beginPath();G.moveTo(X(a)-WDX/2,bed(a));for(let i=a;i<=b;i++)G.lineTo(X(i),wav(i));G.lineTo(X(b)+WDX/2,bed(b));for(let i=b;i>=a;i--)G.lineTo(X(i),bed(i)+2);G.closePath();
    const gr=G.createLinearGradient(0,ya,0,ya+60);const fo=r.kind==='ford'?.82:1;if(rain){gr.addColorStop(0,`rgba(176,158,120,${.82*fo})`);gr.addColorStop(.25,`rgba(138,116,82,${.9*fo})`);gr.addColorStop(1,'rgba(92,74,52,.97)')}else{gr.addColorStop(0,`rgba(92,160,200,${.66*fo})`);gr.addColorStop(1,'rgba(36,84,128,.9)')}G.fillStyle=gr;G.fill();
    // 濁り
    for(let i=a;i<b;i++){const t=(w.tb[i]+w.tb[i+1])/2;if(t<.03)continue;G.fillStyle=`rgba(${rain?'84,58,32':'150,108,58'},${Math.min(.95,t)})`;G.beginPath();G.moveTo(X(i),wav(i));G.lineTo(X(i+1)+.5,wav(i+1));G.lineTo(X(i+1)+.5,bed(i+1));G.lineTo(X(i),bed(i));G.closePath();G.fill()}
    G.strokeStyle=rain?'rgba(230,215,180,.6)':'rgba(220,240,255,.8)';G.lineWidth=1.2;G.beginPath();for(let i=a;i<=b;i++)i===a?G.moveTo(X(i),wav(i)):G.lineTo(X(i),wav(i));G.stroke();
    // 流れの速い所に白い泡
    G.fillStyle='rgba(255,255,255,.75)';for(let i=a;i<=b;i++){const v=Math.abs(w.q[i])/(w.h[i]+.05);if(v>1.2&&Math.random()<.35)G.fillRect(X(i)+Math.random()*WDX,wav(i)-.5-Math.random()*2,1.4,1.4)}
    // 深い川：上流から流れてくる水の白いすじ
    if(r.kind==='deep'){G.strokeStyle='rgba(255,255,255,.35)';G.lineWidth=1;for(let k=0;k<10;k++){const ph=(tt*.4+k*.137)%1,x=r.a+16+((k*.618)%1)*(r.b-r.a-32),y=ya+3+ph*24;G.globalAlpha=1-ph;G.beginPath();G.moveTo(x-5,y);G.quadraticCurveTo(x,y-1,x+5,y);G.stroke()}G.globalAlpha=1}}
  // 増える川：水かさの目もり（赤と黒のしま）
  if(r.rising){const px=r.kind==='ford'?r.a+6:r.a+18,y0=r.kind==='ford'?r.y:r.wy-6;G.fillStyle='#e9e9e6';G.fillRect(px-1.5,y0-6,3,r.kind==='ford'?r.D+6:40);
    for(let k=0;k<8;k++){G.fillStyle=k%2?'#d8322a':'#1e1f22';G.fillRect(px-1.5,y0-6+k*5,3,1.2)}}}
function drawPosts(r){for(const [px,s] of [[r.a-8,-1],[r.b+8,1]]){const y=r.y;G.fillStyle='#5a4230';G.fillRect(px-2,y-38,4,38);G.fillStyle='#46331f';G.fillRect(px-3,y-40,6,3);
    G.fillStyle='#6b4e36';G.fillRect(px-s*4-1.5,y-RIV.trav.y-4,3,RIV.trav.y+4)}}
function bridgeRow(r,lane){const p=PL[r.p],off=lane?2.6:-2.6;G.lineWidth=1;
  for(let x=r.a+1;x<r.b-1;x+=5.2){if(r.holes.some(o=>o.lane===lane&&x+4>o.x0&&x<o.x1))continue;const y=surf(p,x+2)+off;G.fillStyle=lane?'#9a7652':'#7d6046';G.fillRect(x,y-1.6,4.2,3.6);G.strokeStyle='rgba(40,28,18,.6)';G.strokeRect(x,y-1.6,4.2,3.6)}
  for(const o of r.holes)if(o.lane===lane){const y=surf(p,(o.x0+o.x1)/2)+off;G.fillStyle=lane?'#8a6646':'#6d5038';G.save();G.translate(o.x0,y);G.rotate(.5);G.fillRect(0,-1,4,2.4);G.restore();G.save();G.translate(o.x1,y);G.rotate(-.6);G.fillRect(-4,-1,4,2.4);G.restore()}}
function cable(r,yoff,lane){const p=PL[r.p],ya=r.y-30+yoff,mid=(r.a+r.b)/2,cy=x=>{const f=(x-mid)/((r.b-r.a)/2+8);return ya+16*(1-f*f)+surf(p,Math.max(r.a,Math.min(r.b,x)))-r.y};
  G.strokeStyle=lane?'#4a3a2a':'#3a2e22';G.lineWidth=lane?1.6:1.2;G.beginPath();for(let x=r.a-8;x<=r.b+8;x+=4)x===r.a-8?G.moveTo(x,cy(x)):G.lineTo(x,cy(x));G.stroke();
  G.lineWidth=.8;G.beginPath();for(let x=r.a+6;x<r.b;x+=10){G.moveTo(x,cy(x));G.lineTo(x,surf(p,x)+(lane?2:-2))}G.stroke()}
function drawBridge(r,pass){return;const B=S.brg&&S.brg.r===r?S.brg:null,onFront=B&&B.lz>=.5;   // 吊り橋はかかない（ロープだけ）
  if(pass===0){cable(r,-3,0);bridgeRow(r,0);if(!B||onFront)bridgeRow(r,1)}else{if(B&&!onFront)bridgeRow(r,1);cable(r,3,1)}}
function drawTravRope(r){G.strokeStyle='#c8432b';G.lineWidth=1.6;G.lineCap='round';G.beginPath();for(let x=r.a-8;x<=r.b+8;x+=4){const y=ropeY(r,x);x===r.a-8?G.moveTo(x,y):G.lineTo(x,y)}G.stroke();G.lineCap='butt'}
function drawChooseSign(r){const x=r.a-30,p=PL[r.bank];if(!p||x<X0(p))return;const y=surf(p,x);G.fillStyle='#4a3a28';G.fillRect(x-1.2,y-46,2.4,46);
  G.fillStyle='rgba(244,239,228,.96)';G.strokeStyle='#4a3a28';G.lineWidth=1;G.beginPath();G.rect(x-28,y-74,56,28);G.fill();G.stroke();
  G.fillStyle='#222';G.textAlign='center';G.font='bold 7px "BIZ UDPGothic"';G.fillText('深い川',x,y-65);G.font='6.5px "BIZ UDPGothic"';G.fillText('ロープでわたる',x,y-55);G.textAlign='left'}
// 吊り橋の上では、奥の列にいるときは少し上に、手前の列では少し下にかく
function bridgeLaneOff(){const B=S&&S.brg;if(!B||S.plat!==B.r.p||S.mode!=='walk')return 0;return(B.lz-.5)*5.2}
// 物資（背負子）：背中に箱をかく
function drawCargo(){return;   // 物資はリュックの中に入れるので、背中にはかかない
  if(!S||!(S.cargo>0)||S.dead||!CH)return;W();const t=CH.torso,face=S.mode==='walk'?(S.face||1):1;
  for(let i=0;i<S.cargo;i++){const p=tp(t,CH.o0.x-face*15,CH.o0.y-2-i*9);G.save();G.translate(p.x,p.y);G.rotate(t.angle);G.fillStyle=['#b08a52','#a07a44','#c09a62'][i%3];G.strokeStyle='#4a3420';G.lineWidth=1;G.fillRect(-6,-4.5,12,9);G.strokeRect(-6,-4.5,12,9);G.beginPath();G.moveTo(-6,0);G.lineTo(6,0);G.stroke();G.restore()}}
// 画面の下の知らせ（岸で選ぶとき・吊り橋・ロープ・増える川）
/* ===== 吹雪：画面（ゴーグル）に雪の粒がついて、まわりから見えにくくなる。E キー（またはボタンをタップ）で、手で雪をどかす =====
   SCR.rate＝1秒につく雪の粒の数（風が強いほど多い）　SCR.show＝見えにくさがこれをこえると「雪をぬぐう」の知らせを出す
   SCR.wipe＝ぬぐうのにかかる秒数　SCR.max＝粒の数の上限 */
const SCR={rate:16,show:.2,wipe:1.2,max:520};   // wipe＝手で雪を払うのにかかる秒数（上から下へ、下から上への1往復）
let SNOWS={f:[],cov:0,wipe:null,btn:null,told:0};
window.__snows=()=>SNOWS;
function scrReset(){SNOWS={f:[],cov:0,wipe:null,btn:null,told:0}}
function scrTick(dt){if(!S||!LV.blizzard||S.dead){if(SNOWS.f.length&&!LV.blizzard)scrReset();return}const zk=zoneOfY(CH.base.position.y);
  const k=(zk==='forest'?.5:1)*(.5+Math.abs(WIND.v));let n=SCR.rate*k*dt;
  while(n>0&&SNOWS.f.length<SCR.max){if(Math.random()>n)break;n-=1;
    // はじめは画面のふちにつき、たまるほど内側へ広がる
    let x=0,y=0;for(let tr=0;tr<6;tr++){x=Math.random();y=Math.random();const e=Math.max(Math.abs(x-.5),Math.abs(y-.5))*2;if(e>1-.15-SNOWS.cov*1.1||Math.random()<.08)break}
    SNOWS.f.push({x,y,r:6+Math.random()*16,a:0,rot:Math.random()*6,v:Math.floor(Math.random()*4)})}
  let area=0;for(const q of SNOWS.f){q.a=Math.min(1,q.a+dt*1.5);area+=q.r*q.r*3.1*q.a}SNOWS.cov=Math.min(1,area/(LW*LH)*1.6);
  // 手袋をはめた手で、画面を上から下へ、下から上へと1往復して払う。手のはばに当たった雪は、手といっしょに画面の外へ出ていく
  if(SNOWS.wipe){const w=SNOWS.wipe,t0=Math.min(1,w.t);w.t+=dt/SCR.wipe;const t1=Math.min(1,w.t),h0=handAt(t0),h=handAt(t1),pass=t1<.5?1:2;
    if(pass!==w.pass){w.pass=pass;for(const q of SNOWS.f)q.push=0}
    const vy=pass===h0.pass?(h.y-h0.y)/LH:0;
    for(const q of SNOWS.f){const dx=q.x*LW-h.x,dy=q.y*LH-h.y;if(q.push===pass||(Math.abs(dx)<h.hw&&Math.abs(dy)<70)){q.push=pass;q.y+=vy*1.03;q.x+=(Math.random()-.5)*.002;q.a=Math.max(.35,q.a-dt*.4)}}
    SNOWS.f=SNOWS.f.filter(q=>q.x>-.15&&q.x<1.15&&q.y>-.2&&q.y<1.2);if(w.t>=1){SNOWS.wipe=null;for(const q of SNOWS.f)q.push=0}}
  if(SNOWS.cov>SCR.show&&!SNOWS.told){SNOWS.told=1;toast('ゴーグルに雪がついて、前が見えにくくなってきました。E キーを押すと（画面の「雪をぬぐう」を押しても）、雪をぬぐえます。',3.8)}}
function snowWipe(){if(!LV||!LV.blizzard||SNOWS.wipe||!SNOWS.f.length)return;DRT.snow.h=Math.min(DRT.snow.h,DIRT_TOP);SNOWS.wipe={t:0,pass:1};for(const q of SNOWS.f)q.push=0;if(typeof sndPlay==='function')sndPlay('rope',.6,.7)}
// 手の位置（t＝0〜1）：前半は画面の上の外から下の外へ、後半は下から上へもどる。1回目は画面の左半分、2回目は右半分を払う。hw＝雪を払う横のはば（片側）
function handAt(t){const pass=t<.5?1:2,u=pass===1?t*2:(t-.5)*2,e=u<.5?2*u*u:1-2*(1-u)*(1-u),y=pass===1?LH*(-.25+1.5*e):LH*(1.25-1.5*e);
  return{x:LW*(pass===1?.28:.72)+Math.sin(e*Math.PI)*LW*(pass===1?-.02:.02),y,pass,hw:LW*.27,a:pass===1?.08:-.08}}
function drawWipeHand(t){const h=handAt(t);G.save();G.translate(h.x,h.y);G.rotate(h.a);G.scale(2.2,1.5);G.globalAlpha=.97;
  const c1='#3c4350',c2='#2a2f38',c3='#5a6272',dn=h.pass===1;
  // 手首から先の手（手袋）を、指をそろえて横に広げ、画面いっぱいの手のひらで払うように見せる。袖は画面の下（体の側）へのびる
  G.fillStyle=typeof RC!=='undefined'&&RC.arm?RC.arm:'#e2b934';G.beginPath();G.roundRect(-50,60,100,LH,24);G.fill();G.fillStyle='rgba(0,0,0,.18)';G.fillRect(-50,60,18,LH);
  G.fillStyle=c1;G.beginPath();G.ellipse(0,0,150,78,0,0,7);G.fill();G.fillStyle=c2;G.beginPath();G.ellipse(10,10,118,56,0,0,7);G.fill();
  G.fillStyle=c1;G.beginPath();G.ellipse(-150,26,38,24,-.5,0,7);G.fill();G.fillStyle=c3;G.beginPath();G.ellipse(-20,-30,90,28,0,0,7);G.fill();
  G.strokeStyle='rgba(255,255,255,.12)';G.lineWidth=3;G.beginPath();G.ellipse(0,0,142,70,0,3.4,6.0);G.stroke();
  // 指の分かれ目（4本の指をそろえた手袋に見せる）
  G.strokeStyle='rgba(15,18,24,.55)';G.lineWidth=4;for(const fx of [-75,-25,25,75]){G.beginPath();G.moveTo(fx,-74);G.quadraticCurveTo(fx+4,-45,fx,-12);G.stroke()}
  // 進む向きのふちに、かき寄せた雪がつく
  G.fillStyle='rgba(240,246,252,.9)';const sy=dn?1:-1;for(let i=0;i<11;i++){const xx=-130+i*26,yy=sy*(62+Math.sin(i*2.1)*6);G.beginPath();G.arc(xx,yy,10+Math.sin(i*1.7)*4,0,7);G.fill()}
  G.restore();G.globalAlpha=1}
const SNOWIM=[];
function snowSprite(v){if(SNOWIM[v])return SNOWIM[v];const c=document.createElement('canvas'),s=64;c.width=c.height=s;const x=c.getContext('2d');let sd=v*977+13;const rr=()=>{sd=(sd*1103515245+12345)>>>0;return sd/4294967296};
  for(let i=0;i<9;i++){const cx=s/2+(rr()-.5)*s*.45,cy=s/2+(rr()-.5)*s*.45,r=s*(.12+rr()*.2),g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.6,'rgba(236,244,252,.75)');g.addColorStop(1,'rgba(220,232,245,0)');x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,7);x.fill()}
  x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=1;for(let i=0;i<5;i++){const a=rr()*6.3,l=s*(.18+rr()*.2);x.beginPath();x.moveTo(s/2,s/2);x.lineTo(s/2+Math.cos(a)*l,s/2+Math.sin(a)*l);x.stroke()}
  return SNOWIM[v]=c}
function drawScreenSnow(){if(!S||!LV.blizzard)return;G.setTransform(KS,0,0,KS,0,0);const cv2=SNOWS.cov;
  // 雪がたまるほど、画面のまわりが白くくもる
  if(cv2>.02){const g=G.createRadialGradient(LW/2,LH/2,Math.min(LW,LH)*(.62-cv2*.5),LW/2,LH/2,Math.max(LW,LH)*.72);g.addColorStop(0,'rgba(236,242,250,0)');g.addColorStop(1,`rgba(236,242,250,${Math.min(.92,cv2*1.4)})`);G.fillStyle=g;G.fillRect(0,0,LW,LH)}
  for(const q of SNOWS.f){const im=snowSprite(q.v),s=q.r*2.4;G.globalAlpha=q.a*.9;G.save();G.translate(q.x*LW,q.y*LH);G.rotate(q.rot);G.drawImage(im,-s/2,-s/2,s,s);G.restore()}G.globalAlpha=1;
  if(SNOWS.wipe)drawWipeHand(Math.min(1,SNOWS.wipe.t))
  // 「雪をぬぐう」：どのボタンを押すかを書く
  SNOWS.btn=null;if(cv2>SCR.show*.7&&!S.dead&&(!S.state||S.state==='run')){const t1='（雪をぬぐう）',t2=(INM.touch)?'ここをタップ':'E キーを押す',w=230,h=62,x=LW-w-150,y=LH-h-150;SNOWS.btn={x,y,w,h};
    const pulse=.75+.25*Math.sin(T*5);G.globalAlpha=.7+.3*pulse;uiPanel(x,y,w,h,14,UI.yel);G.globalAlpha=1;
    G.fillStyle=UI.ink;G.font='bold 24px "BIZ UDPGothic"';G.textAlign='center';G.fillText(t2,x+w/2,y+27);G.fillStyle=UI.ink;G.font='bold 18px "BIZ UDPGothic"';G.fillText(t1,x+w/2,y+51);G.textAlign='left'}}

/* ===== ミスを誘うしかけ：崩れる足場と、落とし物（遺失物） =====
   山の形と置き場所は gen.js（LURE・LOST）で決める。ここでは、足場が崩れる動きと、落とし物を拾う動き・絵をあつかう。
   リズム崩し（間かくの短い岩のすき間）は、ふつうの岩のすき間と同じ動きなので、ここには何もない。 */
const CRUM={shake:.5,back:4};   // shake＝崩れる前にゆれはじめる秒数（崩れるまでののこり）　back＝崩れたあと、手前にもどると足場がもとにもどるまでの秒数
const LOSTT={pick:.5,near:12};   // pick＝F を押してから、かがんで拾い終わるまでの秒数（その間は動けない）　near＝拾える近さ（落とし物と足もとの横のへだたり）
function lureInit(){S.finds=0;S.findsN=(C.lost||[]).length;S.crFx=[];S.lostSeen=0;S.pick=null;
  for(const L of C.lost||[]){L.got=0;L.pk=0;const p=PL[L.p];L.y=p?surf(p,Math.max(X0(p),Math.min(X1(p),L.x)))-2:0}
  for(const c of C.crumbles||[]){c.goneT=null;for(const id of c.ps){const p=PL[id];p.crT=null;p.gone=0}}}
function crGone(p,c){if(p.gone)return;p.gone=1;for(const s of p.segs||[])Composite.remove(E1.world,s);for(const s of p.fxSegs||[])Composite.remove(E2.world,s);
  const y=p.pts[0][1];for(let i=0;i<5;i++){const x=X0(p)+(X1(p)-X0(p))*(i+.5)/5;S.crFx.push({x,y:y+4,vx:(Math.random()-.5)*.8,vy:Math.random()*.6,a:Math.random()*6,va:(Math.random()-.5)*.3,r:3+Math.random()*3.5,snow:c.snow,life:2.4})}
  puff((X0(p)+X1(p))/2,y+2,3);if(typeof sndPlay==='function')sndPlay('rockfall',.35)}
function crBack(p){if(!p.gone)return;p.gone=0;p.crT=null;for(const s of p.segs||[])Composite.add(E1.world,s);for(const s of p.fxSegs||[])Composite.add(E2.world,s)}
// 安全な場所にもどったときは、崩れた足場をもとにもどす（もう一度わたれるように）
function lureBack(){for(const c of C.crumbles||[]){for(const id of c.ps)crBack(PL[id]);c.goneT=null}}
function lureTick(dt){const gnd=T-S.gnd<.12,gp=S.gndPlat,x=CH.base.position.x;
  if(gnd&&gp&&gp.cr&&!gp.gone&&gp.crT==null&&S.mode==='walk'){gp.crT=T;if(typeof sndPlay==='function')sndPlay('rockfall',.12,1.6)}
  for(const c of C.crumbles||[]){let any=false;
    for(const id of c.ps){const p=PL[id];if(p.crT!=null&&!p.gone&&T-p.crT>=c.delay)crGone(p,c);if(p.gone)any=true}
    // 崩れたあと手前の道にもどってしばらくたつと、足場がもとにもどる（わたれなくならないように）
    if(any){if(c.goneT==null)c.goneT=T;if(T-c.goneT>CRUM.back&&x<c.a-20&&gnd&&S.mode==='walk')lureBack()}}
  for(const f of S.crFx){f.vy+=.25;f.x+=f.vx;f.y+=f.vy;f.a+=f.va;f.life-=dt}S.crFx=S.crFx.filter(f=>f.life>0);
  if(typeof invFoodSync==='function')invFoodSync();
  // 落とし物：そばで F を押すと、かがんで拾い、リュックに入れる（かがんでいる間は動けないので、足場が崩れたり、すべったりすることがある）
  if(S.dead)return;const b=CH.base.position;S.lostNear=null;
  if(S.pick){S.pick.t+=dt;if(S.mode!=='walk'){S.pick=null}else if(S.pick.t>=LOSTT.pick){const L=S.pick.L;S.pick=null;if(!L.got){if(invPickLost(L))lostGot(L);else{toast(`${L.name}を拾おうとしましたが、リュックに空きがありません。<br>I でリュックを開き、捨てる物を選ぶと、入れられます。`,3.6)}}}}
  if(S.invPend&&(S.invPend.got||Math.abs(b.x-S.invPend.x)>60))S.invPend=null;
  for(const L of C.lost||[]){if(L.got)continue;const dx=Math.abs(b.x-L.x),dy=Math.abs(b.y+5-L.y);
    if(!S.lostSeen&&dx<200&&dy<120){S.lostSeen=1;toast('登山者の落とし物があります。そばで F を押すと拾えます。拾って届けると、ソーシャルトレイルのポイントになります。<br><span class="small">危ない場所に落ちていることが多いので、気をつけて拾います。</span>',3.8)}
    if(dx<LOSTT.near&&dy<16&&S.mode==='walk')S.lostNear=L}}
// F（左手のボタン）：近くの落とし物を拾う。かがんでいる間（LOSTT.pick 秒）は止まる
function lurePick(){const L=S&&S.lostNear;if(!L||S.pick||S.mode!=='walk'||T-S.gnd>.12)return false;S.pick={L,t:0};S.invPend=null;return true}
function lostGot(L){if(!L)return;lostChime();toast(`落とし物の<b>${L.name}</b>を拾って、リュックに入れました（${S.finds}／${S.findsN}）。下山したら届けます。`,2.6)}
function lostChime(){if(!SND.ctx||!SND.on)return;try{const t=SND.ctx.currentTime;for(const [f,d] of [[880,0],[1320,.09]]){const o=SND.ctx.createOscillator(),g=SND.ctx.createGain();o.type='sine';o.frequency.value=f;
  g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime(.12,t+d+.02);g.gain.exponentialRampToValueAtTime(.001,t+d+.35);o.connect(g);g.connect(SND.out);o.start(t+d);o.stop(t+d+.4)}}catch(e){}}
/* ---- 絵 ---- */
function drawLure(){if(!C.crumbles&&!C.lost)return;W();
  for(const c of C.crumbles||[])for(const id of c.ps){const p=PL[id];if(p.gone)continue;const x0=X0(p),x1=X1(p),y=p.pts[0][1];
    let k=0;if(p.crT!=null)k=Math.max(0,Math.min(1,(T-p.crT-(c.delay-CRUM.shake))/CRUM.shake));const dx=k?(Math.random()-.5)*k*2.4:0,dy=k*k*2;
    G.save();G.translate(dx,dy);
    if(isFlat()){flCrumb(c,p,k);G.restore();continue}
    if(c.snow){G.fillStyle='#f4f8fc';G.beginPath();G.moveTo(x0-1,y);G.lineTo(x1+1,y);G.quadraticCurveTo(x1-2,y+9,(x0+x1)/2,y+11);G.quadraticCurveTo(x0+2,y+9,x0-1,y);G.fill();
      G.fillStyle='rgba(110,160,210,.55)';G.beginPath();G.moveTo(x0+2,y+6);G.quadraticCurveTo((x0+x1)/2,y+13,x1-2,y+6);G.quadraticCurveTo((x0+x1)/2,y+9,x0+2,y+6);G.fill()}
    else{G.fillStyle='#8c7a62';G.strokeStyle='#4a3e30';G.lineWidth=1;G.beginPath();G.moveTo(x0-.5,y-1);G.lineTo(x1+.5,y-1);G.lineTo(x1-2,y+7);G.lineTo((x0+x1)/2+hh(x0)*4,y+10);G.lineTo(x0+2,y+7);G.closePath();G.fill();G.stroke();
      G.strokeStyle='rgba(235,222,200,.5)';G.beginPath();G.moveTo(x0,y-.5);G.lineTo(x1,y-.5);G.stroke()}
    // ひび（乗ったあとは広がる）
    G.strokeStyle=c.snow?'rgba(90,130,170,.7)':'rgba(30,24,18,.75)';G.lineWidth=.8+k;G.beginPath();const mx=x0+(x1-x0)*(.35+hh(x0+3)*.3);G.moveTo(mx,y);G.lineTo(mx+3,y+4);G.lineTo(mx-1,y+8);if(p.crT!=null){G.moveTo(mx+3,y+4);G.lineTo(mx+9,y+3)}G.stroke();
    G.restore()}
  for(const f of S.crFx||[]){G.save();G.translate(f.x,f.y);G.rotate(f.a);G.globalAlpha=Math.min(1,f.life);G.fillStyle=f.snow?'#eef4fa':'#7d6d58';G.beginPath();G.moveTo(-f.r,-f.r*.6);G.lineTo(f.r*.8,-f.r*.7);G.lineTo(f.r,f.r*.5);G.lineTo(-f.r*.6,f.r*.7);G.closePath();G.fill();G.restore()}
  for(const L of C.lost||[]){if(L.got)continue;const x=L.x,y=L.y-5;
    // 目につくように、ときどき光る
    const gl=(T*.7+L.i*.37)%1;if(gl<.18){const a=Math.sin(gl/.18*Math.PI);G.strokeStyle=`rgba(255,250,215,${a*.9})`;G.lineWidth=1.2;G.beginPath();G.moveTo(x+7-6*a,y-8);G.lineTo(x+7+6*a,y-8);G.moveTo(x+7,y-8-6*a);G.lineTo(x+7,y-8+6*a);G.stroke()}
    G.fillStyle='rgba(0,0,0,.22)';G.beginPath();G.ellipse(x,L.y+1,8,1.8,0,0,7);G.fill();
    // 近くにいるときは「F で拾う」、拾っているときは輪をかく
    if(S.pick&&S.pick.L===L){G.strokeStyle='rgba(255,255,255,.95)';G.lineWidth=2;G.beginPath();G.arc(x,y-30,6,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,S.pick.t/LOSTT.pick));G.stroke()}
    else if(S.lostNear===L){G.font='bold 9px "BIZ UDPGothic"';const t='F で拾う',w=G.measureText(t).width+10;G.fillStyle='rgba(20,26,34,.85)';G.beginPath();G.roundRect(x-w/2,y-80,w,14,4);G.fill();G.fillStyle='#ffd25a';G.textAlign='center';G.fillText(t,x,y-70);G.textAlign='left'}
    if(isFlat()){flLost(L.k,x,L.y-9,.74);continue}
    const im=aimg('lost_'+L.k,0);if(im){const h=18,w=h*im.width/im.height;G.drawImage(im,x-w/2,L.y+1-h,w,h);continue}
    drawLostItem(L.k,x,y)}}
// 落とし物の絵（画像がないときのかんたんな絵。長さは 15 ほど）
function drawLostItem(k,x,y){G.save();G.translate(x,y);G.lineWidth=1;G.strokeStyle='#2b2620';
  if(k==='bottle'){G.rotate(-.5);G.fillStyle='#3f7fb6';G.beginPath();G.roundRect(-3.5,-6,7,13,2.5);G.fill();G.stroke();G.fillStyle='#2b3138';G.fillRect(-2,-8.5,4,3);G.fillStyle='rgba(255,255,255,.45)';G.fillRect(-2,-4,1.2,8)}
  else if(k==='glove'){G.rotate(.3);G.fillStyle='#d9682b';G.beginPath();G.roundRect(-4,-2,8,8,2);G.fill();G.stroke();for(let i=0;i<4;i++){G.beginPath();G.roundRect(-4+i*2.1,-7,1.9,6,1);G.fill();G.stroke()}G.beginPath();G.roundRect(3,-1,4,2.2,1);G.fill();G.stroke();G.fillStyle='#3b3b3b';G.fillRect(-4,4,8,2)}
  else if(k==='map'){G.rotate(-.2);G.fillStyle='#efe6cf';G.beginPath();G.moveTo(-7,-5);G.lineTo(-2,-6);G.lineTo(2,-5);G.lineTo(7,-6);G.lineTo(7,5);G.lineTo(2,6);G.lineTo(-2,5);G.lineTo(-7,6);G.closePath();G.fill();G.stroke();
    G.strokeStyle='rgba(120,90,50,.6)';G.beginPath();G.moveTo(-2,-6);G.lineTo(-2,5);G.moveTo(2,-5);G.lineTo(2,6);G.stroke();G.strokeStyle='#b0442c';G.beginPath();G.moveTo(-5,3);G.quadraticCurveTo(0,-4,5,1);G.stroke()}
  else if(k==='cap'){G.fillStyle='#b23a3a';G.beginPath();G.arc(0,2,6,Math.PI,0);G.closePath();G.fill();G.stroke();G.beginPath();G.ellipse(6,2,5,1.6,0,0,7);G.fill();G.stroke();G.fillStyle='#fff';G.beginPath();G.arc(0,-3.8,1,0,7);G.fill()}
  else if(k==='compass'){G.fillStyle='#c9a43c';G.beginPath();G.arc(0,0,6,0,7);G.fill();G.stroke();G.fillStyle='#f6f2e6';G.beginPath();G.arc(0,0,4.4,0,7);G.fill();G.fillStyle='#c0392b';G.beginPath();G.moveTo(0,-4);G.lineTo(1.2,0);G.lineTo(-1.2,0);G.closePath();G.fill();G.fillStyle='#2b2620';G.beginPath();G.moveTo(0,4);G.lineTo(1.2,0);G.lineTo(-1.2,0);G.closePath();G.fill()}
  else{G.fillStyle='#2f3437';G.beginPath();G.roundRect(-7,-4,6,9,2);G.fill();G.stroke();G.beginPath();G.roundRect(1,-4,6,9,2);G.fill();G.stroke();G.fillStyle='#6d7780';G.fillRect(-1,-2,2,4);G.fillStyle='rgba(160,200,230,.8)';G.beginPath();G.arc(-4,4,2,0,7);G.arc(4,4,2,0,7);G.fill()}
  G.restore()}

/* ===== 持ち物：体の装備の場所と、リュック・チョッキのます目 =====
   体の絵のまわりに装備の場所（頭・顔・体・手・足・胸・背中）があり、背中にリュック、胸にチョッキをつけると、その中のます目に物を入れられる。
   物は大きさ（よこ×たて のます目の数）があり、空いている所にしか入らない。重いほどスタミナが早く減る（PACK.k）。
   操作：物をドラッグして、ます目や装備の場所へ動かす。クリック（タップ）すると、装備の場所としまう場所を行き来する（食料は食べる）。
         よこ×たてがちがう物は、回して横向き・たて向きにできる（右上の矢印・右クリック・R キー。ドラッグ中は R キー・右クリック・2本目の指）。
         山の上では「捨てる」に動かすと、その場に置いていく。落とし物は、足もとに置かれる。
   山小屋へ運ぶ物資（cargo）も、リュックのます目に入れて運ぶ（重さは RIV.cargo.kg、大きさは ISZ.cargo）。
   先生が変える数値：CONT（入れ物の大きさと重さ）、ISZ（物の大きさ）、LKG（落とし物の重さ） */
const CONT={pack_s:{name:'リュック（小）',sub:'25リットル',kg:.8,w:4,h:4,slot:'back'},pack_l:{name:'リュック（大）',sub:'45リットル',kg:1.6,w:5,h:6,slot:'back'},
  vest:{name:'チョッキ',sub:'ポケットつき',kg:.4,w:4,h:2,slot:'chest'}};
const ISZ={rope:[2,2],axe:[1,3],pole:[1,3],cramp:[2,1],oxy:[1,3],lamp:[1,1],rain:[2,2],food:[1,1],bottle:[1,2],glove:[1,1],map:[1,1],cap:[1,1],compass:[1,1],binoc:[2,1],cargo:[2,2],pack_s:[3,3],pack_l:[3,4],vest:[3,2]};
const LKG={bottle:.4,glove:.1,map:.1,cap:.1,compass:.1,binoc:.5};
const SLOTS=[{s:'head',name:'頭',acc:['lamp']},{s:'face',name:'顔',acc:['oxy']},{s:'hand',name:'手',acc:['rope','axe','pole']},{s:'body',name:'体',acc:['rain']},
  {s:'feet',name:'足',acc:['cramp']},{s:'chest',name:'胸',acc:['vest']},{s:'back',name:'背中',acc:['pack_s','pack_l']}];
let INV={eq:{},g:{back:[],chest:[]},n:1,ver:0};
const invEsc=v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const isCont=k=>!!CONT[k];
function itName(it){if(it.lost!=null)return it.name;if(it.k==='cargo')return'物資';if(CONT[it.k])return CONT[it.k].name;const d=ITEMS.find(i=>i.k===it.k);return d?d.name:it.k}
function contKg(){return allIt().filter(it=>isCont(it.k)).reduce((a,it)=>a+itKg(it),0)}
function itKg(it){if(it.lost!=null)return LKG[it.k]||.2;if(it.k==='cargo')return RIV.cargo.kg;if(CONT[it.k])return CONT[it.k].kg;const d=ITEMS.find(i=>i.k===it.k);return d?d.kg:0}
function mkIt(k,extra){const z=ISZ[k]||[1,1];return Object.assign({id:INV.n++,k,w:z[0],h:z[1],x:0,y:0},extra||{})}
const gridCont=s=>{const c=INV.eq[s];return c&&CONT[c.k]?CONT[c.k]:null};
function allIt(){const a=[];for(const s in INV.eq)if(INV.eq[s])a.push(INV.eq[s]);for(const s in INV.g)for(const it of INV.g[s])a.push(it);return a}
function whereIt(it){for(const s in INV.eq)if(INV.eq[s]===it)return{slot:s};for(const s in INV.g)if(INV.g[s].includes(it))return{grid:s};return null}
function fits(s,it,x,y){const G=gridCont(s);if(!G||x<0||y<0||x+it.w>G.w||y+it.h>G.h)return false;
  return !INV.g[s].some(o=>o!==it&&x<o.x+o.w&&o.x<x+it.w&&y<o.y+o.h&&o.y<y+it.h)}
function takeOut(it){for(const s in INV.eq)if(INV.eq[s]===it)INV.eq[s]=null;for(const s in INV.g)INV.g[s]=INV.g[s].filter(o=>o!==it)}
function putAt(s,it,x,y){if(!fits(s,it,x,y))return false;takeOut(it);it.x=x;it.y=y;INV.g[s].push(it);INV.ver++;return true}
// 空いている所に入れる（リュックが先、次にチョッキ）。たてに入らないときは、向きを変えてためす
function autoPut(it,order){for(const s of order||['back','chest']){const G=gridCont(s);if(!G)continue;
  for(const rot of [0,1]){if(rot){if(it.w===it.h)break;[it.w,it.h]=[it.h,it.w]}
    for(let y=0;y<=G.h-it.h;y++)for(let x=0;x<=G.w-it.w;x++)if(fits(s,it,x,y)){takeOut(it);it.x=x;it.y=y;INV.g[s].push(it);INV.ver++;return true}
    if(rot)[it.w,it.h]=[it.h,it.w]}}return false}
// 向き：はじめの大きさ（ISZ）から、たてと横を入れかえてあるか
const canTurn=it=>it.w!==it.h,isTurned=it=>it.w!==it.h&&(ISZ[it.k]||[1,1])[0]!==it.w;
const flipIt=it=>{[it.w,it.h]=[it.h,it.w]};
// ます目の中で、その場で回す。まわりの物に当たるときは、同じ入れ物の中のいちばん近い空きへ動かす。空きがなければ、回さずに false
function turnIt(it){const w=whereIt(it);if(!w||!w.grid||!canTurn(it))return false;const G=gridCont(w.grid),x0=it.x,y0=it.y;flipIt(it);let best=null,bs=1e9;
  for(let y=0;y<=G.h-it.h;y++)for(let x=0;x<=G.w-it.w;x++){if(!fits(w.grid,it,x,y))continue;const d=Math.abs(x-x0)+Math.abs(y-y0);if(d<bs){bs=d;best=[x,y]}}
  if(!best){flipIt(it);return false}it.x=best[0];it.y=best[1];INV.ver++;return true}
function slotFor(k){const s=SLOTS.find(q=>q.acc.includes(k));return s?s.s:null}
// 装備の場所に入れる。入っていた物は、空いている所へもどす（入らなければ、やめる）
function equipTo(s,it){if(!SLOTS.find(q=>q.s===s).acc.includes(it.k))return'その場所には、つけられません。';
  const old=INV.eq[s];if(old===it)return'';const from=whereIt(it);
  if(isCont(it.k)){// 入れ物をかえる：中身を新しい入れ物へうつす
    const inside=old?INV.g[s].slice():[];takeOut(it);INV.eq[s]=it;INV.g[s]=[];const left=[];for(const o of inside)if(!autoPut(o))left.push(o);
    INV.ver++;return{left,old}}
  takeOut(it);INV.eq[s]=null;if(old){if(!autoPut(old)){INV.eq[s]=old;if(from&&from.grid)putAt(from.grid,it,it.x,it.y);return'しまう場所が空いていないので、かえられません。'}}
  INV.eq[s]=it;INV.ver++;return''}
/* ---- 持ち物から、ゲームの状態（S.eq・S.carry・S.food・重さ）をつくる ---- */
function invSync(){if(!S)return;const e=S.eq,q=INV.eq,feet0=e.feet;
  e.hand=q.hand?q.hand.k:null;e.feet=q.feet?'cramp':'boots';e.lamp=!!q.head;e.rain=!!q.body;e.oxy=!!q.face&&S.oxy>0;
  const c={};let w=0,wc=0,food=0,finds=0,cargo=0;for(const it of allIt()){w+=itKg(it);if(isCont(it.k))wc+=itKg(it);if(it.k==='food')food++;else if(it.k==='cargo')cargo++;else if(it.lost!=null)finds++;else if(!isCont(it.k))c[it.k]=1}
  S.cargo=cargo;
  S.carry=c;S.food=food;S.finds=finds;S.packW=Math.round(w*10)/10;S.packK=1+PACK.k*(w-wc)/PACK.cap;   // リュック・チョッキそのものの重さは、スタミナの減り方に入れない（前の版と同じ重さの感じにする）
  if(feet0!==e.feet&&typeof updIce==='function'&&C)updIce()}
// 食料の数（S.food）が、食べたり山小屋でもらったりして変わったら、ます目の食料をふやす・へらす
function invFoodSync(){if(!S)return;let fs=allIt().filter(it=>it.k==='food'),d=S.food-fs.length;
  while(d<0){takeOut(fs.pop());d++;INV.ver++}
  while(d>0){if(!autoPut(mkIt('food'),['chest','back'])){S.food-=d;toast('食料がリュックに入りきらないので、置いていきました。',2.4);break}d--}
  if(INV.ver!==INV.sv){INV.sv=INV.ver;invSync()}}
// 物資を n 個、持ち物から取り出す（落としたとき・山小屋にわたしたとき）。取り出した数を返す
function invCargoOut(n){let k=0;for(const it of allIt().filter(o=>o.k==='cargo').reverse()){if(k>=n)break;takeOut(it);k++}if(k){INV.ver++;INV.sv=INV.ver;invSync()}return k}
/* ---- 持ち物の作り方（出発の準備で選んだ形 spec から。なければ、持ってきた物を大きいリュックに順に入れる） ---- */
// spec：{eq:{head:'lamp',back:'pack_l',...}, g:{back:[['rope',0,0],...],chest:[...]}}
function invFromSpec(spec){INV={eq:{},g:{back:[],chest:[]},n:1,ver:1};const left=[];
  for(const s of SLOTS)if(isCont((spec.eq||{})[s.s]||'')&&s.acc.includes(spec.eq[s.s]))INV.eq[s.s]=mkIt(spec.eq[s.s]);
  for(const s of SLOTS){const k=(spec.eq||{})[s.s];if(k&&!isCont(k)&&s.acc.includes(k)&&ITEMS.some(i=>i.k===k))INV.eq[s.s]=mkIt(k)}
  for(const s of ['back','chest'])for(const [k,x,y,rot] of ((spec.g||{})[s]||[])){if(!ISZ[k]||isCont(k))continue;const it=mkIt(k);if(rot)[it.w,it.h]=[it.h,it.w];if(!putAt(s,it,x|0,y|0))left.push(it)}
  for(const it of left)autoPut(it);return INV}
function invSpec(){const sp={eq:{},g:{back:[],chest:[]}};for(const s of SLOTS)sp.eq[s.s]=INV.eq[s.s]?INV.eq[s.s].k:null;
  for(const s of ['back','chest'])sp.g[s]=INV.g[s].filter(it=>it.lost==null).map(it=>[it.k,it.x,it.y,(ISZ[it.k]||[1,1])[0]!==it.w?1:0]);return sp}
/* ---- 数字キー（すぐ使う物の列）：1〜8 は ITEMS の順（1 ロープ … 8 食料）。I を開かなくても使える ----
   体につけている物とチョッキの物は、すぐ使える。リュックの中の物は、取り出すのに QUICK.pack 秒かかり、その間は立ち止まる */
const QUICK={pack:1.2};
const QNAME={rope:'ロープ',axe:'ピッケル',pole:'ストック',cramp:'アイゼン',oxy:'酸素',lamp:'ライト',rain:'雨具',food:'食料'};
// その種類の物を1つ選ぶ（体につけた物 → チョッキ → リュックの順）
function quickItem(k){const a=allIt().filter(o=>o.k===k&&o.lost==null);const r=o=>{const w=whereIt(o);return w.slot?0:w.grid==='chest'?1:2};a.sort((p,q)=>r(p)-r(q));return a[0]||null}
function quickWhere(k){const it=quickItem(k);if(!it)return null;const w=whereIt(it);return w.slot?'body':w.grid==='chest'?'vest':'pack'}
function quickUse(k){if(!S||S.dead||S.dig)return;const d=ITEMS.find(i=>i.k===k);if(!d)return;
  if(S.mode!=='walk'||T-S.gnd>.2){toast('道具は、道に立っているときに出し入れします。',1.8);return}
  const it=quickItem(k);if(!it){if(k==='food')useItem('food');else toast(d.name+'は、持ってきていません。',1.8);return}
  if(k==='food'&&S.eat){toast('いま食べているところです。食べ終わってから、次の食料を食べます。',1.8);return}
  if(whereIt(it).grid==='back'&&!S.bag){S.dig={k,it,t:0};toast(`リュックから${d.name}を出しています…（チョッキに入れておくと、すぐ出せます）`,1.6);return}
  quickDo(k,it)}
function quickDo(k,it){if(k==='food'){const f0=S.food;useItem('food');if(S.eat&&S.food===f0-1){takeOut(it);INV.ver++;INV.sv=INV.ver;invSync();toast(`食料を1つ食べています（のこり ${S.food} こ）。`,1.8)}}else useItem(k)}
function quickTick(dt){const g=S.dig;if(!g)return;g.t+=dt;if(S.mode!=='walk'||S.dead){S.dig=null;return}if(g.t>=QUICK.pack){S.dig=null;if(allIt().includes(g.it))quickDo(g.k,g.it)}}
function invDefault(carry,food){const sp={eq:{back:'pack_l',chest:'vest'},g:{}};invFromSpec(sp);
  for(const it of ITEMS)if(it.k!=='food'&&(!carry||carry[it.k]))autoPut(mkIt(it.k));for(let i=0;i<(food||0);i++)autoPut(mkIt('food'),['chest','back']);return INV}
function invInit(){if(S.inv)invFromSpec(S.inv);else invDefault(S.carry,S.food);INV.sv=INV.ver;S.invPend=null;
  if(!allIt().some(it=>it.k==='oxy'))S.oxy=0;else if(!(S.oxy>0))S.oxy=100;invSync()}
/* ---- 山の上で道具を出し入れする（数字キー・自動プレイから。リュックを開いたときのクリックも同じ） ---- */
function invToggle(k){const it=allIt().find(o=>o.k===k&&o.lost==null&&!isCont(k));const d=ITEMS.find(i=>i.k===k);if(!it||!d){toast((d?d.name:'それ')+'は、持ってきていません。',1.8);return false}
  const w=whereIt(it);
  if(w.slot){takeOut(it);if(!autoPut(it)){INV.eq[w.slot]=it;toast('リュックに空きがないので、しまえません。I でリュックを開き、捨てる物を選びます。',2.6);return false}
    toast(k==='cramp'?'アイゼンをはずしました。':k==='oxy'?'酸素ボンベを止めました。':d.name+'をしまいました。',1.8)}
  else{if(k==='oxy'&&S.oxy<=0){toast('酸素ボンベは空です。');return false}const r=equipTo(slotFor(k),it);if(r){toast(r,2);return false}
    toast(k==='cramp'?'アイゼンをつけました。凍った斜面を歩けます。土や岩の道では歩きにくくなります。':k==='oxy'?'酸素ボンベを使いはじめました。':d.slot==='hand'?d.name+'を手に持ちました。':d.name+'を使いはじめました。',2.2)}
  invSync();return true}
/* ---- 落とし物を拾う（F）・捨てる ---- */
function invPickLost(L){const it=mkIt(L.k,{lost:L.i,name:L.name});if(!autoPut(it)){S.invPend=L;return false}L.got=1;S.invPend=null;invSync();return true}
function invDrop(it){const w=whereIt(it);if(!w)return;if(w.slot&&isCont(it.k)){toast('リュックやチョッキは、山の上では捨てられません。',2);return}
  takeOut(it);INV.ver++;
  if(it.lost!=null&&C&&C.lost){const L=C.lost[it.lost];if(L){L.got=0;L.p=S.plat;L.x=CH.base.position.x+(S.face||1)*10;const p=PL[L.p];L.y=surf(p,Math.max(X0(p),Math.min(X1(p),L.x)))-2;L.at='drop'}toast(`${itName(it)}を足もとに置きました。`,2)}
  else if(it.k==='food'){S.food=Math.max(0,S.food-1);toast('食料を1つ置いていきました。',1.8)}
  else if(it.k==='cargo')toast('物資を1つ置いていきました。山小屋には届けられません。',2.4)
  else toast(`${itName(it)}を置いていきました。この山では、もう使えません。`,2.4);
  if(it.k==='food')INV.sv=INV.ver;invSync()}
/* ===== 画面（HTML）：体の絵・装備の場所・ます目。出発の準備（prep）と山の上（game）で使う ===== */
const INVCSS=`.inv{--ln:#4d5e52;display:flex;gap:14px;align-items:flex-start;font-family:"BIZ UDPGothic","BIZ UDPゴシック",sans-serif;color:#e6dfcc;background:#1c2620;border:1px solid #000;border-radius:4px;padding:12px;user-select:none;-webkit-user-select:none;touch-action:none}
.inv h4{margin:0 0 4px;font-size:13px;font-weight:bold;color:#b8c4ad;letter-spacing:.08em;border-bottom:1px solid var(--ln);padding-bottom:3px}.inv .col{display:flex;flex-direction:column;gap:6px}
.inv .body{position:relative;width:236px;height:300px;background:#243029;border:1px solid var(--ln)}
.inv .body canvas{position:absolute;left:58px;top:40px;width:120px;height:144px}
.inv .slot{position:absolute;width:56px;height:56px;border:1px solid var(--ln);background:#2b3830;display:flex;align-items:center;justify-content:center}
.inv .slot>span.l{position:absolute;top:1px;left:3px;font-size:10px;color:#9fae98}.inv .slot.ok{border-color:#b9cf7a}
.inv .grid{position:relative;background-color:#243029;background-image:linear-gradient(var(--ln) 1px,transparent 1px),linear-gradient(90deg,var(--ln) 1px,transparent 1px);border:1px solid var(--ln)}
.inv .it .qk{position:absolute;left:1px;top:1px;font:bold 11px/1 "BIZ UDPGothic",sans-serif;font-style:normal;color:#18231c;background:#efe8d6;padding:1px 3px}
.inv .it{position:absolute;box-sizing:border-box;border:1px solid #6f8274;background:#46584b;display:flex;align-items:center;justify-content:center;flex-direction:column;cursor:grab;overflow:hidden;color:#efe8d6}
.inv .it[data-k="food"]{background:#46583a}.inv .it[data-k="cargo"]{background:#5c4a33}.inv .it[data-k^="pack"],.inv .it[data-k="vest"]{background:#3c4a52}
.inv .it img,.inv .it canvas,.inv .it svg{max-width:78%;max-height:60%;pointer-events:none}.inv .it b{font-size:10px;font-weight:normal;line-height:1.1;text-align:center;pointer-events:none;padding:0 2px;color:#ddd5bf}
.inv .it.lost{background:#40391f;border-color:#b79a45}.inv .slot .it{position:relative;width:100%;height:100%;border:0}
.inv .none{color:#9fae98;font-size:13px;padding:8px;border:1px dashed var(--ln)}
.inv .zone{min-width:170px;min-height:64px;border:1px dashed #a34b45;background:#2a1c1b;color:#e08a82;font-weight:700;display:flex;align-items:center;justify-content:center;padding:6px;text-align:center}
.inv .col.wide{flex:1 1 0;min-width:0}.inv .col.wide .tip{max-width:none}
.inv .stash{display:flex;flex-direction:row;flex-wrap:wrap;gap:4px;align-items:stretch}.inv .stash .sep{width:1px;background:var(--ln);margin:2px 4px}
.inv .stash .tile{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:2px;width:92px;min-height:104px;box-sizing:border-box;text-align:center;font:inherit;font-size:12px;line-height:1.25;padding:6px 4px;border:1px solid var(--ln);border-radius:0;background:#2b3830;color:#efe8d6;cursor:pointer;box-shadow:none}
.inv .stash .tile .pic{height:46px;display:flex;align-items:center;justify-content:center}.inv .stash .tile b{font-size:12px;font-weight:bold}.inv .stash .tile small{font-size:11px;color:#b8c4ad;font-weight:normal}
.inv .stash .tile i{position:absolute;right:3px;top:2px;font-style:normal;font-weight:bold;color:#d6e89a;font-size:14px}
.inv .stash .tile.on{background:#4f5f37;border-color:#b9cf7a}.inv .stash .tile:disabled{opacity:.4}
.inv .stash .tile.food{cursor:default;width:112px}.inv .stash .pm{display:flex;align-items:center;gap:4px;margin-top:2px}.inv .stash .pm button{font:inherit;font-size:17px;font-weight:bold;width:32px;height:28px;min-height:0;padding:0;border:1px solid var(--ln);border-radius:0;background:#46584b;color:#efe8d6;cursor:pointer;box-shadow:none}.inv .stash .pm button:disabled{opacity:.4}.inv .stash .pm .fn{font-size:17px;min-width:1.3em}
.inv .stash img{width:44px;height:44px;object-fit:contain}
.inv .wbar{font-size:13px;color:#e6dfcc}.inv .wbar small{display:block;color:#b8c4ad}.inv .wbar b{font-size:18px}.inv .wg{display:block;height:7px;background:#243029;border:1px solid var(--ln);margin:4px 0}.inv .wg i{display:block;height:100%;background:#b9cf7a}.invg{position:absolute;inset:0;pointer-events:none!important;z-index:99;background:none!important;border:0!important;padding:0!important}.inv .ghost{position:absolute;pointer-events:none;opacity:.85;z-index:99}.inv .tip{font-size:12px;color:#b8c4ad;max-width:250px}
.inv .it .rp{display:flex;align-items:center;justify-content:center;pointer-events:none}.inv .it .rp>span{flex:none;display:flex;align-items:center;justify-content:center;transform:rotate(90deg)}.inv .it .rp img,.inv .it .rp canvas{max-width:100%;max-height:100%}
.inv .it .rt{position:absolute;right:1px;top:1px;width:17px;height:17px;display:flex;align-items:center;justify-content:center;background:#18231c;color:#efe8d6;border-radius:3px;cursor:pointer}.inv .it .rt::before{content:'';position:absolute;inset:-2px -2px -14px -14px}.inv .it .rt svg{width:13px;height:13px;max-width:none;max-height:none}.inv .it .rt:hover{background:#e8792f}.inv .ghost .rt{display:none}
.inv .pv{position:absolute;box-sizing:border-box;pointer-events:none;z-index:2;border:2px solid #b9cf7a;background:rgba(185,207,122,.32)}.inv .pv.ng{border-color:#e06a5c;background:rgba(224,106,92,.32)}.inv .it.lift{opacity:.3}
.invov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(10,14,20,.45);z-index:20}
.invov>.card{box-shadow:none;background:#1c2620;color:#e6dfcc;text-align:left;border:1px solid #4d5e52;border-radius:4px;padding:10px 12px;max-width:96%;max-height:96%;overflow:auto}
.invov .hd{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px}.invov .hd b{font-size:15px;color:#efe8d6;letter-spacing:.08em}.invov .hd button{font:inherit;padding:5px 14px;border-radius:0;border:1px solid #4d5e52;background:#3a4a3f;color:#efe8d6;cursor:pointer}`;
function invCss(){if(document.getElementById('invcss'))return;const st=document.createElement('style');st.id='invcss';st.textContent=INVCSS;document.head.appendChild(st)}
const CELL=40;
// ドラッグ中は、持っている物を回す関数が入る。R キー：ドラッグ中の物か、マウスの下にある物を回す
let INVDRAG=null;
addEventListener('keydown',e=>{if(e.code!=='KeyR'||e.repeat||e.ctrlKey||e.metaKey)return;if(INVDRAG){e.preventDefault();INVDRAG();return}const d=document.querySelector('.inv .grid .it:hover');if(d&&d._turn){e.preventDefault();d._turn()}});
// 物資の絵（ひもをかけた木箱）
const CARGOPIC='<svg viewBox="0 0 48 48" width="46" height="46" style="pointer-events:none"><rect x="6" y="10" width="36" height="30" rx="2" fill="#b08a52" stroke="#4a3420" stroke-width="2"/><path d="M6 20h36M6 30h36" stroke="#8a6a3a" stroke-width="2"/><path d="M18 10v30M30 10v30" stroke="#4a3420" stroke-width="3"/></svg>';
function itIcon(it){if(it.lost!=null||LKG[it.k]){const im=typeof aimg==='function'?aimg('lost_'+it.k,0):null;if(im&&im.src)return`<img src="${im.src}" alt="">`;return`<canvas data-lostk="${it.k}" width="48" height="48"></canvas>`}
  if(it.k==='cargo')return CARGOPIC;if(CONT[it.k])return'';const n=typeof aname==='function'?aname('icon_'+it.k,0):null;if(!n)return'';const im=IMG[n];const src=im?im.src:((window.__yamaAssets||{})[n]||(window.__yamaBase?window.__yamaBase+'assets/'+n+'.webp':''));return src?`<img src="${src}" alt="">`:''}
// 回す矢印
const TURNPIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 13a7.5 7.5 0 1 1-2.6-6.2"/><path d="M17.5 1.8v5.4h-5.4"/></svg>';
// ます目の中の絵：物の向きに合わせて 90 度回す（水筒の絵だけは、もとが横長）
function itPic(it,inSlot){const h=itIcon(it);if(!h||inSlot||!canTurn(it)||isTurned(it)===(it.k==='bottle'))return h;
  const bw=Math.round(it.w*CELL*(it.w>it.h?.62:.78)),bh=Math.round(it.w>it.h?it.h*CELL-17:it.h*CELL*.6);return`<span class="rp" style="width:${bw}px;height:${bh}px"><span style="width:${bh}px;height:${bw}px">${h}</span></span>`}
function itHtml(it,inSlot){const st=inSlot?'':`left:${it.x*CELL+1}px;top:${it.y*CELL+1}px;width:${it.w*CELL-2}px;height:${it.h*CELL-2}px;`;
  return`<div class="it${it.lost!=null?' lost':''}" data-k="${it.k}" data-id="${it.id}" style="${st}">${itPic(it,inSlot)}${it.lost==null&&QNAME[it.k]?`<i class="qk">${ITEMS.findIndex(i=>i.k===it.k)+1}</i>`:''}<b>${invEsc(itName(it))}${it.k==='oxy'&&S&&S.mode?' '+Math.round(S.oxy)+'%':''}</b>${!inSlot&&canTurn(it)?`<span class="rt" title="回す（R）">${TURNPIC}</span>`:''}</div>`}
// 体の絵（アバターの正面の部品を重ねる。なければ、かんたんな形）
function bodyPic(cv){const x=cv.getContext('2d');x.clearRect(0,0,cv.width,cv.height);const F=RIG&&RIG.front;
  if(F&&F.body){for(const k of ['legL','legR','body','armL','armR','head'])if(F[k])x.drawImage(F[k],0,0,cv.width,cv.height);return}
  x.fillStyle='#8d8676';x.beginPath();x.arc(60,28,18,0,7);x.fill();x.fillRect(38,50,44,52);x.fillRect(42,102,14,38);x.fillRect(64,102,14,38);x.fillRect(24,52,12,44);x.fillRect(84,52,12,44)}
const SLOTPOS={head:[90,2],face:[164,40],hand:[8,110],body:[164,110],feet:[90,236],chest:[8,40],back:[164,180]};
/* 持ち物の画面を el の中に作る。opt.mode＝'prep'（準備：右に「置き場」）か 'game'（山の上：「捨てる」と「足もと」）。opt.onChange＝変わったときに呼ぶ */
function invPanel(el,opt){invCss();opt=opt||{};const game=opt.mode==='game';
  const draw=()=>{const TURNHOW=INM.touch?'2本目の指で画面にふれる':'R キーか右クリック';const w=allIt().reduce((a,it)=>a+itKg(it),0),gb=gridCont('back'),gc=gridCont('chest'),pend=game&&S&&S.invPend;
    const grid=(s,G)=>G?`<div class="grid" data-grid="${s}" style="width:${G.w*CELL+4}px;height:${G.h*CELL+4}px;background-size:${CELL}px ${CELL}px;background-position:1px 1px">${INV.g[s].map(it=>itHtml(it)).join('')}</div>`:`<div class="none">${s==='back'?'背中にリュックをつけると、ここに物を入れられます。':'胸にチョッキをつけると、ここに物を入れられます。'}</div>`;
    el.innerHTML=`<div class="inv">
      <div class="col"><h4>体（装備）</h4><div class="body">${typeof figTick==='function'?'<canvas data-fig="me" data-h=".9" width="240" height="360" style="left:58px;top:54px;width:120px;height:180px;max-width:none"></canvas>':'<canvas width="200" height="240"></canvas>'}${SLOTS.map(q=>{const p=SLOTPOS[q.s],it=INV.eq[q.s];return`<div class="slot" data-slot="${q.s}" style="left:${p[0]}px;top:${p[1]}px"><span class="l">${q.name}</span>${it?itHtml(it,1):''}</div>`}).join('')}</div>
        <div class="wbar">重さ <b>${Math.round(w*10)/10}</b> kg<i class="wg"><i style="width:${Math.min(100,w/PACK.cap*62)}%"></i></i><small>重いほど、スタミナが早く減ります</small></div></div>
      <div class="col"><h4>${gb?invEsc(gb.name)+'　'+gb.sub:'リュック'}</h4>${grid('back',gb)}<h4>${gc?invEsc(gc.name):'チョッキ'}</h4>${grid('chest',gc)}</div>
      <div class="col${game?'':' wide'}">${game?`${pend?`<h4>足もとの落とし物</h4><div class="grid" data-pend="1" style="width:${(ISZ[pend.k]||[1,1])[0]*CELL+4}px;height:${(ISZ[pend.k]||[1,1])[1]*CELL+4}px">${itHtml(mkIt(pend.k,{id:'p',lost:pend.i,name:pend.name}))}</div><p class="tip">空いている所へドラッグして入れます。空きがないときは、ほかの物を「捨てる」へ動かします。</p>`:''}
        <h4>捨てる</h4><div class="zone" data-trash="1">ここへドラッグすると、その場に置いていきます</div>
        <p class="tip">クリック（タップ）：道具をつける・はずす、食料を食べる<br>ドラッグ：好きな所へ動かす<br>右上の矢印：回して、横向き・たて向きをかえる。ドラッグ中は ${TURNHOW}<br>左上の数字：そのキーで使える（リュックの物は、出すのに少し時間がかかる）</p>`
        :`<h4>置き場（押すと入り、もう一度押すと出る）</h4><div class="stash">${(opt.stash||[]).map(s=>s.html).join('')}</div><p class="tip">入れた物は、ドラッグで場所を変えたり、体につけたりできます。右上の矢印を押すと、回して横向きにできます（ドラッグ中は ${TURNHOW}）。左の「体」につけた物は、出発したときから使えます。</p>`}</div></div>`;
    const bc=el.querySelector('.body canvas');if(bc){if(bc.dataset.fig)figTick(performance.now()+99);else bodyPic(bc)}
    el.querySelectorAll('canvas[data-lostk]').forEach(c=>{const g0=G;try{G=c.getContext('2d');G.setTransform(2.6,0,0,2.6,24,24);drawLostItem(c.dataset.lostk,0,0)}finally{G=g0}});
    el.querySelectorAll('[data-sk]').forEach(b=>b.onclick=()=>{opt.onStash&&opt.onStash(b.dataset.sk,+(b.dataset.sd||0));draw();opt.onChange&&opt.onChange()});
    el.querySelectorAll('.it').forEach(d=>{d.addEventListener('pointerdown',e=>drag(e,d));d.addEventListener('contextmenu',e=>e.preventDefault());d._turn=()=>turn(find(d.dataset.id))})};
  const find=id=>id==='p'?'pend':allIt().find(o=>String(o.id)===String(id));
  function turn(it){if(!it||it==='pend'||!whereIt(it)||!whereIt(it).grid||!canTurn(it))return;done(turnIt(it)?'':'回した向きで入る場所が、空いていません。')}
  // ます目の上のどこに入るか（ドラッグ中の色と、放したときの両方で使う）。そのままの向きで入らないときは、回した向きもためす
  function aim(o,f,px,py){const t=document.elementFromPoint(px,py),z=t&&t.closest('[data-grid]');if(!z||!z.dataset.grid)return null;const s=z.dataset.grid,G=gridCont(s),b=z.getBoundingClientRect(),K=invK();if(!G)return null;
    const at=(w,h,ox,oy)=>{const w0=o.w,h0=o.h,x=Math.max(0,Math.min(G.w-w,Math.round(((px-b.left)/K-ox-2)/CELL))),y=Math.max(0,Math.min(G.h-h,Math.round(((py-b.top)/K-oy-2)/CELL)));[o.w,o.h]=[w,h];const ok=fits(s,o,x,y);[o.w,o.h]=[w0,h0];return{z,s,x,y,w,h,ok}};
    const p=at(f.w,f.h,f.ox,f.oy);if(p.ok||f.w===f.h)return p;const q=at(f.h,f.w,f.oy,f.ox);return q.ok?q:p}
  function drag(e,d){e.preventDefault();e.stopPropagation();const it=find(d.dataset.id);if(!it)return;if(opt.onMsg)opt.onMsg('');if(e.button===2){turn(it);return}if(INVDRAG)return;
    const o=real(it),K=invK(),LY=invHost(),r=d.getBoundingClientRect(),inG=!!d.closest('.grid'),pid=e.pointerId,sx=e.clientX,sy=e.clientY,onTurn=!!e.target.closest('.rt');
    // f＝手に持っている向きと、つかんだ所（ox・oy は、物の左上から指までの長さ）
    const f={w:o.w,h:o.h};f.ox=inG?(sx-r.left)/K:f.w*CELL/2;f.oy=inG?(sy-r.top)/K:f.h*CELL/2;let gh=null,gw=null,pv=null,moved=false,lx=sx,ly=sy;
    const ghost=()=>{gw.innerHTML=itHtml(Object.assign({},o,{w:f.w,h:f.h,x:0,y:0}));gh=gw.firstElementChild;gh.classList.add('ghost')};
    const paint=()=>{const q=LY.getBoundingClientRect();gh.style.left=(lx-q.left)/K-f.ox+'px';gh.style.top=(ly-q.top)/K-f.oy+'px';if(pv)pv.remove();pv=null;if(isCont(o.k))return;const a=aim(o,f,lx,ly);if(!a)return;
      pv=document.createElement('div');pv.className='pv'+(a.ok?'':' ng');pv.style.cssText=`left:${a.x*CELL+1}px;top:${a.y*CELL+1}px;width:${a.w*CELL-1}px;height:${a.h*CELL-1}px`;a.z.appendChild(pv)};
    const flip=()=>{if(!moved||!canTurn(o))return;[f.w,f.h]=[f.h,f.w];[f.ox,f.oy]=[f.oy,f.ox];ghost();paint()};
    const mv=ev=>{if(ev.pointerId!==pid)return;if(ev.button===2&&ev.buttons&2){flip();return}lx=ev.clientX;ly=ev.clientY;if(!moved&&Math.hypot(lx-sx,ly-sy)<6)return;if(!moved){moved=true;gw=document.createElement('div');gw.className='inv invg';LY.appendChild(gw);ghost();d.classList.add('lift')}paint()};
    const two=ev=>{if(ev.pointerId!==pid){ev.preventDefault();ev.stopPropagation();flip()}},menu=ev=>ev.preventDefault();
    const end=()=>{INVDRAG=null;removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',no);removeEventListener('pointerdown',two,true);setTimeout(()=>removeEventListener('contextmenu',menu,true),60);if(gw)gw.remove();if(pv)pv.remove();d.classList.remove('lift')};
    const no=ev=>{if(ev.pointerId===pid){end();if(moved)done()}};
    const up=ev=>{if(ev.pointerId!==pid)return;end();if(!moved){if(onTurn)turn(it);else click(it);return}drop(it,o,f,ev.clientX,ev.clientY)};
    INVDRAG=flip;addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',no);addEventListener('pointerdown',two,true);addEventListener('contextmenu',menu,true)}
  function real(it){if(it!=='pend')return it;const L=S.invPend;return mkIt(L.k,{lost:L.i,name:L.name})}
  function done(msg){if(msg){if(opt.onMsg)opt.onMsg(msg);else toast(msg,2.6)}if(game)invSync();draw();opt.onChange&&opt.onChange()}
  function click(it){if(it==='pend'){const L=S.invPend;if(invPickLost(L))lostGot(L);else toast('空いている所がありません。ほかの物を「捨てる」へ動かします。',2.4);done();return}
    if(game){if(it.k==='food'){// クリックした食料をます目から消して、食べたことがわかるようにする
        if(S.eat){done('いま食べているところです。食べ終わってから、次の食料を食べます。');return}
        const f0=S.food;if(typeof useItem==='function')useItem('food');S.bag=true;
        if(S.eat&&S.food===f0-1){takeOut(it);INV.ver++;INV.sv=INV.ver;invSync();done(`食料を1つ食べています（のこり ${S.food} こ）。食べ終わると、スタミナがもどります。`)}else done();return}if(it.lost!=null){done(`${itName(it)}：だれかの落とし物です。下山したら届けます。`);return}if(it.k==='cargo'){done('山小屋へ届ける物資です。山小屋に着くと、わたせます。');return}if(isCont(it.k)){done();return}invToggle(it.k);done();return}
    if(opt.onClickIt)opt.onClickIt(it);done()}
  function drop(it,o,f,px,py){const t=document.elementFromPoint(px,py);const z=t&&t.closest('[data-grid],[data-slot],[data-trash],.stash');if(!z){done();return}
    if(z.dataset.trash){if(it!=='pend')invDrop(it);done();return}
    if(z.classList.contains('stash')){if(!game&&it!=='pend'){opt.onUnstash&&opt.onUnstash(it)}done();return}
    const L=it==='pend'?S.invPend:null;
    if(z.dataset.slot){if(L){done('落とし物は、ます目に入れます。');return}if(game&&isCont(o.k)){done('リュックやチョッキは、出発の前に選びます。');return}const r=equipTo(z.dataset.slot,o);if(r&&typeof r==='string'){done(r);return}if(r&&r.left&&r.left.length){opt.onLeft&&opt.onLeft(r.left)}if(r&&r.old&&!game)opt.onLeft&&opt.onLeft([r.old]);done();return}
    if(isCont(o.k)){done('入れ物は、体につけたまま使います。');return}
    const fromSlot=whereIt(o)&&whereIt(o).slot,a=aim(o,f,px,py);if(!a||!a.ok){done('そこには入りません。');return}
    o.w=a.w;o.h=a.h;putAt(a.s,o,a.x,a.y);
    if(L){L.got=1;S.invPend=null;lostGot(L)}
    if(fromSlot&&game)toast(`${itName(o)}をしまいました。`,1.6);done()}
  draw();return{draw}}
// 山の上で開くリュックの画面（I）。S.bag が true の間だけ出す
let INVOV=null;
// 画面（#lay）は窓に合わせて拡大・縮小しているので、ドラッグの位置はその割合でわる
const invK=()=>typeof STG!=='undefined'?STG.k:1,invHost=()=>document.getElementById('lay')||cv.parentElement;
function invOverlay(){const host=(typeof cv!=='undefined'&&cv)?invHost():null;if(!host)return;const want=!!(S&&S.bag&&!S.dead);
  if(!want){if(INVOV){INVOV.el.remove();INVOV=null}return}
  if(!INVOV){invCss();const el=document.createElement('div');el.className='invov';el.innerHTML='<div class="card"><div class="hd"><b>リュック（I で閉じる）</b><button type="button">閉じる</button></div><div class="pn"></div></div>';
    host.appendChild(el);el.querySelector('.hd button').onclick=()=>{S.bag=false};el.addEventListener('pointerdown',e=>{if(e.target===el)S.bag=false});
    INVOV={el,ver:-1,pend:null};INVOV.p=invPanel(el.querySelector('.pn'),{mode:'game'})}
  if(INVOV.ver!==INV.ver||INVOV.pend!==S.invPend){INVOV.ver=INV.ver;INVOV.pend=S.invPend;INVOV.p.draw()}}

/* ===== 音 =====
   assets/snd/ の mp3 を Web Audio で鳴らす。環境音（風・雨・吹雪・足音・呼吸）は、ようすに合わせて大きさを変えながらくり返す。
   音は、最初に画面を押した（キーを押した）あとに鳴りはじめる（ブラウザの決まり）。M キーで、音のあり・なしを切りかえる。 */
const SNDLIST={wind:['wind_1','wind_2','wind_3','wind_4'],rain:['rain_1'],blizzard:['blizzard_1'],breath:['breath_1','breath_2'],step:['step_1'],cramp:['cramp_1'],
  climb:['climb_1','climb_2','climb_3','climb_4'],rope:['rope_1','rope_2','rope_3'],axe:['axe_1'],rockfall:['rockfall_1'],avalanche:['avalanche_1'],slide:['slide_1'],scream:['scream_1']};
// 大きさ（0〜1）。先生が変えるときは、ここの数だけを変える
const SNDVOL={master:.8,wind:.55,rain:.45,blizzard:.6,breath:.3,step:.35,cramp:.4,climb:.5,rope:.5,axe:.7,rockfall:.8,avalanche:.85,slide:.7,scream:.6};
const SND={on:true,ctx:null,out:null,buf:{},loops:{},pick:{}};window.__snd=SND;   // 試験で読む
try{SND.on=localStorage.getItem('trailSound')!=='0'}catch(e){}
function sndBase(){return window.__yamaSndBase||(window.__yamaBase?window.__yamaBase+'assets/snd/':null)}
function sndInit(){if(SND.ctx){if(SND.ctx.state==='suspended')SND.ctx.resume().catch(()=>{});return}const base=sndBase();if(!base)return;
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;try{SND.ctx=new AC()}catch(e){return}
  SND.out=SND.ctx.createGain();SND.out.gain.value=SND.on?SNDVOL.master:0;SND.out.connect(SND.ctx.destination);
  for(const k in SNDLIST)for(const n of SNDLIST[k])fetch(base+n+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject(r.status)).then(a=>SND.ctx.decodeAudioData(a)).then(b=>{SND.buf[n]=b}).catch(()=>{})}
function sndToggle(){SND.on=!SND.on;try{localStorage.setItem('trailSound',SND.on?'1':'0')}catch(e){}if(SND.out)SND.out.gain.setTargetAtTime(SND.on?SNDVOL.master:0,SND.ctx.currentTime,.05);
  if(typeof toast==='function')toast(SND.on?'音を出します（M で切りかえ）。':'音を消しました（M で切りかえ）。',1.6);sndInit()}
function sndBuf(kind,i){const L=(SNDLIST[kind]||[]).filter(n=>SND.buf[n]);if(!L.length)return null;return SND.buf[L[(i==null?Math.floor(Math.random()*L.length):i)%L.length]]}
// 1回だけ鳴らす
function sndPlay(kind,vol,rate){if(!SND.ctx||!SND.on)return;const b=sndBuf(kind);if(!b)return;const s=SND.ctx.createBufferSource(),g=SND.ctx.createGain();
  s.buffer=b;s.playbackRate.value=rate||(.94+Math.random()*.12);g.gain.value=(SNDVOL[kind]||.5)*(vol==null?1:vol);s.connect(g);g.connect(SND.out);s.start()}
// くり返す音の大きさを決める（0 で止まっていく）
function sndLoop(kind,vol,rate){if(!SND.ctx)return;let L=SND.loops[kind];const t=SND.ctx.currentTime,v=(SNDVOL[kind]||.5)*Math.max(0,vol);
  if(!L){if(v<.002)return;const b=sndBuf(kind,SND.pick[kind]);if(!b)return;const s=SND.ctx.createBufferSource(),g=SND.ctx.createGain();s.buffer=b;s.loop=true;
    s.loopStart=.03;s.loopEnd=b.duration-.03;g.gain.value=0;s.connect(g);g.connect(SND.out);s.start(0,Math.random()*b.duration*.8);L=SND.loops[kind]={s,g,off:0}}
  L.g.gain.setTargetAtTime(v,t,.25);if(rate)L.s.playbackRate.setTargetAtTime(rate,t,.1);
  if(v<.002){L.off+=1;if(L.off>120){try{L.s.stop()}catch(e){}delete SND.loops[kind]}}else L.off=0}
function sndStopAll(){for(const k in SND.loops){const L=SND.loops[k];try{L.g.gain.setTargetAtTime(0,SND.ctx.currentTime,.3);L.s.stop(SND.ctx.currentTime+1.2)}catch(e){}delete SND.loops[k]}}
// 山を登りはじめるときに、くり返す音（風など）の種類を選びなおす
function sndNewClimb(){sndStopAll();for(const k in SNDLIST)SND.pick[k]=Math.floor(Math.random()*SNDLIST[k].length)}
// 1こまごとに、ようすに合わせて環境音の大きさを変える
function sndTick(){if(!SND.ctx)return;if(!S||!C){for(const k in SND.loops)sndLoop(k,0);return}
  const play=!S.dead&&S.state!=='done',calm=S.state&&S.state!=='run'&&S.state!=='fall'?.45:1,b=CH&&CH.base;
  const hi=b?Math.max(0,Math.min(1,-b.position.y/C.H)):0,wv=Math.abs(WIND.v||0);
  sndLoop('wind',play?Math.min(1,(LV.wind||0)*(.35+.65*wv)+(S.burst?.35:0))*(.6+.4*hi)*calm:0);
  sndLoop('rain',play&&LV.rain?LV.rain*calm:0);
  sndLoop('blizzard',play&&LV.blizzard?(.4+.6*hi)*calm:0);
  sndLoop('breath',play&&S.eq&&S.eq.oxy?calm:0);
  const walk=play&&S.state==='run'&&S.mode==='walk'&&b&&T-S.gnd<.15&&Math.abs(b.velocity.x)>.35,sp=b?Math.min(1.5,Math.max(.7,Math.abs(b.velocity.x)/2.1)):1;
  const cr=S.eq&&S.eq.feet==='cramp';sndLoop('step',walk&&!cr?1:0,sp);sndLoop('cramp',walk&&cr?1:0,sp)}

/* ===== 登山者の体と動き（バトルシップコマンダーの士官と同じ体のかき方・歩き方） =====
   体の座標：足もとの中央が (0,0)、上が負、高さ 120（PS をかけると山の世界の大きさ）。肩 −50、腰 −20、頭の中心 −80。
   頭と胴はソーシャルトレイルのアバターの絵を使い、手足は関節から毎こまかく（黒いふちの線）。
   bdPose() が「いまの状態の姿」を決め、bdSolve() が関節の位置にし、前の姿からなめらかにつないで bdPaint() がかく。
   姿の書き方：手 hA・hB と足 fA・fB は、進む向きの側が A、反対の側が B。x は進む向きが正。
   sw＝棒のまま付け根から振る手足の角度 [脚A,脚B,腕A,腕B]、bob＝上下のゆれ、crouch＝しゃがみ（0〜1）、lean＝前への傾き、tilt＝首の傾き */
const BINK='rgba(18,22,28,.94)',BD={arm:[10.5,10],leg:[10,9.5],sh:-49,hip:-20,head:-80,k:2.5};
// 歩き・走りの大きさ（先生が「完璧でした」とした士官の歩き方の数。w＝足の速さ、leg・arm＝振る角度、bob＝上下のゆれ）
const BSTEP={w:11,leg:.75,arm:.7,bob:3,lean:0},BRUN={w:15,leg:.95,arm:.95,bob:4.5,lean:.12};
const bEase=u=>u<=0?0:u>=1?1:u<.5?2*u*u:1-2*(1-u)*(1-u),bLerp=(a,b,u)=>a+(b-a)*u,bClamp=(v,a,b)=>v<a?a:v>b?b:v;
// 区間ごとのなめらかな動き。K＝[[時刻, 値または[x,y]], …]
function bKey(K,u){if(u<=K[0][0])return K[0][1];for(let i=0;i<K.length-1;i++){const [t0,v0]=K[i],[t1,v1]=K[i+1];if(u<=t1){const e=bEase((u-t0)/Math.max(1e-6,t1-t0));return Array.isArray(v0)?[bLerp(v0[0],v1[0],e),bLerp(v0[1],v1[1],e)]:bLerp(v0,v1,e)}}return K[K.length-1][1]}
// 2本の骨：付け根 a から目標 t へ。届かないときは st 倍までのばす（岩をつかむ腕）。bend＝曲がる向き
function bIK(ax,ay,tx,ty,l1,l2,bend,st){let dx=tx-ax,dy=ty-ay,d=Math.hypot(dx,dy)||.001;if(d>l1+l2&&st>1){const k=Math.min(st,d/(l1+l2)+.001);l1*=k;l2*=k}const mx=l1+l2-.01;if(d>mx){dx*=mx/d;dy*=mx/d;d=mx}
  const a=Math.atan2(dy,dx),c=bClamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1),e=a+bend*Math.acos(c);return[ax+Math.cos(e)*l1,ay+Math.sin(e)*l1,ax+dx,ay+dy]}

/* ---- 頭と胴の絵：黒いふちをつけ、横へ少し回した形もあらかじめ作っておく ---- */
// 回し方（正面の絵を、まん中ほど大きく横へずらす）：[動かないはしまでの半分のはば, まん中のずらし]
const BTURN={head:[[31,0],[31,6.5],[31,11.5]],body:[[31,0],[31,4.5],[31,8]]};
let BPC={};
function bdReset(){BPC={}}
function bdFwd(part,tn,v){const q=BTURN[part][Math.abs(tn)],R=q[0],D=q[1]*Math.sign(tn);return Math.abs(v)<R?v+D*(1-v*v/(R*R)):v}
function bdPart(view,part,tn,rain){const im=RIG[view]&&RIG[view][part];if(!im)return null;if(view==='back')tn=0;const key=view+part+tn+(rain?'r':'')+(DIRTK?DIRTK.k:'');const hit=BPC[key];if(hit&&hit.im===im)return hit.c;
  if(DIRTK){const c=dirtTex(bdPartRaw(view,part,tn,rain),DIRTK.k);BPC[key]={im,c};return c}
  const c=bdPartRaw(view,part,tn,rain);BPC[key]={im,c};return c}
const RAINC='#2f7fae';
function bdPartRaw(view,part,tn,rain){const im=RIG[view][part],k=BD.k,W=100*k,H=126*k,mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c};
  let s=mk(),x=s.getContext('2d');x.drawImage(im,0,3*k,100*k,120*k);
  if(rain&&part==='body'){x.globalCompositeOperation='source-atop';x.fillStyle=RAINC;x.globalAlpha=view==='back'?.3:.93;x.fillRect(0,0,W,H);x.globalAlpha=1;if(view==='front'){x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=1.6*k;x.beginPath();x.moveTo(50*k,60*k);x.lineTo(50*k,104*k);x.stroke()}x.globalCompositeOperation='source-over'}
  if(tn&&view==='front'){const t=mk(),y=t.getContext('2d'),[R,D0]=BTURN[part][Math.abs(tn)],D=D0*Math.sign(tn),a=D/(R*R);
    for(let px=0;px<W;px++){const u=(px+.5)/k-50;let v=u;if(Math.abs(u)<R)v=(1-Math.sqrt(Math.max(0,1-4*a*(u-D))))/(2*a);y.drawImage(s,Math.max(0,Math.min(W-1,(v+50)*k-.5)),0,1,H,px,0,1,H)}s=t}
  // ふち
  const o=mk(),z=o.getContext('2d'),q=mk(),w=q.getContext('2d');w.drawImage(s,0,0);w.globalCompositeOperation='source-in';w.fillStyle='#14181e';w.fillRect(0,0,W,H);
  for(let i=0;i<14;i++){const g2=i*Math.PI/7;z.drawImage(q,Math.cos(g2)*1.35*k,Math.sin(g2)*1.35*k)}z.drawImage(s,0,0);return o}
const BSKIN={c:null,im:null};
// 肌の色・手の色（アバターの絵の文字から読む）
function bdSkin(){if(BSKIN.im!==RIGD){BSKIN.im=RIGD;const h=String(RIGD&&RIGD.front&&RIGD.front.head||''),m=h.match(/<circle[^>]*r="23"[^>]*fill="(#[0-9a-fA-F]{3,6})"/);BSKIN.c=m?m[1]:'#f6d2b3'}return BSKIN.c}
const BSHC={};function bdShade(c,k){const key=c+k;if(BSHC[key])return BSHC[key];let h=String(c).replace('#','');if(h.length===3)h=h.split('').map(v=>v+v).join('');const n=parseInt(h,16);if(isNaN(n))return c;const f=v=>Math.max(0,Math.min(255,Math.round(v*k)));return BSHC[key]=`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`}

/* ---- 姿 → 関節 ---- */
function bdSolve(st){const d=st.d||1,back=st.f==='B',cr=st.crouch||0,lean=(st.lean||0)*d,hipX=(st.hipX||0)*d,hipY=BD.hip+cr*9+(st.sit||0)*12,s=st.str||1,sn=Math.sin(lean),cs=Math.cos(lean);
  const rot=(px,py)=>{const dx=px-hipX,dy=py-BD.hip;return[hipX+dx*cs-dy*sn,hipY+dx*sn+dy*cs]};
  const P={d,back,hipX,hipY,lean,tilt:(st.tilt||0)*d,bob:st.bob||0,head:rot((st.headX||0)*d,BD.head+(st.headY||0))},sw=st.sw;
  // 画面の右側（r）と左側（l）の手足。A＝進む向きの側
  const A=d>0?'r':'l',B=d>0?'l':'r',shx={r:16,l:-16},lgx={r:7,l:-7};
  const leg=(side,ft,a,i)=>{const hx=hipX+lgx[side],y0=hipY-1;if(ft){const fx=ft[0]*d,fy=ft[1]-3+(st.slope?bClamp(fx*st.slope,-7,7):0),D=Math.hypot(fx-hx,fy-hipY),L=Math.min(19.5,D+4.5*bClamp((16.5-D)/6,0,1)+.15)/19.5,k=bIK(hx,hipY,fx,fy,BD.leg[0]*L,BD.leg[1]*L,ft[2]!=null?ft[2]*d:(side==='r'?-1:1),st.sit?1.4:1.25);k.push(ft[3]!=null?ft[3]*d:Math.atan(st.slope||0)*(ft[1]>-3?1:.3));return k}
    const c=-Math.sin(a),n=Math.cos(a),dy=st.slope?bClamp(c*17*st.slope,-5,5):0,fx=hx+c*17,fy=y0+n*17+dy;return[(hx+fx)/2,(y0+fy)/2,fx,fy,a+Math.atan(st.slope||0)*.6]};
  const arm=(side,h,a)=>{const [ax,ay]=rot(shx[side],BD.sh);if(h){const k=bIK(ax,ay,h[2]==='w'?h[0]:h[0]*d,h[1],BD.arm[0],BD.arm[1],(h[3]!=null?h[3]:side==='r'?1:-1),h[2]==='w'?2.2:st.str||1.35);k.push(ax,ay);return k}
    const b=a-Math.sign(shx[side])*.34,hx=ax-Math.sin(b)*18,hy=ay+Math.cos(b)*18;return[(ax+hx)/2,(ay+hy)/2,hx,hy,ax,ay]};
  // 腕と脚を振る向き：士官の歩きと同じ（脚A と 腕A が反対に動く）
  P['L'+A]=leg(A,st.fA,sw?sw[0]*d:0);P['L'+B]=leg(B,st.fB,sw?sw[1]*d:0);P['A'+A]=arm(A,st.hA,sw?sw[2]*d:0);P['A'+B]=arm(B,st.hB,sw?sw[3]*d:0);return P}
function bdMix(p,q,u){const o=Object.assign({},q);for(const k of ['hipX','hipY','lean','tilt','bob'])o[k]=bLerp(p[k],q[k],u);for(const k of ['head','Lr','Ll','Ar','Al'])o[k]=q[k].map((v,i)=>bLerp(p[k][i],v,u));return o}

/* ---- かく ---- */
function bdLine(k,w,col,x0,y0){G.strokeStyle=col;G.lineWidth=w;G.beginPath();G.moveTo(x0,y0);G.lineTo(k[0],k[1]);G.lineTo(k[2],k[3]);G.stroke()}
function bdLeg(P,s,o){const k=P['L'+s],hx=P.hipX+(s==='r'?7:-7),hy=P.hipY-1,dk=DIRTK;if(dk){bdLine(k,10,dk.col,hx,hy);G.fillStyle=dk.col;G.save();G.translate(k[2],k[3]);G.rotate(k[4]);G.beginPath();G.roundRect(-8,-1,16,7,3);G.fill();G.restore();return}
  bdLine(k,13,BINK,hx,hy);bdLine(k,10,o.leg,hx,hy);G.save();G.translate(k[2],k[3]);G.rotate(k[4]);const t=(o.tn||0)*1.5;
  G.fillStyle=BINK;G.beginPath();G.roundRect(-9.4+t,-2.4,18.8,9.8,4);G.fill();G.fillStyle=o.boot;G.beginPath();G.roundRect(-8+t,-1,16,7,3);G.fill();G.fillStyle='rgba(255,255,255,.22)';G.fillRect(-6+t,-.2,9,1.6);G.fillStyle='rgba(0,0,0,.4)';G.fillRect(-8+t,4.4,16,1.6);
  if(o.cramp){G.fillStyle='#aeb8c0';G.strokeStyle=BINK;G.lineWidth=.8;G.beginPath();for(let i=0;i<4;i++){const x=-7+t+i*4;G.moveTo(x,6);G.lineTo(x+1.6,9.6);G.lineTo(x+3.2,6)}G.fill();G.stroke();G.strokeStyle='#d0483a';G.lineWidth=1.8;G.beginPath();G.moveTo(-6+t,2);G.lineTo(6+t,2);G.stroke()}G.restore()}
function bdArm(P,s,o,hand){const k=P['A'+s],dk=DIRTK;if(dk){bdLine(k,8,dk.col,k[4],k[5]);return}
  bdLine(k,11.5,BINK,k[4],k[5]);bdLine(k,8,o.arm,k[4],k[5]);
  if(hand!==false){G.fillStyle=o.hand;G.strokeStyle=BINK;G.lineWidth=1.8;G.beginPath();G.arc(k[2],k[3],5.6,0,7);G.fill();G.stroke()}}
function bdImg(view,part,tn,rain){const c=bdPart(view,part,tn,rain);if(c)G.drawImage(c,-50,-121,100,126)}   // 絵の y＝118 が足もと
function bdFace(o,tn){const fx=v=>bdFwd('head',tn,v),sk=bdSkin();
  if(o.blink){for(const e of [-8,8]){const x=fx(e*.95);G.fillStyle=sk;G.beginPath();G.ellipse(x,2.4,5.2,5.2,0,0,7);G.fill();G.strokeStyle='#1c252c';G.lineWidth=2.1;G.lineCap='round';G.beginPath();if(o.blink===2){G.moveTo(x-3.4,.4);G.lineTo(x+1.6*Math.sign(-e),2.8);G.moveTo(x-3.4,5);G.lineTo(x+1.6*Math.sign(-e),2.8);G.moveTo(x+3.4,.4);G.lineTo(x+1.6*Math.sign(-e),2.8);G.moveTo(x+3.4,5);G.lineTo(x+1.6*Math.sign(-e),2.8)}else{G.moveTo(x-3.6,2.4);G.quadraticCurveTo(x,o.blink===3?-.6:4.8,x+3.6,2.4)}G.stroke()}}
  if(o.mouth){const x=fx(0);G.fillStyle=sk;G.beginPath();G.ellipse(x,13,7.6,3.6,0,0,7);G.fill();const r={o:[2.6,2.8],O:[4,5],pant:[3.4,1.8+Math.abs(Math.sin(T*7))*2.2],chew:[2.6,1+Math.abs(Math.sin(T*13))*1.6]}[o.mouth];
    if(r){G.fillStyle='#5a1c1c';G.strokeStyle='#1c252c';G.lineWidth=1.6;G.beginPath();G.ellipse(x,13,r[0],r[1],0,0,7);G.fill();G.stroke()}else if(o.mouth==='smile'){G.strokeStyle='#1c252c';G.fillStyle='#7a2424';G.lineWidth=2;G.beginPath();G.moveTo(x-6,11);G.quadraticCurveTo(x,19,x+6,11);G.closePath();G.fill();G.stroke()}}
  if(o.sweat){const y=(T*1.6%1);G.fillStyle='rgba(150,210,245,.95)';G.strokeStyle='rgba(40,90,130,.8)';G.lineWidth=.8;for(const [sx,q] of [[19,0],[-20,.5]]){const v=(y+q)%1;G.globalAlpha=1-v;G.beginPath();G.moveTo(sx,-8+v*16);G.quadraticCurveTo(sx+3.4,-3+v*16,sx,-1+v*16);G.quadraticCurveTo(sx-3.4,-3+v*16,sx,-8+v*16);G.fill();G.stroke()}G.globalAlpha=1}}
// 全身。o＝{arm,leg,boot,hand,rain,cramp,oxy,lamp,blink,mouth,noHead,noL,noR,front(s)＝頭の手前にかく腕,propBack,propMid,prop}
function bdPaint(P,o,tn){G.lineCap='round';G.lineJoin='round';const B=P.back,dk=DIRTK;o.tn=B?0:tn;
  G.save();G.translate(0,-P.bob);
  const tors=()=>{G.save();G.translate(P.hipX,P.hipY);G.rotate(P.lean);G.translate(-0,-BD.hip);if(o.oxy&&!dk&&!B)bdTank(-tn||-P.d);bdImg(B?'back':'front','body',tn,o.rain);if(o.oxy&&!dk&&B)bdTankB();G.restore()};
  if(o.propBack&&!dk)o.propBack(P);
  if(B){for(const s of ['l','r'])if(!o['no'+s])bdArm(P,s,o);bdLeg(P,'l',o);bdLeg(P,'r',o);tors()}
  else{const far=o.far;if(far)bdArm(P,far,o);bdLeg(P,'l',o);bdLeg(P,'r',o);tors();
    for(const s of ['l','r'])if(s!==far&&o.front!==s&&o.front!=='both'&&!o['no'+s]){bdArm(P,s,o);if(o.prop&&o.propS===s&&!dk)o.prop(P)}}
  if(!o.noHead){G.save();G.translate(P.head[0],P.head[1]);G.rotate(P.tilt+P.lean*.35);
    if(o.rain&&!dk){G.fillStyle=RAINC;G.strokeStyle=BINK;G.lineWidth=2.4;G.beginPath();G.arc(-tn*.8,2.5,26.5,-Math.PI*.12,Math.PI*1.12);G.closePath();G.fill();G.stroke()}
    G.save();G.translate(0,80);bdImg(B?'back':'front','head',tn);G.restore();
    if(!dk){if(!B&&!o.oxy)bdFace(o,tn);G.save();G.translate((B?0:bdFwd('head',tn,0)*.92)-50,-38);if(o.oxy)(B?drawOxyBack:drawOxyFace)();G.restore();
      if(o.lamp){const x=B?0:bdFwd('head',tn,0);G.strokeStyle='#23272c';G.lineWidth=3.4;G.beginPath();G.moveTo(-24,-11);G.quadraticCurveTo(0,-15,24,-11);G.stroke();if(!B){G.fillStyle='#e8ecef';G.strokeStyle=BINK;G.lineWidth=1.6;G.beginPath();G.roundRect(x-6,-19,12,9,3);G.fill();G.stroke();G.fillStyle='#fff3a8';G.beginPath();G.arc(x+tn*1.5,-14.5,3,0,7);G.fill();G.fillStyle='rgba(255,243,168,.28)';G.beginPath();G.arc(x+tn*1.5,-14.5,9,0,7);G.fill()}}}
    G.restore()}
  if(o.propMid&&!dk)o.propMid(P);
  if(!B)for(const s of ['l','r'])if((o.front===s||o.front==='both')&&s!==o.far&&!o['no'+s]){bdArm(P,s,o);if(o.prop&&o.propS===s&&!dk)o.prop(P)}
  if(o.over&&!dk)o.over(P);
  G.restore()}
function bdTank(s){G.save();G.translate(s*25,-46);G.rotate(s*.08);G.fillStyle='#3f8f62';G.strokeStyle=BINK;G.lineWidth=2.2;G.beginPath();G.roundRect(-6,-15,12,34,5);G.fill();G.stroke();G.fillStyle='rgba(255,255,255,.3)';G.fillRect(-3.5,-11,2.4,25);G.fillStyle='#c9ced3';G.beginPath();G.roundRect(-3,-21,6,7,1.5);G.fill();G.stroke();G.restore()}
function bdTankB(){G.save();G.translate(0,-40);G.fillStyle='#3f8f62';G.strokeStyle=BINK;G.lineWidth=2.2;G.beginPath();G.roundRect(-7,-17,14,36,6);G.fill();G.stroke();G.fillStyle='rgba(255,255,255,.3)';G.fillRect(-4,-13,2.6,27);G.fillStyle='#c9ced3';G.beginPath();G.roundRect(-3.5,-23,7,7,1.5);G.fill();G.stroke();G.restore()}
// 道具：手の点 (x,y)、向き d
const BGEAR={
  pole(x,y,d,gy,a){G.save();G.translate(x,y);G.rotate(a||0);const L=Math.max(10,gy-y);G.strokeStyle=BINK;G.lineWidth=4.4;G.beginPath();G.moveTo(0,-6);G.lineTo(0,L);G.stroke();G.strokeStyle='#d8dde1';G.lineWidth=2.2;G.beginPath();G.moveTo(0,-4);G.lineTo(0,L-1);G.stroke();G.strokeStyle='#e8792f';G.lineWidth=2.4;G.beginPath();G.moveTo(0,L*.45);G.lineTo(0,L*.6);G.stroke();
    G.strokeStyle=BINK;G.lineWidth=2.6;G.beginPath();G.moveTo(-4,L-5);G.lineTo(4,L-5);G.stroke();G.fillStyle='#2b2f34';G.beginPath();G.roundRect(-2.8,-9,5.6,13,2.6);G.fill();G.restore()},
  axe(x,y,d,a){G.save();G.translate(x,y);G.rotate((a==null?.25:a)*d);G.scale(d,1);G.strokeStyle=BINK;G.lineWidth=5;G.beginPath();G.moveTo(0,-9);G.lineTo(0,22);G.stroke();G.strokeStyle='#c98f4a';G.lineWidth=2.8;G.beginPath();G.moveTo(0,-8);G.lineTo(0,18);G.stroke();
    G.fillStyle='#b9c3cb';G.strokeStyle=BINK;G.lineWidth=1.8;G.beginPath();G.moveTo(-9,-12);G.lineTo(3,-13.5);G.quadraticCurveTo(12,-12.5,17,-5);G.quadraticCurveTo(9,-9,3,-8.5);G.lineTo(-9,-7.5);G.closePath();G.fill();G.stroke();G.fillStyle='#8b959d';G.beginPath();G.moveTo(-1.4,18);G.lineTo(1.4,18);G.lineTo(0,26);G.closePath();G.fill();G.stroke();G.restore()},
  rope(x,y,d){G.save();G.translate(x,y+7);for(const [w,c] of [[7.4,BINK],[4.4,'#e8792f']]){G.strokeStyle=c;G.lineWidth=w;G.beginPath();G.ellipse(0,0,7,9.5,0,0,7);G.stroke()}G.strokeStyle='rgba(120,46,10,.75)';G.lineWidth=1.1;G.beginPath();for(let i=0;i<9;i++){const q=i*.7;G.moveTo(Math.cos(q)*5,Math.sin(q)*7.4);G.lineTo(Math.cos(q+.25)*9,Math.sin(q+.25)*11.6)}G.stroke();G.strokeStyle=BINK;G.lineWidth=5.4;G.beginPath();G.moveTo(-7,-1);G.lineTo(7,-1);G.stroke();G.strokeStyle='#f3b27c';G.lineWidth=2.8;G.stroke();G.restore()},
  bar(x,y,d,n){const len=[15,10.5,6,0][Math.min(3,n)];G.save();G.translate(x,y);G.rotate(-d*.5);G.scale(d,1);G.strokeStyle=BINK;G.lineWidth=1.8;if(len>0){G.fillStyle='#b07a3e';G.beginPath();G.roundRect(1,-4,len,8,2);G.fill();G.stroke();G.fillStyle='#e0b070';G.fillRect(3,-2,Math.max(0,len-5),1.8)}G.fillStyle='#c9452b';G.beginPath();G.moveTo(-6,-5);G.lineTo(3,-5);G.lineTo(1.4,-2);G.lineTo(3,1);G.lineTo(1.4,5);G.lineTo(-6,5);G.closePath();G.fill();G.stroke();G.restore()}};

/* ---- いまの状態の姿 ---- */
const BV={key:'',P:null,P0:null,t0:0,ph:0,tn:0,fs:0,lastT:0,air:0,land:-9,vy:0,act:null,eq:null,idle:0,x:0,look:0};
function bdNew(){Object.assign(BV,{key:'',P:null,P0:null,ph:0,tn:0,fs:0,land:-9,air:0,act:null,eq:null,idle:0,lastT:T})}
const bdCurl=(q,a)=>[q[0],q[1]-a];
// 世界の点 → 体の座標（体の向き root のとき）
function bdLocal(R0,p){const dx=p.x-R0.x,dy=p.y-R0.y,c=Math.cos(-R0.a),s=Math.sin(-R0.a);return[(dx*c-dy*s)/PS,(dx*s+dy*c)/PS,'w']}
// ぶら下がる・しがみつくとき：体を手の位置に合わせる（h＝手から足もとまで、dx＝手の中心から体のまん中まで）
function bdHang(R0,H,h,dx,dt){const x=(H.LH.x+H.RH.x)/2+dx,y=(H.LH.y+H.RH.y)/2+h*PS,q=BV.hg&&BV.key===S.mode?BV.hg:{x:R0.x,y:R0.y},k=Math.min(1,dt*13);if(Math.hypot(x-q.x,y-q.y)>90){q.x=x;q.y=y}q.x+=(x-q.x)*k;q.y+=(y-q.y)*k;BV.hg=q;R0.x=q.x;R0.y=q.y}
function bdIdle(t,o){const u=t%16,q=Math.sin(T*2)*.05;   // 立っている間：息をして、ときどきあたりを見る・のびをする・汗をぬぐう
  if(u>5&&u<7.2){o.look=u<6.1?-1:1}
  if(u>9&&u<11.2){const e=Math.min(1,(u-9)/.4,(11.2-u)/.4),k=bEase(e);return{hA:[bLerp(23,20,k),bLerp(-32,-72-Math.sin(T*3),k)],hB:[bLerp(-23,-20,k),bLerp(-32,-72-Math.sin(T*3),k)],fA:[7,0],fB:[-7,0],headY:-2*k,bob:k}}
  if(u>13&&u<14.8){const k=bEase(Math.min(1,(u-13)/.3,(14.8-u)/.3));o.front='A';return{sw:[0,0,q,q],hA:[bLerp(22,10+Math.sin(T*9)*7,k),bLerp(-32,-86,k)],tilt:.08*k}}
  return{sw:[0,0,q,q],bob:Math.max(0,Math.sin(T*2))*.8}}
function bdPose(o){const c=CH,b=c.base,vx=b.velocity.x,vy=b.velocity.y,gnd=T-S.gnd<.13,t=c.torso.angle,face=S.face||1,dir=(KEY.R?1:0)-(KEY.L?1:0),wv=WIND.v,act=BV.act;
  const R0={x:b.position.x,y:b.position.y+5,a:0};let st=null,key='';o.look=0;
  const run=S.dashing,still=!dir||(S.pick||S.dig);
  if(S.dead){const k=S.dead;R0.a=t;const m=c.torso.position,off=k.off||{};
    // 体の力がぬけて転げ落ちる：胴の物理の位置と角度に、体の絵を合わせる。手は物理の腕、足は遅れてついてくる
    const cx=(BD.sh+BD.hip)/2-6;R0.x=m.x+c.o0.x*Math.cos(t)-c.o0.y*Math.sin(t)-(-Math.sin(t)*cx*PS);R0.y=m.y+c.o0.x*Math.sin(t)+c.o0.y*Math.cos(t)-(Math.cos(t)*cx*PS);
    const f=bdLocal(R0,{x:b.position.x,y:b.position.y}),w=T*13,hl=bdLocal(R0,handPt('LH')),hr=bdLocal(R0,handPt('RH')),fall=k.type!=='ford'&&(!k.rock||k.rockHit),z=k.t>2?0:1;
    st={d:1,fA:[7+Math.sin(w)*6*z,bClamp(f[1]*.4-2-Math.max(0,Math.sin(w))*7*z,-14,4),-1],fB:[-7+Math.cos(w)*6*z,bClamp(f[1]*.4-2-Math.max(0,Math.cos(w))*7*z,-14,4),1],hA:hr,hB:hl};
    o.blink=k.t>1.2?2:0;o.mouth=k.t<1.2?'O':'o';if(k.off&&k.off.head)o.noHead=1;if(off.LH)o.nol=1;if(off.RH)o.nor=1;return{key:'dead',st,R0,d:1,turn:0,cut:1}}
  if(S.mode==='climb'){const cl=S.cl,mv=cl.mv,ll=mv?mv.l:cl.lastL;BV.fs+=((ll==='LH'?1:ll==='RH'?-1:0)-BV.fs)*Math.min(1,o.dt*9);const s=BV.fs,H={};
    // 手は、つかんでいる手がかりの上。動かしている手は、弧をかいて次の手がかりへ
    for(const l of LIMBS){const h=cl.H[l]||handPt(l);H[l]={x:h.x,y:h.y+1}}if(mv){const f=cl.H[mv.l],u=bEase(Math.min(1,mv.t*1.05)),q=Math.sin(u*Math.PI);H[mv.l]={x:bLerp(f.x,mv.to.x,u)+(mv.l==='LH'?-1:1)*q*5,y:bLerp(f.y,mv.to.y,u)+1-q*3}}
    bdHang(R0,H,64,0,o.dt);R0.a=bClamp(t*.4,-.22,.22);
    st={f:'B',d:1,hA:bdLocal(R0,H.RH),hB:bdLocal(R0,H.LH),fA:[10,-Math.max(0,s)*13-1,-1],fB:[-10,-Math.max(0,-s)*13-1,1],tilt:s*.05+(mv?(mv.l==='RH'?.06:-.06):0),headY:mv?-1.5:0,bob:Math.sin(T*2.4)*.5};
    if(!mv&&Math.abs(wv)>.72){st.crouch=.25;st.headY=3;st.tilt=-Math.sign(wv)*.06}if(S.stam<TT.st.low)st.bob+=Math.sin(T*24)*.5;return{key:'climb',st,R0,d:1,turn:0}}
  if(S.mode==='rope'){const r=S.rp,mv=r.mv,ll=mv?mv.l:r.last;BV.fs+=((ll==='LH'?1:ll==='RH'?-1:0)-BV.fs)*Math.min(1,o.dt*9);const s=BV.fs,H={},sp=i=>{const q=r.segs[bClamp(Math.round(i),0,r.segs.length-1)].position;return{x:q.x,y:q.y}};
    for(const l of LIMBS)H[l]=sp(r.on[l]);if(mv){const u=bEase(Math.min(1,mv.t)),a=sp(r.on[mv.l]+3),z=H[mv.l];H[mv.l]={x:bLerp(a.x,z.x,u)+Math.sin(u*Math.PI)*4,y:bLerp(a.y,z.y,u)}}
    bdHang(R0,H,66,-12,o.dt);R0.a=bClamp(t*.4,-.2,.2)-.05;
    st={f:'B',d:1,hA:bdLocal(R0,H.RH),hB:bdLocal(R0,H.LH),fA:[12,-Math.max(0,s)*13-1,-1],fB:[-7,-Math.max(0,-s)*13-1,1],tilt:.05+s*.04,bob:Math.sin(T*2.4)*.5};if(S.stam<TT.st.low)st.bob+=Math.sin(T*24)*.5;return{key:'rope',st,R0,d:1,turn:0}}
  if(S.mode==='trav'){const v=S.tv,mv=v.mv,xm=(v.on.LH+v.on.RH)/2;if(BV.key!=='trav')BV.hx=xm;BV.hx+=(xm-BV.hx)*Math.min(1,o.dt*7);const x0=BV.hx,H={LH:{x:x0-9},RH:{x:x0+9}};let k=0;
    if(mv){const u=Math.min(1,mv.t);k=Math.sin(u*Math.PI);H[mv.l].x+=(mv.l==='LH'?7:6)*Math.sin(u*Math.PI)}for(const l of LIMBS)H[l].y=ropeY(v.r,H[l].x)+1-(mv&&mv.l===l?k*5:0);
    R0.x=x0;R0.y=ropeY(v.r,x0)+94*PS;R0.a=bClamp(t*.5+vx*.05,-.2,.2);const w=Math.sin(T*2.2),L=mv&&mv.l==='LH'?1:-1;o.front='both';
    st={d:1,hA:bdLocal(R0,H.RH),hB:bdLocal(R0,H.LH),fA:[9+k*L*7,-3-k*5,-1],fB:[-8+k*L*7,-1-k*3,1],lean:w*.05,headY:3,tilt:w*.05};o.mouth=S.stam<20?'pant':null;return{key:'trav',st,R0,d:1,turn:1}}
  if(S.mode==='ledge'){const L=S.ledge,s=L.side,w=T*9;R0.a=bClamp(t*.3,-.2,.2);
    // 片手で縁をつかみ、もう片方の手をばたつかせてから、両手でしがみつく
    if(L.ph==='lunge'){const u=Math.min(1,L.t/.2);R0.x-=s*9*u;st={d:s,hA:[bLerp(28,36,u),bLerp(-60,-76,u)],hB:[-29,-60],fA:[10,-8],fB:[-8,-2],lean:.12,str:1.8}}
    else{const k=L.ph==='grab'?1:.45,up=L.ph==='hang'&&L.t>.35?bEase((L.t-.35)/.4):0,h=L.ph==='hang'?bEase(L.t/.25):0;R0.x-=s*(9-up*4);R0.y-=up*9;
      const e=bdLocal(R0,{x:L.rx+s*3,y:L.ry});st={d:s,hA:e,hB:[bLerp(-28+Math.sin(w*1.3)*4,21,h),bLerp(-60+Math.cos(w*1.3)*6,-58+up*8,h)],fA:[8+Math.sin(w)*7*k,-2-Math.max(0,Math.cos(w))*6*k-up*10,-1],fB:[-6-Math.sin(w*1.1+1)*7*k,-1-Math.max(0,-Math.cos(w))*6*k,1],lean:.05,tilt:.05+Math.sin(w*.5)*.04,str:2.1}}
    o.mouth=S.ledge.ph==='hang'?'o':'O';o.sweat=1;o.front=L.ph==='hang'?'B':null;return{key:'ledge'+(L.ph==='hang'?'h':''),st,R0,d:s,turn:1}}
  if(S.mode==='mant'){const m=S.mant,f=Math.min(1,m.t),to=m.to,s=to?to.face:1,ex=to?to.x-s*8:m.w.ex-2,ey=to?to.y:m.w.top,lk=f<.6;   // 上のはしに手をかけ、片足を上げて乗りこえる
    if(!m.o0){const q=BV.hg&&(BV.key==='climb'||BV.key==='rope')?{x:BV.hg.x-R0.x,y:BV.hg.y-R0.y}:{x:0,y:0};m.o0=Math.hypot(q.x,q.y)<90?q:{x:0,y:0}}const sm=Math.max(0,1-f/.4);R0.x+=m.o0.x*sm*sm;R0.y+=m.o0.y*sm*sm;   // ぶら下がっていた所から、なめらかにつなぐ
    const h1=bdLocal(R0,{x:ex+s*2,y:ey}),h2=bdLocal(R0,{x:ex+s*10,y:ey});
    if(!to&&f<.5){st={f:'B',d:1,hA:h2,hB:[bClamp(h1[0]-26,-26,-8),h1[1],'w'],fA:bKey([[0,[10,-2]],[.4,[15,-16]]],f),fB:[-9,-1],crouch:f*.6,headY:-1};return{key:'mantB',st,R0,d:1,turn:0}}
    if(lk)for(const h of [h1,h2])h[1]=Math.max(h[1],-58);
    st={d:s,crouch:Math.sin(Math.min(1,f*1.15)*Math.PI)*.85,lean:.34*Math.sin(f*Math.PI),fA:bKey([[0,[8,-2]],[.45,[17,-15]],[.8,[9,0]]],f),fB:bKey([[0,[-8,0]],[.6,[-9,-3]],[1,[-7,0]]],f),hA:lk?h2:bKey([[.6,[24,-20]],[1,[22,-32]]],f),hB:lk?h1:bKey([[.6,[0,-20]],[1,[-22,-32]]],f)};o.mouth='o';return{key:'mant',st,R0,d:s,turn:1}}
  if(S.mode==='trip'){const r=S.trip,d=r.d;let a;const u=r.t;
    if(r.ph==='down'){a=bKey([[0,0],[.22,.28],[.6,1.42],[.75,1.36]],u);st={d,crouch:bKey([[0,0],[.2,.5],[.6,.1]],u),hA:bKey([[0,[24,-40]],[.3,[30,-66]],[.6,[24,-74]]],u),hB:bKey([[0,[-24,-40]],[.3,[-4,-74]],[.6,[-20,-76]]],u),fA:bKey([[0,[10,-6]],[.6,[8,-2]]],u),fB:bKey([[0,[-14,-4]],[.35,[-14,-9]],[.6,[-7,-6]]],u)};o.mouth='O'}
    else if(r.ph==='lie'){a=1.36;st={d,hA:[22,-76],hB:[-21,-74],fA:[8,-2],fB:[-7,-6+Math.sin(T*4)]};o.blink=2;o.mouth='o'}
    else{const v=Math.min(1,u/.8);a=bKey([[0,1.36],[.45,.75],[1,0]],v);st={d,crouch:bKey([[0,.1],[.5,.95],[1,0]],v),hA:bKey([[0,[22,-70]],[.4,[25,-52]],[1,[22,-32]]],v),hB:bKey([[0,[-21,-70]],[.4,[6,-40]],[1,[-22,-32]]],v),fA:bKey([[0,[8,-2]],[.5,[14,-6]],[1,[7,0]]],v),fB:[-7,-2*(1-v)]};o.blink=v<.3?1:0}
    R0.a=a*d;const lift=Math.sin(Math.min(1.36,a))*15*PS;R0.y-=lift;R0.x-=d*Math.sin(a)*22*PS;return{key:'trip',st,R0,d,turn:1,fast:1}}
  if(S.mode==='rest'){const e=T*1.6,w=(T%6);st={d:face,sit:1,crouch:.05,lean:-.1+Math.sin(e)*.02,fA:[29,-1,-1],fB:[17,0,-1],hA:[25,-24],hB:[-19,-12],bob:Math.sin(e)*.5,headY:Math.sin(e)};
    if(w>3.4&&w<5.2){const k=bEase(Math.min(1,(w-3.4)/.4,(5.2-w)/.4));st.hA=[bLerp(20,9+Math.sin(T*8)*5*k,k),bLerp(-24,-70,k)];o.front='A'}o.blink=w<2.6?1:0;o.mouth=w>2.8&&w<3.4?'O':null;return{key:'rest',st,R0,d:face,turn:1}}
  // ここから下は、道に立っている・歩いている・跳んでいるとき
  const an=gnd&&Math.abs(S.gndAng||0)<1?S.gndAng||0:0,lb=bClamp(t*.18,-.12,.12);// 物理の体のゆれは、少しだけ絵に使う
  const mvx=dir&&!still&&Math.abs(vx)>.12,brace=S.brace||Math.abs(wv)>.72&&((PL[S.plat]||{}).exposed||S.burst),bs=S.burst?Math.sign(S.burst.s):Math.sign(wv);
  if(S.cheer){const u=T-S.cheer,j=Math.abs(Math.sin(u*6));st={d:face,str:1.7,hA:[31,-70-j*9],hB:[-31,-70-j*9],fA:[8,-j*4],fB:[-8,-j*2],bob:j*9,crouch:(1-j)*.25};o.mouth='smile';o.blink=3;return{key:'cheer',st,R0,d:face,turn:0}}
  if(S.slip){const s=S.gndAng&&Math.abs(S.gndAng)>.04?Math.sign(S.gndAng):Math.sign(wv||1),w=T*16,ax=S.eq.hand==='axe';R0.a=an*.6;st={d:s,crouch:ax?.75:.35,lean:ax?.1:-.32,fA:[17,-1],fB:[5,0],hA:ax?[-13,-10]:[22+Math.sin(w)*5,-58+Math.cos(w)*9],hB:ax?[-20,-14]:[-22+Math.cos(w)*5,-56+Math.sin(w)*9]};o.mouth='O';o.front=ax?null:null;if(ax)o.axeDig=1;return{key:'slip',st,R0,d:s,turn:-1,fast:1}}
  if(S.pick){const L=S.pick.L,u=S.pick.t/LOSTT.pick,d=Math.sign(L.x-b.position.x)||face,g0=bdLocal(R0,{x:L.x,y:L.y!=null?L.y-3:R0.y-3}),gx=bClamp(Math.abs(g0[0]),10,26);st={d,slope:Math.tan(an),crouch:bKey([[0,0],[.35,.95],[.6,.95],[1,0]],u),lean:bKey([[0,0],[.35,.42],[.6,.42],[1,0]],u),fA:[9,0],fB:[-9,0],hA:bKey([[0,[22,-32]],[.35,[gx,-6]],[.55,[gx,-6]],[.8,[16,-48]],[1,[-8,-50]]],u),hB:bKey([[0,[-22,-32]],[.35,[-8,-22]],[.6,[-8,-22]],[1,[-22,-32]]],u)};o.front='A';o.pickU=u;return{key:'pick',st,R0,d,turn:1}}
  if(S.dig){const u=Math.min(1,S.dig.t/QUICK.pack),w=Math.sin(T*15);st={d:face,slope:Math.tan(an),crouch:.18,fA:[8,0],fB:[-8,0],hB:[-13+w*3,-42+Math.cos(T*12)*4,null,1],hA:[14,-36],tilt:-.1,lean:-.05};o.far=face>0?'l':'r';o.look=-1;return{key:'dig',st,R0,d:face,turn:1}}
  if(!gnd&&T-S.gnd>.05){BV.air=1;const up=vy<-1.2,far=Math.abs(vx)>3;if(far){key='leap';st={d:face,lean:.12,fA:up?[15,-9]:[16,-5],fB:up?[-15,-7]:[-9,-9],hA:up?[24,-60]:[27,-52],hB:up?[-26,-50]:[-25,-62]}}
    else if(up){key='up';st={d:face,crouch:-.05,hA:[29,-65],hB:[-28,-62],fA:[9,-9],fB:[-8,-3]}}else{key='fall';const w=T*12;st={d:face,hA:[33,-57+Math.sin(w)*4],hB:[-33,-57+Math.cos(w)*4],fA:[10,-4],fB:[-9,-7]}}
    if(vy>4.5)o.mouth='O';else o.mouth='o';st.lean=(st.lean||0)+lb*face*.6;return{key,st,R0,d:face,turn:1,fast:1}}
  if(BV.air&&gnd){BV.air=0;BV.land=T;BV.landV=BV.vy;if(BV.vy>3.2)bdDust(b.position.x,b.position.y+4,BV.vy>5?6:3)}
  const ld=T-BV.land,hard=BV.landV>5,L0=hard?.26:.15;
  if(ld<L0&&!mvx){const u=ld/L0;st={d:face,slope:Math.tan(an),crouch:(hard?.95:.6)*Math.sin(Math.PI*Math.min(1,u*.75+.25)),lean:.12,fA:[10,0],fB:[-10,0],hA:[23,-30],hB:[-23,-30]};return{key:'land',st,R0,d:face,turn:1,fast:1}}
  if(S.dizzy){const w=T*2.4,k=Math.sin(w);if(mvx){BV.ph+=o.dt*7;const q=Math.sin(BV.ph);st={d:face,sw:[q*.45,-q*.45,-q*.3,0]}}else st={d:face,fA:[9,0],fB:[-9,0],hA:[22,-34]};
    st.lean=k*.14*face;st.tilt=Math.cos(w)*.16;st.crouch=.2+Math.abs(k)*.15;st.hB=[-17,-70];st.slope=Math.tan(an);o.front='B';o.blink=1;o.mouth='pant';o.dizzy=1;return{key:'dizzy',st,R0,d:face,turn:1}}
  if(mvx){const wade=S.wade>4,hold=S.eq.hand,R=run?BRUN:BSTEP,wsp=bClamp(Math.abs(vx)/(TT.walk*(run?TT.dash:1)),.5,1.15);BV.ph+=o.dt*R.w*wsp*(wade?.62:1);const q=Math.sin(BV.ph),tired=S.stam<=0;
    key=run?'run':'walk';st={d:face,sw:[q*R.leg,-q*R.leg,-q*R.arm,-q*R.arm],bob:Math.abs(q)*R.bob,lean:R.lean+lb*face,slope:Math.tan(an)};BV.step=q;
    if(run)o.mouth='pant';
    if(wade){key='wade';st.sw=[q*.4,-q*.4,0,0];st.hA=[24,-54+q*5];st.hB=[-24,-54-q*5];st.lean+=.1;o.mouth='o'}
    else if(tired){st.lean+=.2;st.tilt=.12;st.sw=[q*.42,-q*.42,.25,.25];o.mouth='pant';o.sweat=1}
    else if(brace){const ag=bs!==face?1:-1;st.lean+=.24*ag;st.crouch=.12;st.sw[0]*=.8;st.sw[1]*=.8;if(ag>0){st.hA=[13,-76];o.front='A'}o.blink=1;key+='w'}
    else if(an*face<-.28){st.lean+=.13}else if(an*face>.28){st.lean-=.07}
    if(hold==='pole'&&!st.hA&&!run){st.hA=[23+q*7,-38-Math.max(0,q)*5]}
    return bdEat(o,{key,st,R0,d:face,turn:1},face)}
  // 立っている
  BV.ph=0;const idle=T-BV.idle;
  if(brace){const w=Math.sin(T*20)*.4;st={d:-bs,crouch:.42,lean:.22,fA:[12,0],fB:[-12,0],hA:[14,-75+w],hB:[4,-50+w],bob:0,slope:Math.tan(an)};o.front='A';o.blink=1;return bdEat(o,{key:'brace',st,R0,d:-bs,turn:1},face)}
  if(act){const u=(T-act.t)/act.dur;if(u>=1)BV.act=null;else{const k=Math.sin(Math.PI*u);
      if(act.k==='feet')st={d:face,crouch:k*.95,lean:k*.4,fA:[10,0],fB:[-8,0],hA:[bLerp(22,12,k),bLerp(-32,-8,k)],hB:[bLerp(-22,2,k),bLerp(-32,-8,k)]};
      else if(act.k==='head'){st={d:face,fA:[7,0],fB:[-7,0],hA:[bLerp(22,15,k),bLerp(-32,-84,k)],hB:[bLerp(-22,-15,k),bLerp(-32,-84,k)],tilt:.05*k};o.front='both'}
      else if(act.k==='body')st={d:face,fA:[7,0],fB:[-7,0],hA:[bLerp(22,4+Math.sin(u*14)*5,k),bLerp(-32,-44,k)],hB:[bLerp(-22,-4-Math.sin(u*14)*5,k),bLerp(-32,-36,k)]};
      else st={d:face,fA:[7,0],fB:[-7,0],hA:bKey([[0,[-6,-46]],[.4,[24,-58]],[1,[22,-34]]],u),hB:[-22,-32]};
      st.slope=Math.tan(an);return{key:'act',st,R0,d:face,turn:1}}}
  if(S.stam<TT.st.low&&!S.eat){const w=Math.sin(T*6);st={d:face,crouch:.3,lean:.34,fA:[10,0],fB:[-9,0],hA:[15,-21],hB:[-4,-21],bob:w*1.1,headY:w,slope:Math.tan(an)};o.mouth='pant';o.sweat=1;return{key:'tired',st,R0,d:face,turn:1}}
  if(S.wade>4)return bdEat(o,{key:'wadeS',st:{d:face,fA:[9,0],fB:[-9,0],hA:[25,-54+Math.sin(T*5)*3],hB:[-25,-54+Math.cos(T*5)*3],slope:Math.tan(an)},R0,d:face,turn:1},face);
  const z=zoneOfY(b.position.y),cold=C.snow&&(z==='snow'||z==='ridge')&&!S.eq.rain;
  if(cold&&idle>1.6&&!S.eat&&idle%9<5){const w=Math.sin(T*11);o.front=null;return{key:'cold',st:{d:face,crouch:.15,fA:[6,0],fB:[-6,0],hA:[-6+w*3,-44],hB:[6-w*3,-38],bob:w*.35,headY:3,slope:Math.tan(an)},R0,d:face,turn:1}}
  st=bdIdle(idle,o);st.d=face;st.slope=Math.tan(an);st.lean=(st.lean||0)+lb*face;return bdEat(o,{key:'idle'+(st.sw?st.hA?'w':'':'s'),st,R0,d:face,turn:1},face)}
// 食べる：左手（画面の左の手）で口へ運び、3回かじる。歩きながらでも手だけ重ねる
function bdEat(o,r,face){if(!S.eat)return r;const e=Math.min(1,S.eat.t/TT.st.eat),u=bClamp(Math.min(e*6,(1-e)*8),0,1),n=Math.cos(Math.PI*6*e),st=r.st,m=[(-6)*(face>0?1:-1)*face,-67-n*2],lk=face>0?'hB':'hA';
  st[lk]=[bLerp(-22,m[0]*1,u)*(face>0?1:-1),bLerp(-32,m[1],u)];st.tilt=(st.tilt||0)+(n<0?.05:0);o.front=face>0?'B':'A';o.mouth=n>0?'O':'chew';o.eat=e;o.eatS='l';r.key+='e';return r}
function bdDust(x,y,n){if(!S.fx)return;const snow=C.snow&&y<-C.H*GEN[C.lv].snowFrom;for(let i=0;i<n;i++)S.fx.push({puff:1,sm:1,x:x+(Math.random()-.5)*16,y:y-Math.random()*2,vx:(i%2?1:-1)*(.4+Math.random()*.9),vy:-Math.random()*.5,r:2+Math.random()*2.6,life:.45+Math.random()*.25,snow})}
// 装備が変わったら、つける動きを1回だけ入れる
function bdGear(){const e=S.eq,k=[e.hand,e.feet,e.oxy,e.lamp,e.rain].join();if(BV.eq===null){BV.eq=k;BV.eo=Object.assign({},e);return}if(k===BV.eq)return;const o=BV.eo;BV.eq=k;BV.eo=Object.assign({},e);
  BV.act={k:o.feet!==e.feet?'feet':o.oxy!==e.oxy||o.lamp!==e.lamp?'head':o.rain!==e.rain?'body':'hand',t:T,dur:o.feet!==e.feet?.75:.5}}

/* ---- 山の上の登山者をかく（draw.js の drawChar から） ---- */
let BF=null;   // このこまの姿（汚れを重ねるときに、もう一度使う）
function bdFrame(){const dt=bClamp(T-BV.lastT,0,.1);if(T<BV.lastT)bdNew();BV.lastT=T;bdGear();const b=CH.base,moving=Math.abs(b.velocity.x)>.2||S.mode!=='walk'||S.eat||S.pick||S.dig||T-S.gnd>.2;if(moving||!BV.idle)BV.idle=T;
  const o={dt,arm:S.eq.rain?RAINC:RC.arm,leg:RC.leg,boot:RC.boot,hand:bdSkin(),rain:S.eq.rain,cramp:S.eq.feet==='cramp',oxy:S.eq.oxy,lamp:S.eq.lamp,sweat:0};
  if(T%3.7<.12||(T+1.3)%5.3<.1)o.blink=1;
  const r=bdPose(o);if(b.velocity.y>.5)BV.vy=b.velocity.y;
  if(typeof SNOWS!=='undefined'&&SNOWS.wipe&&S.mode==='walk'){const u=SNOWS.wipe.t;r.st.hA=[2+Math.sin(u*12)*13,-80];o.front='A'}   // 雪をぬぐう
  for(const k of ['front'])if(o[k]==='A'||o[k]==='B')o[k]=(o[k]==='A')===(r.d>0)?'r':'l';
  // 顔の向き：進む向きへ少し回す。ふり向くときは、いちど正面を通る
  let want=(r.turn||0)*(r.d||1);if(o.look)want=o.look*2*(r.d||1);BV.tn+=bClamp(want-BV.tn,-dt*16,dt*16);if(r.cut)BV.tn=want;
  let P=bdSolve(r.st);
  if(r.key!==BV.key){BV.P0=r.cut||(BV.P&&BV.P.back!==P.back)?null:BV.P;BV.t0=T;BV.key=r.key;BV.dur=r.fast?.09:.16}
  if(BV.P0){const u=(T-BV.t0)/BV.dur;if(u>=1)BV.P0=null;else P=bdMix(BV.P0,P,bEase(u))}
  BV.P=P;
  // 手に持つ道具
  const it=S.eq.hand,s=r.d>0?'r':'l';
  if(o.eat!=null){o.propS='l';const n=Math.min(3,Math.floor(o.eat*3+.15));o.prop=Q=>BGEAR.bar(Q.Al[2],Q.Al[3],1,n)}
  else if(it&&S.mode==='walk'&&!S.pick&&!S.dig&&!S.cheer){const sd=it==='pole'||o.front!==s?s:(s==='r'?'l':'r');o.propS=sd;const an=r.st.slope||0;
    o.prop=Q=>{const k=Q['A'+sd];if(it==='pole')BGEAR.pole(k[2],k[3],r.d,bClamp(k[2]*an,-7,7)+(T-S.gnd<.13?0:-8),(BV.key==='walk'?-r.d*.12:0));else if(it==='axe')BGEAR.axe(k[2],k[3],r.d,o.axeDig?-1.9:BV.key.startsWith('walk')||BV.key.startsWith('run')?.5:.2);else BGEAR.rope(k[2],k[3],r.d)}}
  if(o.pickU>.4&&o.pickU<.95&&typeof lostIcon==='function'){const L=S.pick.L;o.propS=s;o.prop=Q=>{const k=Q['A'+s];G.save();G.translate(k[2],k[3]-3);G.scale(1/PS,1/PS);lostIcon(L,0,0);G.restore()}}
  if(o.dizzy)o.over=Q=>{for(let i=0;i<3;i++){const a=T*3.2+i*2.09,x=Q.head[0]+Math.cos(a)*24,y=Q.head[1]-27+Math.sin(a)*6;G.fillStyle='#ffd34a';G.strokeStyle=BINK;G.lineWidth=1.2;G.beginPath();for(let j=0;j<10;j++){const q=j*Math.PI/5-1.57,rr=j%2?2.2:5;G.lineTo(x+Math.cos(q)*rr,y+Math.sin(q)*rr)}G.closePath();G.fill();G.stroke()}};
  BF={P,o,R0:r.R0,tn:Math.round(BV.tn),key:r.key}}
function drawBody(){if(!DIRTK||!BF)bdFrame();const {P,o,R0,tn}=BF;
  if(!DIRTK&&!S.dead&&T-S.gnd<.6&&(S.mode==='walk'||S.mode==='trip'||S.mode==='rest')){const h=T-S.gnd<.13?0:1,b=CH.base.position,p=PL[S.plat],gy=p&&b.x>=X0(p)&&b.x<=X1(p)?surf(p,b.x):b.y+5,k=bClamp(1-(gy-b.y-5)/60,.25,1);if(gy-b.y>-14){G.fillStyle=`rgba(0,0,0,${.24*k})`;G.save();G.translate(b.x,gy+.6);G.rotate(Math.atan(o.sl||0));G.beginPath();G.ellipse(0,0,14*k,2.6*k,h?0:(S.gndAng||0),0,7);G.fill();G.restore()}}
  G.save();G.translate(R0.x,R0.y);G.rotate(R0.a);G.scale(PS,PS);bdPaint(P,o,P.back?0:tn);G.restore()}
// ほかの画面（出発の準備・結果など）で使う立ち姿。x2＝2Dの絵、(cx,fy)＝足もと、h＝高さ、mode＝'idle'・'walk'・'cheer'・'sit'・'sad'
function bdFigure(x2,cx,fy,h,mode,t,eq){if(!ready())return;const sv=G,sT=T,sD=DIRTK;G=x2;T=t;DIRTK=null;try{const e=eq||{},o={arm:e.rain?RAINC:RC.arm,leg:RC.leg,boot:RC.boot,hand:bdSkin(),rain:e.rain,cramp:e.feet==='cramp',oxy:e.oxy,lamp:e.lamp,blink:t%3.7<.12?1:0};let st,tn=1;
    if(mode==='walk'||mode==='run'){const R=mode==='run'?BRUN:BSTEP,q=Math.sin(t*R.w);st={d:1,sw:[q*R.leg,-q*R.leg,-q*R.arm,-q*R.arm],bob:Math.abs(q)*R.bob,lean:R.lean}}
    else if(mode==='cheer'){const j=Math.abs(Math.sin(t*5));st={d:1,str:1.7,hA:[31,-70-j*9],hB:[-31,-70-j*9],fA:[8,-j*4],fB:[-8,-j*2],bob:j*8,crouch:(1-j)*.2};o.mouth='smile';tn=0}
    else if(mode==='sit'||mode==='sad'){st={d:1,sit:1,lean:mode==='sad'?.2:-.05,fA:[29,-1,-1],fB:[17,0,-1],hA:[19,-24],hB:mode==='sad'?[9,-22]:[-17,-14],headY:Math.sin(t*1.6)+(mode==='sad'?3:0),tilt:mode==='sad'?.12:0};if(mode==='sad')o.blink=1}
    else if(mode==='jump'){const j=Math.max(0,Math.sin(t*3.4));st={d:1,sw:[0,0,0,0],fA:[14,-4-j*20],fB:[-10,-j*13],hA:[26,-50-j*16],hB:[-24,-46-j*12],bob:j*22,lean:.08,crouch:(1-j)*.22};o.mouth=j>.4?'o':0}
    else if(mode==='brace'){const w=Math.sin(t*20)*.5;st={d:1,crouch:.42,lean:.22,fA:[12,0],fB:[-12,0],hA:[14,-75+w],hB:[4,-50+w]};o.front='A';o.blink=1}
    else if(mode==='pick'){const u=(Math.sin(t*2.2)+1)/2;st={d:1,crouch:.55*u,lean:.45*u,fA:[11,0],fB:[-9,0],hA:[27,-34+26*u],hB:[-6,-34]}}
    else if(mode==='climb'){const s=Math.sin(t*5.5);st={f:'B',d:1,hA:[23,-62-9*s],hB:[-23,-62+9*s],fA:[10,-Math.max(0,s)*12,-1],fB:[-10,-Math.max(0,-s)*12,1],tilt:s*.04,bob:Math.abs(Math.cos(t*5.5))*2}}
    else{const q=Math.sin(t*2)*.05;st={d:1,sw:[0,0,q,q],bob:Math.max(0,Math.sin(t*2))*.8};tn=mode==='front'?0:1}
    const it=e.hand;if(it&&mode!=='climb'&&mode!=='cheer'){o.propS='r';o.prop=Q=>{const k=Q.Ar;it==='pole'?BGEAR.pole(k[2],k[3],1,0,mode==='walk'?-.12:0):it==='axe'?BGEAR.axe(k[2],k[3],1,.4):BGEAR.rope(k[2],k[3],1)}}
    const P=bdSolve(st);G.save();G.translate(cx,fy);G.scale(h/120,h/120);if(mode!=='climb'){G.fillStyle='rgba(0,0,0,.2)';G.beginPath();G.ellipse(0,1,26,4,0,0,7);G.fill()}bdPaint(P,o,P.back?0:tn);G.restore()}finally{G=sv;T=sT;DIRTK=sD}}

/* ===== 山の「描画」：バトルシップコマンダーの艦内の絵と同じ、黒いふちの線と平らな色で山をかく =====
   写真の山は、設定の「山の絵」で「写真」をえらぶともどせる（LOOK.v＝'flat'・'photo'）。
   色は下の表 FP（地帯ごと）を書きかえる。動かない物は draw.js の下書き（bakeTile）に一度だけかくので、細かくかいても重くならない。 */
const LOOK={v:'flat'};try{const v=localStorage.getItem('tr_look');if(v==='photo'||v==='flat')LOOK.v=v}catch(e){}
function setLook(v){LOOK.v=v;try{localStorage.setItem('tr_look',v)}catch(e){}FBG.key='';loadAssets.done=0;if(C)buildScenery();else loadAssets()}
const isFlat=()=>LOOK.v==='flat';
const FI='#1d2328',FIA=a=>`rgba(24,29,34,${a})`;   // ふちの線の色
// m＝山はだ、s＝山はだの影、l＝山はだの明るい所、top＝道の上の面、cap＝道のふちの草・雪、capd＝その影、soil・soil2＝道の下の土・岩とその影、stone＝土の中の石
const FP={forest:{m:'#7f9668',s:'#6c8357',l:'#93a97a',top:'#d3ab74',cap:'#7fae4e',capd:'#5b8636',soil:'#8a6645',soil2:'#6b4c32',stone:'#a5815c'},
  rock:{m:'#a99a84',s:'#94846d',l:'#bdaf99',top:'#f0dcb0',cap:'#cdb489',capd:'#9d8763',soil:'#8d7961',soil2:'#6d5b48',stone:'#a8947a'},
  scree:{m:'#b7b0a4',s:'#a39b8e',l:'#c9c3b8',top:'#efe6d4',cap:'#c9bfae',capd:'#9f9585',soil:'#7d7469',soil2:'#5d564e',stone:'#a0978a'},
  snow:{m:'#d3e0ea',s:'#b4c8d8',l:'#eaf2f8',top:'#ffffff',cap:'#f6fbff',capd:'#b7d0e3',soil:'#8794a1',soil2:'#66727f',stone:'#a5b2be'},
  ridge:{m:'#b3a593',s:'#9d8f7d',l:'#c6bbac',top:'#efe2c8',cap:'#bdb09d',capd:'#968a78',soil:'#837869',soil2:'#625a4f',stone:'#a09483'}};
const fz=y=>{const z=zoneAt(y);return z==='ridge'&&C.snow?'snow':z},fsn=y=>fz(y)==='snow';
const fPoly=(a,f,s,w)=>{G.beginPath();a.forEach((q,i)=>i?G.lineTo(q[0],q[1]):G.moveTo(q[0],q[1]));G.closePath();if(f){G.fillStyle=f;G.fill()}if(s){G.strokeStyle=s;G.lineWidth=w||1.4;G.stroke()}};
const h2=(a,b)=>hh(a*1.713+b*7.391+.37);
/* ---- 遠くの景色：遠・中・近の3枚と、空・雲（一度だけかいて、横へずらしてならべる） ---- */
const FBG={key:'',L:[],sky:null,cl:[]};
const FBGC=[{pf:.035,ky:.05,y:.56,c:['#b3c9d8','#9db7ca','#f4f8fb','#dbe7ef'],amp:150,n:9},{pf:.075,ky:.085,y:.70,c:['#8fae b0','#7a9a9f','#e9f1f4','#c9dbe2'],amp:120,n:8},{pf:.14,ky:.13,y:.86,c:['#6d9079','#597c67','#86a78d','#4b6c58'],amp:80,n:7}];
FBGC[1].c[0]='#8faeb4';
function fbgBuild(){const gray=LV.sky||0,key=[C.seed,KS.toFixed(3),gray,LV.blizzard|0].join();if(FBG.key===key)return;FBG.key=key;FBG.L=[];const k=KS,mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w*k);c.height=Math.ceil(h*k);const x=c.getContext('2d');x.scale(k,k);x.lineJoin='round';return[c,x]};
  const mix=(c,q,t)=>{const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),a=p(c),b=p(q);return`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join()})`},gz=c=>mix(c,LV.blizzard?'#dfe6ec':'#7f8d98',LV.blizzard?.55:Math.min(.7,gray*1.35));
  {const [c,x]=mk(8,LH+400),g2=x.createLinearGradient(0,0,0,LH);[['#5fa3cf',0],['#8cc2df',.35],['#c4e0ea',.68],['#eef3e6',1]].forEach(q=>g2.addColorStop(q[1],gz(q[0])));x.fillStyle=g2;x.fillRect(0,0,8,LH+400);FBG.sky=c}
  const r=rng(hashStr(String(C.seed)+'bg'));
  FBGC.forEach((B,i)=>{const w=1700,h=620,[c,x]=mk(w,h),base=300,pk=[];for(let j=0;j<B.n;j++)pk.push([(j+.5+(r()-.5)*.6)*w/B.n,B.amp*(.55+r()*.75)]);
    // 山の形：高い峰をならべ、間をぎざぎざの尾根でつなぐ（左右のはしは同じ高さ）
    const top=[[0,base]];pk.forEach((p,j)=>{const nx=pk[j+1]?(p[0]+pk[j+1][0])/2:w,L=top[top.length-1];const seg=(a,b,n)=>{for(let q=1;q<=n;q++){const f=q/n;top.push([a[0]+(b[0]-a[0])*f+(q<n?(r()-.5)*10:0),a[1]+(b[1]-a[1])*f+(q<n?(r()-.5)*16:0)])}};seg(L,[p[0],base-p[1]],4);seg([p[0],base-p[1]],[nx,base-(pk[j+1]?12+r()*30:0)],4)});
    const fill=()=>{x.beginPath();x.moveTo(0,h);top.forEach(q=>x.lineTo(q[0],q[1]));x.lineTo(w,h);x.closePath()};x.fillStyle=gz(B.c[0]);fill();x.fill();x.save();fill();x.clip();
    pk.forEach(p=>{const px=p[0],py=base-p[1],H=p[1];   // 峰ごとに、右の面の影と雪
      x.fillStyle=gz(B.c[1]);x.beginPath();x.moveTo(px,py);x.lineTo(px+H*.16,py+H*.34);x.lineTo(px+H*.02,py+H*.52);x.lineTo(px+H*.3,py+H*.86);x.lineTo(px+H*.16,py+H*1.5);x.lineTo(px+H*1.7,py+H*1.5);x.lineTo(px+H*1.5,py+H*1.05);x.closePath();x.fill();
      if(i<2){const q=H*.42;x.fillStyle=gz(B.c[2]);x.beginPath();x.moveTo(px,py-6);x.lineTo(px-q*1.05,py+q*.82);x.lineTo(px-q*.62,py+q*.7);x.lineTo(px-q*.42,py+q*1.05);x.lineTo(px-q*.14,py+q*.72);x.lineTo(px+q*.12,py+q*1.12);x.lineTo(px+q*.4,py+q*.74);x.lineTo(px+q*.7,py+q*.98);x.lineTo(px+q*1.05,py+q*.78);x.closePath();x.fill();
        x.fillStyle=gz(B.c[3]);x.beginPath();x.moveTo(px,py-6);x.lineTo(px+q*.1,py+q*.5);x.lineTo(px+q*.12,py+q*1.12);x.lineTo(px+q*.4,py+q*.74);x.lineTo(px+q*.7,py+q*.98);x.lineTo(px+q*1.05,py+q*.78);x.closePath();x.fill()}});
    if(i===2)for(let j=0;j<150;j++){const X=j*w/150+(r()-.5)*8,q=top.findIndex(t=>t[0]>X),a=top[Math.max(0,q-1)],b=top[Math.max(1,q)]||a,y0=a[1]+(b[1]-a[1])*((X-a[0])/((b[0]-a[0])||1))+8+r()*150,s=16+r()*12;x.fillStyle=gz(r()<.5?B.c[3]:B.c[1]);x.beginPath();x.moveTo(X,y0-s);x.lineTo(X+s*.36,y0);x.lineTo(X-s*.36,y0);x.closePath();x.fill()}
    x.restore();x.strokeStyle=gz(['#7f9eb4','#5c7f88','#3f5d4b'][i]);x.lineWidth=[1.4,1.8,2.2][i];x.beginPath();top.forEach((q,j)=>j?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.stroke();
    // 下のほうは、もやでうすくする
    const m=x.createLinearGradient(0,base+10,0,h);m.addColorStop(0,'rgba(226,238,240,0)');m.addColorStop(1,`rgba(226,238,240,${i<2?.75:.35})`);x.globalCompositeOperation='source-atop';x.fillStyle=m;x.fillRect(0,0,w,h);FBG.L.push({c,w,h,base,B})});
  FBG.cl=[];for(let i=0;i<3;i++){const [c,x]=mk(260,90),n=5+i,b=[];for(let j=0;j<n;j++)b.push([36+j*188/(n-1),54-Math.sin((j+.5)/n*Math.PI)*(16+r()*12),17+Math.sin((j+.5)/n*Math.PI)*17]);
    const sh=(dy,col)=>{x.fillStyle=col;x.beginPath();b.forEach(q=>{x.moveTo(q[0]+q[2],q[1]+dy);x.arc(q[0],q[1]+dy,q[2],0,7)});x.roundRect(22,48+dy,216,22,11);x.fill()};sh(4,gz('#a9c8da'));sh(0,gz('#ffffff'));FBG.cl.push(c)}}
function flatBg(){fbgBuild();G.setTransform(1,0,0,1,0,0);const alt=Math.max(0,-(cam.y+200)),W0=cv.width,H0=cv.height,up=Math.min(1,alt/Math.max(1,C.H));G.drawImage(FBG.sky,0,0,FBG.sky.width,H0,0,0,W0,H0);
  // 日がかたむくと、空が夕焼けの色になる（のこり時間のめやす）
  const lf=S?(S.limit-S.t)/S.limit:1;if(lf<.45&&!LV.blizzard){const a=Math.min(1,(.45-lf)/.35),sg=G.createLinearGradient(0,0,0,H0);sg.addColorStop(0,`rgba(74,64,120,${.42*a})`);sg.addColorStop(.55,`rgba(240,140,90,${.6*a})`);sg.addColorStop(1,`rgba(255,206,130,${.65*a})`);G.fillStyle=sg;G.fillRect(0,0,W0,H0)}
  G.setTransform(KS,0,0,KS,0,0);if((LV.sky||0)<.35&&!LV.blizzard){const d=bClamp(1-lf,0,1),sx=LW*(.8-d*.1),sy=90+d*d*240;for(const [r,a] of [[64,.16],[46,.25],[32,1]]){G.fillStyle=a===1?(lf<.4?'#ffd9a0':'#fff6d6'):`rgba(255,244,204,${a})`;G.beginPath();G.arc(sx,sy,r,0,7);G.fill()}}
  const cloud=(i,y,sp,s,al)=>{const c=FBG.cl[i%3],w=260*s,p=((i*347+T*sp-cam.x*Z*.03)%(LW+w*2)+LW+w*2)%(LW+w*2)-w;G.globalAlpha=al;G.drawImage(c,p,y,w,90*s);G.globalAlpha=1};
  for(let i=0;i<4;i++)cloud(i,60+(i*83)%190+up*60,3+i*1.3,.8+(i%3)*.35,.85);
  FBG.L.forEach((L,i)=>{const y=LH*L.B.y-L.base+alt*L.B.ky*Z*.62,sx=cam.x*Z*L.B.pf,k0=Math.floor(sx/L.w);for(let k=k0,x=k0*L.w-sx;x<LW;k++,x+=L.w)G.drawImage(L.c,x,y,L.w+.6,L.h);if(y+L.h<LH){G.fillStyle=LV.blizzard?'#dbe3ea':'#d3e2e6';G.fillRect(0,y+L.h-1,LW,LH-y-L.h+2)}});
  // 雲海：高く登るほど、足の下に雲が広がる
  if(up>.16){const a=Math.min(1,(up-.16)/.2),y0=LH*(1.16-.42*up);for(let r=0;r<3;r++)for(let i=0;i<7;i++){const w=430,p=((i*w*.78+r*170-cam.x*Z*(.05+r*.035)+T*(4+r*3))%(LW+w*2)+LW+w*2)%(LW+w*2)-w;G.globalAlpha=a*(.75+r*.1);G.drawImage(FBG.cl[(i+r)%3],p,y0+r*46+Math.sin(i*2.1+r)*10,w,w*.36)}G.fillStyle=`rgba(255,255,255,${a*.92})`;G.globalAlpha=1;G.fillRect(0,y0+3*46+70,LW,LH)}}

/* ---- 山はだ ---- */
function envPath(){G.beginPath();G.moveTo(ENV[0][0],1000);for(const e of ENV)G.lineTo(e[0],e[1]);G.lineTo(ENV[ENV.length-1][0],1000);G.closePath()}
function flatMass(){W();const V=VIEW(),x0=V.x0-140,x1=V.x1+140,y0=V.y0-140,y1=V.y1+160,sf=GEN[C.lv].snowFrom,H=C.H;G.lineJoin='round';G.lineCap='round';
  G.save();envPath();G.clip();G.fillStyle=FP.forest.m;G.fillRect(x0,y0,x1-x0,y1-y0);
  // 地帯のさかい目：ぎざぎざの線でぬりかえる
  const cuts=[[.2,'rock'],[Math.min(.42,sf),'scree'],[sf,'snow'],[.9,C.snow?'snow':'ridge']].filter((c,i,a)=>c[0]<1.2&&(c[1]!=='scree'||sf>.42));
  for(const [f,z] of cuts){const yb=-f*H;if(yb<y0-60)continue;G.beginPath();G.moveTo(x0,y0-10);G.lineTo(x0,yb);for(let i=Math.floor(x0/26);i<=Math.ceil(x1/26);i++)G.lineTo(i*26,yb+(h2(i,f*99)-.5)*(z==='snow'?74:46)+Math.sin(i*.4)*12);G.lineTo(x1,y0-10);G.closePath();G.fillStyle=FP[z].m;G.fill();G.strokeStyle=FIA(z==='snow'?.28:.16);G.lineWidth=1.6;G.stroke()}
  // 岩の面・草むら・雪の吹きだまり
  const cw=78,ch=58;for(let j=Math.floor(y0/ch);j<=Math.ceil(y1/ch);j++)for(let i=Math.floor(x0/cw);i<=Math.ceil(x1/cw);i++){const a=h2(i,j),b=h2(i+40,j+9),x=i*cw+a*50,y=j*ch+b*36,q=y<700?fz(y):'forest',P=FP[q],s=.7+h2(i+7,j+3)*.8;if(a>.86)continue;
    if(q==='forest'){if(b<.45){G.fillStyle=P.s;G.beginPath();G.ellipse(x,y,26*s,8*s,0,Math.PI,0);G.fill()}else{G.strokeStyle=b<.75?P.l:P.s;G.lineWidth=1.8;G.beginPath();for(let k=-1;k<=1;k++){G.moveTo(x+k*3.4,y);G.lineTo(x+k*5.4,y-7*s+Math.abs(k)*2)}G.stroke()}}
    else if(q==='snow'){G.fillStyle=b<.6?P.s:P.l;G.beginPath();G.moveTo(x-30*s,y);G.quadraticCurveTo(x-4*s,y-13*s,x+30*s,y-3*s);G.quadraticCurveTo(x+2*s,y-3*s,x-30*s,y);G.fill();if(b>.82)fPoly([[x,y+16],[x+7*s,y+4],[x+17*s,y+9],[x+22*s,y+18]],'#93a0ac',FIA(.4),1.2)}
    else{const w=25*s,hh2=21*s,L=[[x,y],[x+w*.55,y-hh2*.35],[x+w,y+hh2*.2],[x+w*.72,y+hh2]];fPoly([[x,y],[x+w,y+hh2*.2],[x+w*.72,y+hh2],[x+w*.1,y+hh2*.72]],b<.55?P.s:P.l);G.strokeStyle=FIA(.17);G.lineWidth=1.3;G.beginPath();G.moveTo(L[0][0],L[0][1]);G.lineTo(L[2][0],L[2][1]);G.lineTo(L[3][0],L[3][1]);if(a<.4){G.moveTo(L[2][0],L[2][1]);G.lineTo(L[2][0]+w*.4,L[2][1]-hh2*.2)}G.stroke()}}
  // 遠くの木・岩（色をうすくして、道の物より目立たなくする）
  for(const t of TREES)if(t.x>x0&&t.x<x1&&t.y>y0&&t.y<y1)flPine(t.x,t.y,46*t.s,t.v,1);
  for(const d of BACKD)if(d.x>x0&&d.x<x1&&d.y>y0&&d.y<y1){if(d.k==='prop_haimatsu'||d.k==='prop_flora')flBush(d.x,d.y,d.h*1.5,d.v,1);else flRock(d.x,d.y,d.h*1.5,d.v,fsn(d.y),1)}
  G.restore();
  // 稜線：明るいふちと、黒い線
  G.save();envPath();G.clip();G.lineWidth=11;for(let i=1;i<ENV.length;i++){const e=ENV[i];if(e[0]<x0||e[0]>x1)continue;G.strokeStyle=FP[fz(e[1]+4)].l;G.beginPath();G.moveTo(ENV[i-1][0],ENV[i-1][1]);G.lineTo(e[0],e[1]);G.stroke()}G.restore();
  G.strokeStyle=FI;G.lineWidth=2;G.beginPath();ENV.forEach((e,i)=>i?G.lineTo(e[0],e[1]):G.moveTo(e[0],e[1]));G.stroke();
  for(const gp of C.gaps){const pa=C.plats.find(p=>Math.abs(X1(p)-gp.a)<2),pb=C.plats.find(p=>Math.abs(X0(p)-gp.b)<2);if(pa&&pb)flGap(gp,surf(pa,gp.a),surf(pb,gp.b))}}
// 岩壁：たての割れ目がある岩。一枚岩（ロープ）は、なめらかな灰色の板
function flWall(w){const V=VIEW(),a=Math.min(w.bx,w.ex)-24,b=Math.max(w.bx,w.ex)+46;if(b<V.x0-20||a>V.x1+20||w.by<V.y0-20||w.top>V.y1+20)return;const sd=w.seed%97,H=w.by-w.top,sn=w.snowy,c=w.rope?['#a3a9ae','#8c9298','#bcc2c6']:sn?['#9aa3ad','#808a95','#b5bec7']:['#a08c74','#85725c','#b8a58c'];
  const L=[],R2=[];for(let y=w.by+4;y>w.top;y-=w.rope?60:20)L.push([a+(h2(y,sd)-.5)*(w.rope?3:11),y]);L.push([a+3,w.top]);for(let y=w.top;y<w.by;y+=w.rope?60:20)R2.push([b+(h2(y,sd+5)-.5)*(w.rope?3:11),y]);R2.push([b,w.by+4]);
  const P=L.concat(R2);G.fillStyle=FIA(.16);G.save();G.translate(9,7);fPoly(P,FIA(.16));G.restore();fPoly(P,c[0]);G.save();G.beginPath();P.forEach((q,i)=>i?G.lineTo(q[0],q[1]):G.moveTo(q[0],q[1]));G.closePath();G.clip();
  if(w.rope){G.fillStyle=c[2];for(let i=0;i<3;i++){const y=w.top+H*(.12+i*.32);fPoly([[a,y+46],[b,y-10],[b,y+9],[a,y+65]],c[2])}G.fillStyle=c[1];G.fillRect(b-11,w.top,16,H+6);G.strokeStyle=FIA(.3);G.lineWidth=1.2;for(let i=0;i<4;i++){const y=w.top+H*(.2+i*.22),x=a+14+h2(i,sd)*(b-a-50);G.beginPath();G.moveTo(x,y);G.lineTo(x+22,y+4);G.lineTo(x+30,y+13);G.stroke()}}
  else{const n=Math.max(3,Math.round((b-a)/24));for(let i=0;i<n;i++){const x=a+(i+.15)*(b-a)/n,wd=(b-a)/n;for(let y=w.top-10,k=0;y<w.by;k++){const hh1=30+h2(i*9+k,sd)*46,t=h2(i+k*13,sd+2);if(t<.62)fPoly([[x+wd*.2,y+4],[x+wd*.95,y],[x+wd*(.8+.2*t),y+hh1*.8],[x+wd*.35,y+hh1]],t<.32?c[1]:c[2]);y+=hh1}
      G.strokeStyle=FIA(.42);G.lineWidth=1.5;G.beginPath();for(let y=w.top;y<=w.by+10;y+=17){const xx=x+(h2(y,i+sd)-.5)*9;y===w.top?G.moveTo(xx,y):G.lineTo(xx,y);if(h2(y,i*3+sd)>.72){G.lineTo(xx+wd*.45,y+5);G.moveTo(xx,y)}}G.stroke()}}
  G.restore();fPoly(P,null,FI,2);
  // 上のふち
  if(sn){G.fillStyle='#f8fcff';G.strokeStyle=FI;G.lineWidth=1.6;G.beginPath();G.moveTo(a-3,w.top+3);G.quadraticCurveTo(a-5,w.top-6,a+6,w.top-6);G.lineTo(b-4,w.top-6);G.quadraticCurveTo(b+5,w.top-5,b+3,w.top+4);for(let x=b-6;x>a;x-=13)G.quadraticCurveTo(x+7,w.top+4+h2(x,sd)*9,x,w.top+3);G.closePath();G.fill();G.stroke()}}
/* ---- 物（木・草・岩・ケルン・旗・氷） ---- far＝1 は奥の物（色がうすく、線が細い） */
function flPine(x,y,h,v,far){const w=h*.52,a=(hh(v)-.5)*h*.05,c=far?['#5f7d58','#6e8c62',FIA(.45)]:['#3f7048','#5a8f58',FI],sn=C.snow&&y<-C.H*GEN[C.lv].snowFrom+60;G.lineWidth=far?1.2:1.8;if(!far){G.fillStyle=FIA(.18);G.beginPath();G.ellipse(x,y+1,w*.4,2.4,0,0,7);G.fill()}
  G.fillStyle=far?'#6a5540':'#75522f';G.strokeStyle=c[2];G.beginPath();G.rect(x-h*.035,y-h*.17,h*.07,h*.18);G.fill();G.stroke();
  for(let i=0;i<3;i++){const y0=y-h*(.12+i*.25),ww=w*(.5-i*.115),hh1=h*(.42-i*.03);G.beginPath();G.moveTo(x+a*(i+1)*.5,y0-hh1);G.lineTo(x+ww,y0);G.quadraticCurveTo(x+ww*.5,y0-h*.035,x+ww*.25,y0+h*.012);G.quadraticCurveTo(x,y0-h*.03,x-ww*.3,y0+h*.012);G.quadraticCurveTo(x-ww*.6,y0-h*.03,x-ww,y0);G.closePath();G.fillStyle=c[0];G.fill();G.save();G.clip();G.fillStyle=c[1];G.beginPath();G.moveTo(x-ww*1.1,y0+3);G.lineTo(x+a,y0-hh1*1.05);G.lineTo(x-ww*.05,y0+3);G.fill();if(sn){G.fillStyle='#f4f9fd';G.beginPath();G.moveTo(x+a*(i+1)*.5,y0-hh1-2);G.lineTo(x+ww*.5,y0-hh1*.42);G.lineTo(x+ww*.1,y0-hh1*.55);G.lineTo(x-ww*.22,y0-hh1*.32);G.lineTo(x-ww*.62,y0-hh1*.4);G.fill()}G.restore();G.stroke()}}
function flBush(x,y,h,v,far){const n=3+(v%3),w=h*1.5;G.strokeStyle=far?FIA(.4):FI;G.lineWidth=far?1.1:1.6;const b=[];for(let i=0;i<n;i++)b.push([x+(i-(n-1)/2)*w/n,y-h*(.3+Math.sin((i+.5)/n*Math.PI)*.28),h*(.26+Math.sin((i+.5)/n*Math.PI)*.16)]);
  G.beginPath();b.forEach(q=>{G.moveTo(q[0]+q[2],q[1]);G.arc(q[0],q[1],q[2],0,7)});G.rect(b[0][0],y-h*.32,b[n-1][0]-b[0][0],h*.32);G.save();G.lineWidth*=2;G.stroke();G.restore();G.fillStyle=far?'#6f8a5c':'#4e7d47';G.fill();G.fillStyle=far?'#7f9a69':'#6b9c57';G.beginPath();b.forEach(q=>{G.moveTo(q[0],q[1]-q[2]*.25);G.arc(q[0]-q[2]*.22,q[1]-q[2]*.3,q[2]*.55,0,7)});G.fill();
  if(!far&&v%4===0){for(let i=0;i<4;i++){G.fillStyle=v%8?'#e25d4b':'#fff3b0';G.beginPath();G.arc(x+(hh(v+i)-.5)*w*.8,y-h*(.2+hh(v+i*3)*.4),1.7,0,7);G.fill()}}}
function flFlower(x,y,h,v){const c=['#f2c53d','#ffffff','#b98ad6','#ee7d9a'][v%4];for(let i=0;i<3;i++){const X=x+(i-1)*6+(hh(v+i)-.5)*4,t=h*(.6+hh(v*3+i)*.4);G.strokeStyle='#4b7a35';G.lineWidth=1.5;G.beginPath();G.moveTo(X,y);G.quadraticCurveTo(X+2,y-t*.5,X+(i-1)*2,y-t);G.moveTo(X,y-1);G.lineTo(X-3,y-t*.4);G.stroke();G.fillStyle=c;G.strokeStyle=FI;G.lineWidth=.9;G.beginPath();for(let k=0;k<5;k++){const a=k*1.257;G.moveTo(X+(i-1)*2+Math.cos(a)*2+1.6,y-t+Math.sin(a)*2);G.arc(X+(i-1)*2+Math.cos(a)*2,y-t+Math.sin(a)*2,1.6,0,7)}G.stroke();G.fill();G.fillStyle='#e8963a';G.beginPath();G.arc(X+(i-1)*2,y-t,1.1,0,7);G.fill()}}
function flRock(x,y,h,v,sn,far){const w=h*(1.25+hh(v)*.5),q=i=>hh(v*7+i),P=[[x-w*.5,y],[x-w*(.46-.1*q(1)),y-h*(.4+.2*q(2))],[x-w*.2*q(3),y-h*(.86+.14*q(4))],[x+w*(.18+.12*q(5)),y-h*(.8+.1*q(6))],[x+w*.46,y-h*(.36+.2*q(7))],[x+w*.52,y]],warm=!sn&&fz(y)==='rock',c=warm?['#a08d74','#7f6e58','#bfae95']:['#99a0a6','#7b8389','#bac1c6'];
  if(!far){G.fillStyle=FIA(.18);G.beginPath();G.ellipse(x+2,y+1,w*.58,2.6,0,0,7);G.fill()}G.globalAlpha=far?.8:1;fPoly(P,c[0]);fPoly([P[2],P[3],P[4],P[5],[x+w*.12,y],[x+w*.05,y-h*.45]],c[1]);fPoly([P[1],P[2],[x+w*.05,y-h*.45],[x-w*.22,y-h*.32]],c[2]);
  if(sn){G.fillStyle='#f8fcff';G.beginPath();G.moveTo(P[1][0]+1,P[1][1]+3);G.lineTo(P[2][0],P[2][1]-1);G.lineTo(P[3][0],P[3][1]-1);G.lineTo(P[4][0]-1,P[4][1]+2);G.quadraticCurveTo(x+w*.2,y-h*.5,x+w*.08,y-h*.56);G.quadraticCurveTo(x-w*.12,y-h*.3,P[1][0]+1,P[1][1]+3);G.fill()}
  fPoly(P,null,far?FIA(.45):FI,far?1.1:1.8);G.globalAlpha=1}
function flCairn(x,y,h,v){const n=4;let yy=y;for(let i=0;i<n;i++){const w=h*(.95-i*.2),t=h*(.3-i*.03),dx=(hh(v+i)-.5)*3;G.fillStyle=['#a49a8c','#8d8375','#b5ab9c','#9a8f80'][(i+v)%4];G.strokeStyle=FI;G.lineWidth=1.6;G.beginPath();G.roundRect(x-w/2+dx,yy-t,w,t,t*.45);G.fill();G.stroke();G.fillStyle='rgba(255,255,255,.25)';G.fillRect(x-w*.3+dx,yy-t+1.8,w*.4,1.6);yy-=t-.6}}
function flPole(x,y,h,v){G.strokeStyle=FI;G.lineWidth=4.4;G.beginPath();G.moveTo(x,y);G.lineTo(x,y-h);G.stroke();G.strokeStyle='#d9a441';G.lineWidth=2.2;G.stroke();for(let i=0;i<3;i++){G.fillStyle='#c8432b';G.fillRect(x-1.1,y-h+3+i*11,2.2,5)}G.fillStyle='#e8792f';G.strokeStyle=FI;G.lineWidth=1.5;G.beginPath();G.moveTo(x+1,y-h+1);G.quadraticCurveTo(x+9,y-h-2,x+18,y-h+3);G.lineTo(x+13,y-h+7);G.lineTo(x+18,y-h+12);G.quadraticCurveTo(x+8,y-h+8,x+1,y-h+11);G.closePath();G.fill();G.stroke()}
function flIce(x,y,h,v){for(let i=0;i<3;i++){const X=x+(i-1)*h*.42,t=h*(i===1?1.15:.7),w=h*.27,k=(hh(v+i)-.5)*3;fPoly([[X-w,y],[X-w*.6,y-t*.6],[X+k,y-t],[X+w*.7,y-t*.55],[X+w,y]],'#bfe2f3',FI,1.5);fPoly([[X+k,y-t],[X+w*.7,y-t*.55],[X+w,y],[X+w*.1,y]],'#8fc3df');G.strokeStyle='#fff';G.lineWidth=1.3;G.beginPath();G.moveTo(X-w*.4,y-t*.5);G.lineTo(X-w*.5,y-t*.15);G.stroke()}}
// 倒木（とびこえる物）：当たりの大きさ LOG（横60・高さ20）にそろえる
function flLog(L,y,an,v){G.save();G.translate(L,y-9);G.rotate(an);if(v%2)G.scale(-1,1);G.fillStyle=FIA(.22);G.beginPath();G.ellipse(0,11,33,3,0,0,7);G.fill();
  fPoly([[8,-8],[15,-19],[19,-18],[15,-7]],'#7d5836',FI,1.6);G.fillStyle='#8a6240';G.strokeStyle=FI;G.lineWidth=2;G.beginPath();G.roundRect(-31,-10,60,20,8);G.fill();G.stroke();G.save();G.clip();G.fillStyle='#6d4a2d';G.fillRect(-31,3,62,8);G.fillStyle='#a47a50';G.fillRect(-26,-7.5,44,3);G.strokeStyle=FIA(.35);G.lineWidth=1.2;G.beginPath();for(const [a,b,c] of [[-22,-1,17],[-2,1,14],[-14,5,22]]){G.moveTo(a,b);G.lineTo(a+c,b+.6)}G.stroke();G.fillStyle='#7fae4e';G.beginPath();G.moveTo(-24,-11);G.quadraticCurveTo(-18,-3,-12,-7);G.quadraticCurveTo(-6,-2,-1,-11);G.fill();G.restore();
  G.fillStyle='#e0bb84';G.beginPath();G.ellipse(27.5,0,5.4,9.6,0,0,7);G.fill();G.stroke();G.strokeStyle='#a87844';G.lineWidth=1.2;for(const r of [.68,.36]){G.beginPath();G.ellipse(27.5,0,5.4*r,9.6*r,0,0,7);G.stroke()}G.restore()}
/* ---- 穴・クレバス ---- */
function flGap(gp,ya,yb){const V=VIEW();if(gp.b<V.x0-40||gp.a>V.x1+40)return;const crev=gp.kind==='crev',w=gp.b-gp.a,D=crev?150:125,sd=gp.a*.37,c=crev?['#79aed2','#3d7aa8','#1d4a72','#0f2a45']:['#6e5f4e','#4a3f34','#2d2620','#181411'],N=7,top=Math.min(ya,yb);
  const side=(k)=>{const L=[],R2=[];for(let i=0;i<=N;i++){const f=i/N*k,t=w*.4*Math.pow(f,.8);L.push([gp.a+t+(i?(h2(i,sd)-.5)*10:0),ya+f*D]);R2.push([gp.b-t+(i?(h2(i,sd+5)-.5)*10:0),yb+f*D])}return L.concat(R2.reverse())};
  const P=side(1);G.save();G.beginPath();P.forEach((q,i)=>i?G.lineTo(q[0],q[1]):G.moveTo(q[0],q[1]));G.closePath();G.fillStyle=c[0];G.fill();G.clip();[[.16,c[1]],[.38,c[2]],[.66,c[3]]].forEach(([f,q],k)=>{const y=top+D*f;G.fillStyle=q;G.beginPath();G.moveTo(gp.a-20,top+D+30);G.lineTo(gp.a-20,y);for(let i=0;i<=5;i++)G.lineTo(gp.a+w*i/5,y+(h2(i+k*7,sd)-.5)*18);G.lineTo(gp.b+20,y);G.lineTo(gp.b+20,top+D+30);G.closePath();G.fill()});
  G.strokeStyle=crev?'rgba(235,247,255,.55)':'rgba(240,226,200,.28)';G.lineWidth=1.4;for(let i=0;i<4;i++){const y=top+12+i*15;G.beginPath();G.moveTo(gp.a,y);G.lineTo(gp.a+w*.22,y+5);G.moveTo(gp.b,y+6);G.lineTo(gp.b-w*.2,y+12);G.stroke()}G.restore();
  G.strokeStyle=FI;G.lineWidth=2;const n=P.length/2;G.beginPath();for(let i=0;i<n;i++)i?G.lineTo(P[i][0],P[i][1]):G.moveTo(P[i][0],P[i][1]);G.stroke();G.beginPath();for(let i=n;i<P.length;i++)i>n?G.lineTo(P[i][0],P[i][1]):G.moveTo(P[i][0],P[i][1]);G.stroke()}
/* ---- 道 ---- */
function flGround(p){const x0=X0(p),x1=X1(p),V=VIEW();if(x1<V.x0-60||x0>V.x1+60)return;const ym=surf(p,(x0+x1)/2),z=fz(ym),P=FP[z],snow=z==='snow',sd=x0*.13;
  // 下の道にかからない厚さ。はしは細くする
  const thick=x=>{let m=999;for(const q of C.plats){if(q===p||x<X0(q)||x>X1(q))continue;const d=surf(q,x)-surf(p,x);if(d>4&&d<m)m=d}const e=Math.min(x-x0,x1-x),t=Math.min(1,e/34),k=.3+.7*t*t*(3-2*t);return Math.max(5,Math.min((30+hh(Math.floor(x/21)*3.1)*17)*k,m-12))};
  const top=[],bot=[];for(const q of p.pts)if(q[0]>=x0&&q[0]<=x1)top.push([q[0],q[1]]);const xs=[];for(let x=x0;x<x1;x+=11)xs.push(x);xs.push(x1);for(const x of xs)bot.push([x,surf(p,x)+thick(x)+(x>x0&&x<x1?(hh(x*.7)-.5)*6:0)]);
  const all=top.concat(bot.slice().reverse()),pathA=()=>{G.beginPath();all.forEach((q,i)=>i?G.lineTo(q[0],q[1]):G.moveTo(q[0],q[1]));G.closePath()};
  G.save();G.translate(6,11);pathA();G.fillStyle=FIA(.17);G.fill();G.restore();
  pathA();G.fillStyle=P.soil;G.fill();G.save();pathA();G.clip();
  // 下がわの影・土の中の石
  G.fillStyle=P.soil2;G.beginPath();bot.forEach((q,i)=>{const y=q[1]-8-hh(q[0]*.31)*7;i?G.lineTo(q[0],y):G.moveTo(q[0],y)});for(let i=bot.length-1;i>=0;i--)G.lineTo(bot[i][0],bot[i][1]+4);G.closePath();G.fill();
  for(let x=x0+8;x<x1-8;x+=17+hh(x)*22){const t=thick(x);if(t<20)continue;const y=surf(p,x)+13+hh(x+3)*(t-22),r=3+hh(x+9)*3.6;G.fillStyle=hh(x+1)<.6?P.stone:P.soil2;G.strokeStyle=FIA(.38);G.lineWidth=1.1;G.beginPath();G.moveTo(x-r*1.3,y+r*.5);G.lineTo(x-r*.8,y-r*.7);G.lineTo(x+r*.6,y-r*.8);G.lineTo(x+r*1.3,y+r*.2);G.lineTo(x+r*.5,y+r*.8);G.closePath();G.fill();G.stroke()}
  // 道のふち（草・雪・岩の板）：下のはしは波形
  const cap=(dy,col,am)=>{G.beginPath();xs.forEach((x,i)=>{const y=surf(p,x)-6;i?G.lineTo(x,y):G.moveTo(x,y)});for(const q of top)void 0;for(let i=xs.length-1;i>0;i--){const x=xs[i],xp=xs[i-1],y=surf(p,x)+dy,ym2=surf(p,(x+xp)/2)+dy+am*(.5+hh(x*1.7));G.lineTo(x,y);G.quadraticCurveTo((x+xp)/2,ym2*1+0,xp,surf(p,xp)+dy)}G.closePath();G.fillStyle=col;G.fill()};
  if(snow){cap(8,P.capd,9);cap(5.4,P.cap,6)}else if(z==='forest'){cap(7.6,P.capd,8);cap(5.2,P.cap,5)}else{cap(6.4,P.capd,3);cap(4.4,P.cap,2)}G.restore();
  pathA();G.strokeStyle=FI;G.lineWidth=1.9;G.stroke();
  // 歩く面：明るい帯。足をのせる所が一目でわかるように、いちばん明るくする
  G.lineCap='round';G.strokeStyle=P.top;G.lineWidth=4.6;G.beginPath();top.forEach((q,i)=>i?G.lineTo(q[0],q[1]+2.7):G.moveTo(q[0],q[1]+2.7));G.stroke();G.strokeStyle=FI;G.lineWidth=1.9;G.beginPath();top.forEach((q,i)=>i?G.lineTo(q[0],q[1]):G.moveTo(q[0],q[1]));G.stroke();
  // 草の葉・小石
  if(z==='forest'){for(let x=x0+6;x<x1-4;x+=7+hh(x)*21){const y=surf(p,x)+.5,h=3+hh(x+2)*4;G.strokeStyle=hh(x+7)<.5?P.cap:P.capd;G.lineWidth=1.7;G.beginPath();G.moveTo(x-2,y);G.lineTo(x-3.4,y-h*.8);G.moveTo(x,y);G.lineTo(x+.4,y-h);G.moveTo(x+2,y);G.lineTo(x+3.6,y-h*.7);G.stroke()}}
  else if(!snow)for(let x=x0+10;x<x1-8;x+=22+hh(x)*46){const y=surf(p,x);G.fillStyle=P.stone;G.strokeStyle=FI;G.lineWidth=1.1;G.beginPath();G.ellipse(x,y,2.4+hh(x+1)*2,1.8,0,Math.PI,0);G.closePath();G.fill();G.stroke()}
  G.lineCap='butt'}
function flDeco(d){const x=d.x,y=d.y+1,h=d.h;({prop_pine:()=>flPine(x,y+3,h*1.05,d.v),prop_haimatsu:()=>flBush(x,y,h*1.05,d.v),prop_flora:()=>flFlower(x,y,h*1.1,d.v),prop_boulder:()=>flRock(x,y,h*1.15,d.v,false),prop_boulder_snow:()=>flRock(x,y,h*1.2,d.v,true),prop_cairn:()=>flCairn(x,y,h,d.v),prop_pole:()=>flPole(x,y,h,d.v),prop_ice:()=>flIce(x,y,h,d.v)}[d.k]||(()=>{}))()}
function flatTrails(){W();const V=VIEW(),vx0=V.x0-140,vx1=V.x1+140,vy0=V.y0-60,vy1=V.y1+160;G.lineJoin='round';for(const d of DECO)if(d.x>vx0&&d.x<vx1&&d.y>vy0&&d.y<vy1)flDeco(d);
  for(const p of C.plats.slice().sort((a,b)=>Math.min(...a.pts.map(q=>q[1]))-Math.min(...b.pts.map(q=>q[1]))))if(!p.bridge&&!p.cr&&X1(p)>vx0&&X0(p)<vx1)flGround(p);
  for(const w of C.walls)flWall(w);
  for(const p of C.plats){if(p.bridge||p.cr||X1(p)<vx0||X0(p)>vx1)continue;
    // ガレ場（足もとがくずれる所）：とがった小石を敷きつめる
    for(const s of p.scree||[])for(let x=s[0];x<s[1];x+=6.5){const y=surf(p,x)+2.5,r=2.6+hh(x)*2.6,q=hh(x*3);fPoly([[x-r,y+1.6],[x-r*.5,y-r*(.7+q*.5)],[x+r*.5,y-r*.8],[x+r,y+1.6]],q<.4?'#8b847a':q<.7?'#aaa398':'#c1bab0',FI,1.1)}
    // 凍った所：水色の板。すべる所だとわかるように、光のすじを入れる
    for(const s of p.ice||[]){for(const [w,c] of [[11,FI],[7.6,'#9fd3ee'],[3.4,'#dff3fc']]){G.strokeStyle=c;G.lineWidth=w;G.lineCap='round';G.beginPath();for(let x=s[0];x<=s[1];x+=4){const y=surf(p,x)+(c==='#dff3fc'?1:2.8);x===s[0]?G.moveTo(x,y):G.lineTo(x,y)}G.stroke()}G.strokeStyle='#fff';G.lineWidth=1.8;G.beginPath();for(let x=s[0]+8;x<s[1]-6;x+=19){G.moveTo(x,surf(p,x)+4.4);G.lineTo(x+7,surf(p,x+7)+.6)}G.stroke();G.lineCap='butt'}
    for(const L of p.logs||[])flLog(L,surf(p,L),Math.atan2(surf(p,L+5)-surf(p,L-5),10),Math.round(L)+C.vseed)}
  for(const o of C.posts||[])flRock(o.x,o.y+14,34,Math.round(o.x)+C.vseed,fsn(o.y));
  flSummit();G.lineJoin='miter'}
// 山頂：石づみの上に、道しるべと旗
function flSummit(){const p=PL[C.summitPlat],x=C.summit+20,y=surf(p,x),V=VIEW();if(x<V.x0-120||x>V.x1+120)return;flCairn(x,y,34,3);G.strokeStyle=FI;G.lineWidth=7;G.beginPath();G.moveTo(x,y-24);G.lineTo(x,y-84);G.stroke();G.strokeStyle='#8a6240';G.lineWidth=4;G.beginPath();G.moveTo(x,y-24);G.lineTo(x,y-83);G.stroke();
  G.fillStyle='#e9d9b4';G.strokeStyle=FI;G.lineWidth=2;G.beginPath();G.roundRect(x-27,y-70,54,21,3);G.fill();G.stroke();G.strokeStyle='#b99a6a';G.lineWidth=1;G.beginPath();G.moveTo(x-23,y-65);G.lineTo(x+20,y-65.6);G.moveTo(x-20,y-53);G.lineTo(x+23,y-53.4);G.stroke();G.fillStyle=FI;G.font='bold 13px "BIZ UDPGothic",sans-serif';G.textAlign='center';G.fillText('山 頂',x,y-55);G.textAlign='left'}
function flSumFlag(){const p=PL[C.summitPlat],x=C.summit+20,y=surf(p,x)-84,w=Math.sin(T*5)*2,s=1+Math.min(1.6,Math.abs(WIND.v))*.4,d=WIND.v<-.12?-1:1;G.fillStyle='#d8452e';G.strokeStyle=FI;G.lineWidth=1.8;G.beginPath();G.moveTo(x,y-14);G.quadraticCurveTo(x+d*10*s,y-18+w,x+d*24*s,y-11+w);G.lineTo(x+d*23*s,y+1-w);G.quadraticCurveTo(x+d*11*s,y-4-w,x,y);G.closePath();G.fill();G.stroke();G.strokeStyle=FI;G.lineWidth=3.4;G.beginPath();G.moveTo(x,y+4);G.lineTo(x,y-17);G.stroke()}
/* ---- 山小屋 ---- */
function flHut(h){const p=PL[h.p];if(!p)return;const V=VIEW(),x=h.x;if(x<V.x0-110||x>V.x1+110)return;const y=Math.max(surf(p,x-46),surf(p,x+46),surf(p,x))+2,d=h.d,sn=fsn(y),on=!h.done;G.lineJoin='round';
  // 石の土台
  G.beginPath();G.moveTo(x-58,surf(p,x-58));for(let q=x-58;q<=x+58;q+=8)G.lineTo(q,surf(p,q));G.lineTo(x+58,y+5);G.lineTo(x-58,y+5);G.closePath();G.fillStyle='#8c8578';G.fill();G.strokeStyle=FI;G.lineWidth=1.8;G.stroke();
  G.save();G.translate(x,y);if(d<0)G.scale(-1,1);G.fillStyle=FI;G.beginPath();G.rect(-51,-57,102,58);G.fill();G.fillStyle='#a5764a';G.fillRect(-49,-55,98,54);G.fillStyle='#8a5f39';for(let i=0;i<6;i++)G.fillRect(-49,-48+i*9,98,2);G.fillStyle='#6f4a2b';G.fillRect(-49,-55,98,7);for(const q of [-49,43]){G.fillStyle='#7b5432';G.fillRect(q,-55,6,54)}
  // 屋根・えんとつ
  G.fillStyle='#6b6f74';G.strokeStyle=FI;G.lineWidth=2;G.beginPath();G.rect(20,-97,11,24);G.fill();G.stroke();fPoly([[-64,-51],[0,-93],[64,-51],[58,-43],[0,-81],[-58,-43]],sn?'#f6fbff':'#b8402e',FI,2.2);fPoly([[-49,-55],[0,-84],[49,-55]],'#c08c58',FI,1.8);if(!sn){G.strokeStyle='rgba(255,255,255,.3)';G.lineWidth=2;G.beginPath();G.moveTo(-57,-51);G.lineTo(0,-88);G.stroke()}
  // 入り口・窓・灯り
  G.fillStyle='#4c3220';G.strokeStyle=FI;G.lineWidth=2;G.beginPath();G.roundRect(-34,-36,24,36,[4,4,0,0]);G.fill();G.stroke();G.fillStyle='#7a5232';G.fillRect(-31,-33,18,30);G.strokeStyle='#4c3220';G.lineWidth=1.4;G.beginPath();G.moveTo(-22,-33);G.lineTo(-22,-3);G.stroke();G.fillStyle='#f0c860';G.beginPath();G.arc(-15,-17,1.8,0,7);G.fill();
  G.fillStyle=on?'#ffdf8a':'#4e5a66';G.strokeStyle=FI;G.lineWidth=2;G.beginPath();G.roundRect(6,-36,30,20,2);G.fill();G.stroke();G.strokeStyle='#5d3f26';G.lineWidth=2.4;G.beginPath();G.moveTo(21,-35);G.lineTo(21,-17);G.moveTo(7,-26);G.lineTo(35,-26);G.stroke();if(on){G.fillStyle='rgba(255,223,138,.24)';G.beginPath();G.arc(21,-26,30,0,7);G.fill()}
  G.restore();G.fillStyle='#efe2c2';G.strokeStyle=FI;G.lineWidth=1.8;G.beginPath();G.roundRect(x-23,y-75,46,16,3);G.fill();G.stroke();G.fillStyle=FI;G.font='bold 12px "BIZ UDPGothic",sans-serif';G.textAlign='center';G.fillText('山小屋',x,y-62.6);G.textAlign='left';
  if(on)for(let i=0;i<3;i++){const u=(T*.35+i/3)%1;G.fillStyle=`rgba(236,240,242,${.65*(1-u)})`;G.beginPath();G.arc(x+d*26+u*14*(WIND.v<0?-1:1),y-100-u*34,4+u*7,0,7);G.fill()}}
function flBoard(b,on){const p=PL[b.p];if(!p)return;const x=b.x,y=surf(p,x);for(const q of [-14,14]){G.strokeStyle=FI;G.lineWidth=5;G.beginPath();G.moveTo(x+q,y+1);G.lineTo(x+q,y-42);G.stroke();G.strokeStyle='#8a6240';G.lineWidth=2.6;G.stroke()}G.fillStyle=on?'#fff6dc':'#e9d9b4';G.strokeStyle=FI;G.lineWidth=2;G.beginPath();G.roundRect(x-23,y-50,46,27,3);G.fill();G.stroke();G.strokeStyle='#8a7a5c';G.lineWidth=1.6;G.beginPath();for(let i=0;i<3;i++){G.moveTo(x-17,y-43+i*6);G.lineTo(x+(i===2?5:17),y-43+i*6)}G.stroke();fPoly([[x-27,y-50],[x,y-60],[x+27,y-50],[x+24,y-47],[x,y-55],[x-24,y-47]],'#4f7a4c',FI,1.6);if(on){const k=Math.sin(T*5)*2;fPoly([[x-6,y-72+k],[x+6,y-72+k],[x,y-64+k]],'#ffc83d',FI,1.6)}}
/* ---- 岩壁の手がかり・ロープ ---- */
function flHold(h,hot){const v=hashStr(h.id)%50,w=7.4+hh(v)*1.6,t=5+hh(v+3)*1.2,P=[[h.x-w,h.y+1],[h.x-w*.6,h.y-t*.8],[h.x+w*.35,h.y-t],[h.x+w,h.y-t*.1],[h.x+w*.5,h.y+t*.8],[h.x-w*.5,h.y+t*.75]];fPoly(P.map(q=>[q[0]+1,q[1]+2.4]),FIA(.25));
  fPoly(P,h.wet?'#7f93a6':h.loose?'#b9a07e':hot?'#ffe7a6':'#dccbab');fPoly([P[3],P[4],P[5],[h.x-w*.1,h.y+.6]],h.wet?'#64788b':h.loose?'#96805f':'#b09d7c');fPoly(P,null,hot?'#b4690e':FI,hot?2:1.5);
  if(h.wet){G.fillStyle='#d6ecfb';G.beginPath();G.ellipse(h.x-1.6,h.y-2.6,2.4,1.1,-.3,0,7);G.fill();G.fillStyle='#8fc3e6';G.beginPath();G.moveTo(h.x+2,h.y+4);G.quadraticCurveTo(h.x+4.4,h.y+8.4,h.x+2,h.y+9);G.quadraticCurveTo(h.x-.4,h.y+8.4,h.x+2,h.y+4);G.fill()}
  if(h.snow){G.fillStyle='#fbfdff';G.strokeStyle=FI;G.lineWidth=1;G.beginPath();G.ellipse(h.x,h.y-t*.75,w*.8,2.6,0,0,7);G.fill();G.stroke()}
  if(h.loose){G.strokeStyle='#40301f';G.lineWidth=1.4;G.beginPath();G.moveTo(h.x-3.6,h.y-3.4);G.lineTo(h.x-.6,h.y-.4);G.lineTo(h.x-2,h.y+3.4);G.moveTo(h.x-.6,h.y-.4);G.lineTo(h.x+4,h.y-1.8);G.stroke()}}
// ロープ：黒いふち＋だいだい色＋よりの線
function flRope(pts,w){G.lineCap='round';G.lineJoin='round';const go=()=>{G.beginPath();pts.forEach((q,i)=>i?G.lineTo(q[0],q[1]):G.moveTo(q[0],q[1]));G.stroke()};G.strokeStyle=FI;G.lineWidth=w+2.2;go();G.strokeStyle='#e8792f';G.lineWidth=w;go();G.strokeStyle='#ffc795';G.lineWidth=w*.42;G.setLineDash([2.4,4]);go();G.setLineDash([]);G.lineCap='butt'}
function flPuff(f){const a=Math.min(1,f.life*1.6),r=f.r*(f.sm?1:.9);G.globalAlpha=a;G.fillStyle=f.snow?'#fbfdff':'#e3d6bd';G.strokeStyle=f.snow?'rgba(110,150,185,.8)':'rgba(96,80,58,.8)';G.lineWidth=1.2;G.beginPath();G.arc(f.x,f.y,r,0,7);G.fill();G.stroke();G.fillStyle=f.snow?'rgba(178,206,226,.7)':'rgba(190,172,140,.7)';G.beginPath();G.arc(f.x+r*.22,f.y+r*.28,r*.56,0,7);G.fill();G.globalAlpha=1}
function flStone(v,col){fPoly(v,col||'#8d8479');const c=v.reduce((a,q)=>[a[0]+q[0]/v.length,a[1]+q[1]/v.length],[0,0]);fPoly([v[0],v[1],v[2]||v[1],c],'rgba(255,255,255,.22)');fPoly(v,null,FI,1.8)}
/* ---- 落とし物（水筒・手袋・地図・帽子・方位磁針・双眼鏡）。大きさは 24×24 ほど。(x,y)＝まん中 ---- */
function flLost(k,x,y,s){G.save();G.translate(x,y);G.scale(s||1,s||1);G.lineJoin='round';G.lineCap='round';G.strokeStyle=FI;G.lineWidth=1.9;const B=(c,fn)=>{G.fillStyle=c;G.beginPath();fn();G.fill();G.stroke()};
  if(k==='bottle'){G.rotate(-.35);B('#3f86c4',()=>G.roundRect(-5.5,-6,11,17,4));G.fillStyle='rgba(255,255,255,.45)';G.fillRect(-3.4,-3,2.4,11);B('#e9eef2',()=>G.roundRect(-3.4,-11,6.8,5,1.5));G.strokeStyle='#e8792f';G.lineWidth=2.2;G.beginPath();G.arc(0,-9,6.5,-.4,1.3);G.stroke()}
  else if(k==='glove'){G.rotate(.2);B('#d9583b',()=>{G.moveTo(-6,10);G.lineTo(-6,-1);G.quadraticCurveTo(-7,-10,-3.6,-10);G.quadraticCurveTo(-1.6,-10,-1.4,-6);G.quadraticCurveTo(-.6,-12,2,-11.4);G.quadraticCurveTo(4.4,-10.6,4,-5);G.quadraticCurveTo(6,-8.6,7.6,-6.6);G.quadraticCurveTo(8.6,-5,6,1);G.lineTo(6,10);G.closePath()});B('#f2e3c4',()=>G.roundRect(-7,6.5,14,5.5,2))}
  else if(k==='map'){for(const [i,c] of [[-1,'#f3e6c4'],[0,'#e4d2a4'],[1,'#f3e6c4']])B(c,()=>{G.moveTo(i*8-4,i?-7:-9);G.lineTo(i*8+4,i?-9:-7);G.lineTo(i*8+4,i?7:9);G.lineTo(i*8-4,i?9:7);G.closePath()});G.strokeStyle='#5b8636';G.lineWidth=1.6;G.beginPath();G.moveTo(-9,3);G.quadraticCurveTo(-3,-6,3,2);G.stroke();G.strokeStyle='#d8452e';G.beginPath();G.moveTo(5.5,-3.5);G.lineTo(9.5,.5);G.moveTo(9.5,-3.5);G.lineTo(5.5,.5);G.stroke()}
  else if(k==='cap'){B('#3f7048',()=>{G.moveTo(-10,5);G.quadraticCurveTo(-10,-9,1,-9);G.quadraticCurveTo(10,-8,10,5);G.closePath()});B('#2d5435',()=>{G.moveTo(-10,5);G.quadraticCurveTo(0,1,14,6);G.quadraticCurveTo(15,9,10,9);G.quadraticCurveTo(0,6,-10,8);G.closePath()});B('#e8792f',()=>G.arc(0,-1,2.6,0,7))}
  else if(k==='compass'){B('#d9a441',()=>G.arc(0,1,10,0,7));B('#fbf6e6',()=>G.arc(0,1,7.2,0,7));B('#d9a441',()=>G.arc(0,-10.6,2.4,0,7));G.lineWidth=1.2;B('#d8452e',()=>{G.moveTo(3.6,-4.4);G.lineTo(1.6,2.2);G.lineTo(-1.6,-.2);G.closePath()});B('#e9eef2',()=>{G.moveTo(-3.6,6.4);G.lineTo(1.6,2.2);G.lineTo(-1.6,-.2);G.closePath()})}
  else{B('#3b444c',()=>G.roundRect(-10.5,-3,9.5,13,3));B('#3b444c',()=>G.roundRect(1,-3,9.5,13,3));B('#56626c',()=>G.roundRect(-8.5,-10,6.4,8,2));B('#56626c',()=>G.roundRect(2.1,-10,6.4,8,2));B('#e8792f',()=>G.roundRect(-2.4,-2,4.8,5,1.5));G.lineWidth=1.3;B('#9fd3ee',()=>G.ellipse(-5.8,8.4,3.4,1.8,0,0,7));B('#9fd3ee',()=>G.ellipse(5.8,8.4,3.4,1.8,0,0,7))}
  G.restore()}
const lostIcon=(L,x,y)=>flLost(L.k,x,y,.62);
/* ---- 崩れる足場 ---- */
function flCrumb(c,p,k){const x0=X0(p),x1=X1(p),y=p.pts[0][1],m=(x0+x1)/2,w=x1-x0;
  fPoly([[x0-.5,y-1],[x1+.5,y-1],[x1-1.5,y+8],[m+w*.12+hh(x0)*3,y+13],[x0+w*.25,y+10],[x0+1.5,y+7]],c.snow?'#cfe3f1':'#a88f6e',FI,1.8);G.fillStyle=c.snow?'#fbfdff':'#e2cfa8';G.fillRect(x0+.6,y-.2,w-1.2,3.4);
  G.strokeStyle=c.snow?'#5f93bb':'#4b3723';G.lineWidth=1.4+k*1.2;G.beginPath();const mx=x0+w*(.35+hh(x0+3)*.3);G.moveTo(mx,y);G.lineTo(mx+3,y+4);G.lineTo(mx-1,y+10);G.moveTo(mx+3,y+4);G.lineTo(mx+7,y+6);if(p.crT!=null){G.moveTo(mx-7,y);G.lineTo(mx-5,y+5);G.lineTo(mx-9,y+8)}G.stroke()}
/* ---- 川 ---- */
function flGorge(r,bot){const top=r.y,mid=(r.a+r.b)/2,N=9,P=[],j=(k,s)=>(h2(k,s)-.5)*9;P.push([r.a-2,top]);for(let k=1;k<=N;k++){const f=k/N;P.push([mid-gorgeHW(r,f)+j(k,r.a),top+(bot-top)*f])}for(let k=N;k>=1;k--){const f=k/N;P.push([mid+gorgeHW(r,f)+j(k,r.b),top+(bot-top)*f])}P.push([r.b+2,top]);
  fPoly(P,'#7a6752');G.save();G.beginPath();P.forEach((q,i)=>i?G.lineTo(q[0],q[1]):G.moveTo(q[0],q[1]));G.closePath();G.clip();[[.22,'#63523f'],[.5,'#4b3e30'],[.78,'#372d23']].forEach(([f,c],q)=>{G.fillStyle=c;G.beginPath();const y=top+(bot-top)*f;G.moveTo(r.a-10,bot+9);G.lineTo(r.a-10,y);for(let i=0;i<=8;i++)G.lineTo(r.a+(r.b-r.a)*i/8,y+(h2(i+q*9,r.a)-.5)*20);G.lineTo(r.b+10,bot+9);G.closePath();G.fill()});G.restore();
  G.strokeStyle=FI;G.lineWidth=2;G.beginPath();P.forEach((q,i)=>i?G.lineTo(q[0],q[1]):G.moveTo(q[0],q[1]));G.stroke()}
function flPosts(r){for(const [px,s] of [[r.a-8,-1],[r.b+8,1]]){const y=r.y,t=y-RIV.trav.y;G.strokeStyle=FI;G.lineWidth=2;G.fillStyle='#8a6240';G.save();G.translate(px-s*3,y+2);G.beginPath();G.roundRect(-4,-RIV.trav.y-12,8,RIV.trav.y+13,2.5);G.fill();G.stroke();G.fillStyle='#a47a50';G.fillRect(-2.4,-RIV.trav.y-8,2,RIV.trav.y+6);G.fillStyle='#6d4a2d';G.beginPath();G.roundRect(-6,-RIV.trav.y-15,12,5,2);G.fill();G.stroke();G.restore();
    G.strokeStyle=FI;G.lineWidth=5.6;G.beginPath();G.moveTo(px-s*8,t);G.lineTo(px+s*2,t);G.stroke();G.strokeStyle='#e8792f';G.lineWidth=3.2;G.stroke();G.strokeStyle=FIA(.8);G.lineWidth=1.6;G.beginPath();G.moveTo(px-s*6,t+2);G.lineTo(px-s*22,y+1);G.stroke()}}
function flWater(r,tt){const w=r.W;if(!w)return;const n=w.n,X=i=>r.a+i*WDX,top=i=>-(w.gd[i]+w.h[i])*WPX,bed=i=>-w.gd[i]*WPX,mud=LV.rain>=1,col=mud?['rgba(172,146,100,.88)','rgba(138,112,74,.92)','#e9dcb8']:['rgba(112,186,220,.8)','rgba(58,134,182,.88)','#f3fbff'];
  const run=[];let st=-1;for(let i=0;i<=n;i++){const on=i<n&&w.h[i]*WPX>.8;if(on&&st<0)st=i;if(!on&&st>=0){run.push([st,i-1]);st=-1}}
  for(const [a,b] of run){const wav=i=>top(i)+Math.sin(i*.8+tt*3)*1*Math.min(1,w.h[i]*3),line=(f)=>{for(let i=a;i<=b;i++)i===a?G.moveTo(X(i),wav(i)+f):G.lineTo(X(i),Math.min(bed(i)+1,wav(i)+f))},shape=f=>{G.beginPath();line(f);for(let i=b;i>=a;i--)G.lineTo(X(i),bed(i)+2);G.closePath()};
    G.fillStyle=col[0];shape(0);G.fill();G.fillStyle=col[1];shape(8+Math.sin(tt*2)*1);G.fill();
    let tb=0;for(let i=a;i<=b;i++)tb=Math.max(tb,w.tb[i]);if(tb>.05){for(let i=a;i<b;i++){const t=(w.tb[i]+w.tb[i+1])/2;if(t<.05)continue;G.fillStyle=`rgba(${mud?'96,68,38':'166,124,72'},${Math.min(.85,t)})`;G.beginPath();G.moveTo(X(i),wav(i));G.lineTo(X(i+1)+.5,wav(i+1));G.lineTo(X(i+1)+.5,bed(i+1));G.lineTo(X(i),bed(i));G.fill()}}
    // 流れの線と、水面の線
    G.strokeStyle='rgba(255,255,255,.6)';G.lineWidth=1.8;G.lineCap='round';for(let k=0;k<Math.max(2,(b-a)*WDX/46);k++){const ph=(tt*.5+k*.31)%1,i=a+Math.floor(((k*.618+ph*.35)%1)*(b-a)),d=4+hh(k)*Math.max(2,w.h[i]*WPX-8);if(w.h[i]*WPX<7)continue;G.globalAlpha=Math.sin(ph*Math.PI);G.beginPath();G.moveTo(X(i),wav(i)+d);G.lineTo(X(i)+9+hh(k+2)*9,wav(i)+d);G.stroke()}G.globalAlpha=1;
    G.strokeStyle=FI;G.lineWidth=3.6;G.beginPath();line(0);G.stroke();G.strokeStyle=col[2];G.lineWidth=2;G.beginPath();line(1.4);G.stroke();G.lineCap='butt';
    for(let i=a;i<=b;i++){const v=Math.abs(w.q[i])/(w.h[i]+.05);if(v>1.1&&(i+Math.floor(tt*9))%3===0){G.fillStyle='#fff';G.strokeStyle=FIA(.5);G.lineWidth=.9;G.beginPath();G.arc(X(i),wav(i)-1,1.6+hh(i+Math.floor(tt*9))*2,0,7);G.fill();G.stroke()}}}
  if(r.rising){const px=r.kind==='ford'?r.a+6:r.a+18,y0=r.kind==='ford'?r.y:r.wy-6,H=r.kind==='ford'?r.D+8:42;G.fillStyle='#fff';G.strokeStyle=FI;G.lineWidth=1.8;G.beginPath();G.rect(px-3,y0-8,6,H);G.fill();G.stroke();for(let k=0;k*8<H-4;k++){G.fillStyle=k%2?'#d8322a':'#1e1f22';G.fillRect(px-2,y0-6+k*8,4,4)}}}

/* ===== 登っている間の表示（HUD） =====
   画面のかたすみにまとめる：左上＝登山者のようす（時間・スタミナ・持っているもの）、右＝道のりと標高、下＝道具の列（1〜8・I）と、いま押すキー。
   色は山の道しるべ（深い緑の板・生成り色の文字・ロープのだいだい色）。大きさは、画面の高さを 720 としたときの数。横幅 LW は窓の形で変わる */
// UI.navy＝板の地（深い緑）　UI.ink＝外のふち　UI.yel＝生成り色　UI.cy＝空色（風・水）　UI.pk＝注意の赤　UI.gr＝スタミナの若葉色　UI.or＝ロープのだいだい色
const UI={navy:'rgba(30,50,38,.92)',ink:'#18231c',yel:'#f3ead2',cy:'#8cc3df',pk:'#d4492d',gr:'#9ccf62',or:'#e8792f',txt:'#fbf6e8',sub:'#c9d6c4',wood:'#7a5233'};
const UIF=(px,b)=>`${b===0?'':'bold '}${px}px "BIZ UDPGothic","BIZ UDPゴシック",sans-serif`;
function uiPanel(x,y,w,h,r=10,col=UI.navy){G.fillStyle='rgba(10,16,12,.3)';G.beginPath();G.roundRect(x+1,y+3,w,h,r);G.fill();
  G.fillStyle=col;G.strokeStyle=UI.ink;G.lineWidth=2;G.beginPath();G.roundRect(x,y,w,h,r);G.fill();G.stroke()}
// ゲージ（f＝0〜1）
function uiBar(x,y,w,h,f,col){G.fillStyle='rgba(8,14,10,.7)';G.beginPath();G.roundRect(x,y,w,h,h/2);G.fill();const ww=Math.max(0,(w-4)*Math.min(1,Math.max(0,f)));
  if(ww>1){G.save();G.beginPath();G.roundRect(x+2,y+2,w-4,h-4,(h-4)/2);G.clip();G.fillStyle=col;G.fillRect(x+2,y+2,ww,h-4);G.fillStyle='rgba(255,255,255,.28)';G.fillRect(x+2,y+2,ww,(h-4)*.38);G.restore()}}
// キーの札（キーボードのキーの形）。on＝いま押すキー（だいだい色）
function uiKey(k,x,y,s,on,dim){const w=Math.max(s,G.measureText?(()=>{G.font=UIF(s*.56);return G.measureText(k).width+s*.5})():s);G.globalAlpha=dim?.5:1;G.fillStyle=on?'#8a3f12':'#b9ad8c';G.strokeStyle=UI.ink;G.lineWidth=2;G.beginPath();G.roundRect(x,y+3,w,s,s*.2);G.fill();G.stroke();
  G.fillStyle=on?UI.or:'#fffaf0';G.beginPath();G.roundRect(x,y,w,s,s*.2);G.fill();G.stroke();G.fillStyle=on?'#fff':UI.ink;G.font=UIF(s*.56);const a=G.textAlign;G.textAlign='center';G.fillText(k,x+w/2,y+s*.7);G.textAlign=a;G.globalAlpha=1;return w}
// 案内の1行：文と、キーの札（{k:'F'}）をならべる。(cx,y)＝まん中・上
function uiLine(parts,cx,y,warn){const kw=k=>{G.font=UIF(15);return Math.max(26,G.measureText(k).width+13)};let w=0;for(const q of parts){if(q.k)w+=kw(q.k)+6;else{G.font=UIF(18);w+=G.measureText(q).width+4}}
  uiPanel(cx-w/2-20,y,w+40,42,21,warn?'rgba(122,34,20,.94)':UI.navy);let x=cx-w/2;G.textAlign='left';for(const q of parts){if(q.k)x+=uiKey(q.k,x,y+6,26)+6;else{G.font=UIF(18);G.fillStyle=UI.txt;G.fillText(q,x,y+28);x+=G.measureText(q).width+4}}}
/* ---- 指で遊んでいるか、キーボードで遊んでいるか（最後に使ったほう）。画面のボタンは、指で遊ぶときだけ出す ---- */
const INM={touch:(()=>{try{return matchMedia('(any-pointer:coarse)').matches&&!matchMedia('(any-hover:hover)').matches||/pad/.test(location.hash)}catch(e){return false}})()};
/* ---- 道具の列（数字キー 1〜8 と、リュック I） ---- */
const QB={w:58,h:58,gap:5,get x(){return LW/2-(9*this.w+8*this.gap)/2},get y(){return LH-this.h-10},
  hit(sx,sy){if(!S||typeof quickWhere!=='function'||sy<this.y||sy>this.y+this.h)return null;for(let i=0;i<=ITEMS.length;i++){const x=this.x+i*(this.w+this.gap);if(sx>x&&sx<x+this.w)return i<ITEMS.length?ITEMS[i].k:'bag'}return null}};
function drawQuick(){if(typeof quickWhere!=='function'||S.bag)return;const can=S.mode==='walk';G.textAlign='center';
  for(let i=0;i<=ITEMS.length;i++){const d=ITEMS[i],x=QB.x+i*(QB.w+QB.gap),y=QB.y,bag=!d,wh=bag?'body':quickWhere(d.k),n=d&&d.k==='food'?S.food:0,have=bag||!!wh,on=d&&(wh==='body'||(d.k==='food'&&S.eat)||(d.k==='oxy'&&S.eq.oxy));
    G.globalAlpha=have?(can?1:.6):.42;G.fillStyle=on?'rgba(126,66,24,.95)':'rgba(24,38,30,.88)';G.strokeStyle=on?UI.or:have?'rgba(243,234,210,.6)':'rgba(243,234,210,.25)';G.lineWidth=on?3:1.5;G.beginPath();G.roundRect(x,y,QB.w,QB.h,8);G.fill();G.stroke();
    const im=d&&typeof aimg==='function'?aimg('icon_'+d.k,0):null;if(bag)uiPack(x+QB.w/2,y+25,1);else if(im){const s=34;G.globalAlpha*=wh==='pack'?.8:1;G.drawImage(im,x+QB.w/2-s/2+4,y+5,s,s)}
    G.globalAlpha=have?(can?1:.6):.42;G.fillStyle=UI.txt;G.font=UIF(12);G.fillText(bag?'リュック':QNAME[d.k],x+QB.w/2,y+QB.h-6);
    G.fillStyle=on?UI.or:UI.yel;G.beginPath();G.roundRect(x+3,y+3,16,16,4);G.fill();G.fillStyle=on?'#fff':UI.ink;G.font=UIF(12.5);G.fillText(bag?'I':String(i+1),x+11,y+15.6);
    if(d&&d.k==='food'&&n){G.fillStyle=UI.or;G.strokeStyle=UI.ink;G.lineWidth=1.5;G.beginPath();G.arc(x+QB.w-11,y+12,9,0,7);G.fill();G.stroke();G.fillStyle='#fff';G.font=UIF(13);G.fillText(n,x+QB.w-11,y+16.6)}
    if(d&&d.k==='oxy'&&have){const f=S.oxy/100;G.fillStyle='rgba(8,14,10,.7)';G.fillRect(x+QB.w-9,y+6,5,34);G.fillStyle=f<.25?UI.pk:UI.cy;G.fillRect(x+QB.w-9,y+6+34*(1-f),5,34*f)}
    if(d&&wh==='pack'&&d.k!=='food'){uiPack(x+QB.w-11,y+11,.42)}
    if(d&&S.dig&&S.dig.k===d.k){const f=Math.min(1,S.dig.t/QUICK.pack);G.fillStyle='rgba(232,121,47,.55)';G.beginPath();G.roundRect(x,y+QB.h*(1-f),QB.w,QB.h*f,6);G.fill()}
    G.globalAlpha=1}G.textAlign='left'}
function uiPack(x,y,s){G.save();G.translate(x,y);G.scale(s,s);G.lineJoin='round';G.strokeStyle=UI.ink;G.lineWidth=s<.6?3.4:2;G.fillStyle='#c98a3f';G.beginPath();G.roundRect(-11,-12,22,26,7);G.fill();G.stroke();G.fillStyle='#a3682a';G.beginPath();G.roundRect(-8,0,16,11,3);G.fill();G.stroke();G.beginPath();G.moveTo(-11,-3);G.lineTo(11,-3);G.stroke();G.beginPath();G.arc(0,-13,5,Math.PI,0);G.stroke();G.restore()}
/* ---- 小さな札（持っているもの・まわりのようす）。x から右へならべ、次の x を返す ---- */
function uiPill(x,y,t,col,dot){G.font=UIF(15);const w=G.measureText(t).width+(dot?30:20);uiPanel(x,y,w,28,14,col||UI.navy);if(dot){G.fillStyle=dot;G.beginPath();G.arc(x+15,y+14,5,0,7);G.fill();G.strokeStyle=UI.ink;G.lineWidth=1.2;G.stroke()}G.fillStyle=UI.txt;G.textAlign='left';G.fillText(t,x+(dot?25:10),y+19.5);return x+w+6}
// 風：向きと強さ（やじりの数）
function uiWind(x,y){const v=WIND.v,a=Math.abs(v),n=a>.8?3:a>.5?2:a>.2?1:0,s=v<0?-1:1,col=a>.8?UI.pk:a>.5?UI.or:UI.cy,t=['風 弱い','風 ふつう','風 強い','風 とても強い'][n];G.font=UIF(15);const w=G.measureText(t).width+66;uiPanel(x,y,w,28,14);
  G.lineCap='round';G.lineJoin='round';for(let k=0;k<3;k++){const q=s>0?k:2-k,X=x+15+q*12;G.strokeStyle=k<Math.max(1,n)?col:'rgba(243,234,210,.22)';G.lineWidth=3.4;G.beginPath();G.moveTo(X-3*s,y+8);G.lineTo(X+3*s,y+14);G.lineTo(X-3*s,y+20);G.stroke()}G.lineCap='butt';G.fillStyle=UI.txt;G.textAlign='left';G.fillText(t,x+55,y+19.5);return x+w+6}
const altM=y=>Math.round(1650-y*1.25),altS=m=>String(m).replace(/\B(?=(\d{3})+$)/g,',');
/* ---- 左上：登山者の顔・のこり時間・スタミナ ---- */
function drawHudMe(){const left=Math.max(0,Math.ceil(S.limit-S.t)),hot=left<=60,sf=S.stam/TT.st.max,low=sf<.25,cx=52,cy=52;
  uiPanel(52,16,340,72,14);
  // 顔。スタミナが少ないと、まわりが赤く光る
  G.fillStyle='#8cc2df';G.strokeStyle=UI.ink;G.lineWidth=2.4;G.beginPath();G.arc(cx,cy,38,0,7);G.fill();G.stroke();const F=RIG.front&&RIG.front.head;if(F){G.save();G.beginPath();G.arc(cx,cy,36.5,0,7);G.clip();G.fillStyle=S.eq&&S.eq.rain?RAINC:RC.arm;G.beginPath();G.roundRect(cx-24,cy+22,48,40,12);G.fill();const k=1.12;G.drawImage(F,cx-50*k,cy-36*k,100*k,120*k);if(S.eq.oxy){G.fillStyle='rgba(120,190,220,.35)';G.fillRect(cx-40,cy-2,80,14)}G.restore()}
  G.strokeStyle=low?UI.pk:S.dashing?UI.or:UI.yel;G.lineWidth=low?4+Math.sin(T*8)*1.4:3;G.beginPath();G.arc(cx,cy,37,0,7);G.stroke();
  const x=100;G.textAlign='left';G.font=UIF(29);const tx=`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`;G.fillStyle=hot?(Math.sin(T*8)>0?'#ff8f74':'#fff'):UI.txt;G.fillText(tx,x,50);const tw=G.measureText(tx).width;
  const w=S.cl?S.cl.w:S.rp?S.rp.w:null,z=w?w.zone:(PL[S.plat]||{}).zone||'';let zw=0;if(z){G.font=UIF(15);zw=G.measureText(z).width;G.textAlign='right';G.fillStyle=UI.yel;G.fillText(z,380,49);G.textAlign='left'}
  G.font=UIF(13);if(x+tw+82+zw<380){G.fillStyle=UI.sub;G.fillText('日ぐれまで',x+tw+8,49)}   // 場所の名前が長いときは、重ならないように出さない
  uiBar(x,60,280,17,sf,low?UI.pk:S.dashing?UI.or:UI.gr);G.font=UIF(11.5);G.fillStyle=sf>.24?'#1c2a18':UI.txt;G.fillText('スタミナ',x+8,72.6);
  // 札：風と、いま関係のあるものだけ
  let px=16;const py=100;px=uiWind(px,py);if(S.charm)px=uiPill(px,py,'お守り',null,'#f2c53d');if(S.rope)px=uiPill(px,py,'命綱',null,UI.or);if(CH.base.position.y<C.thinY)px=uiPill(px,py,S.eq.oxy?`酸素 ${Math.round(S.oxy)}％`:'空気がうすい',S.eq.oxy?null:'rgba(122,34,20,.94)',S.eq.oxy?UI.cy:'#ffb39c');
  px=16;const p2=py+34;if(S.findsN)px=uiPill(px,p2,`落とし物 ${S.finds}／${S.findsN}`,null,'#f2c53d');if(S.cargo>0)px=uiPill(px,p2,`届ける物資 ${S.cargo}`,null,'#c98a3f')}
/* ---- 右：ふもとから山頂までの道のり。家＝山小屋、波＝川、壁＝岩壁 ---- */
const RTB={top:112,get bot(){return LH-(INM.touch?168:96)},get x(){return LW-34}};
function rtMarks(){if(C.rtm)return C.rtm;const M=[],at=(p,x)=>{const l=C.legs.find(q=>q.p===p);return l?(l.s+Math.abs(x-l.a))/ROUTE_LEN:null};
  for(const h of C.huts||[]){const f=at(h.p,h.x);if(f!=null)M.push([f,'hut'])}for(const r of C.rivers||[]){const f=at(r.p,(r.a+r.b)/2);if(f!=null)M.push([f,'riv'])}
  for(const w of C.walls){const l=C.legs.find(q=>q.w===w.id);if(l&&l.len>90)M.push([(l.s+l.len/2)/ROUTE_LEN,'wall',l.len/ROUTE_LEN])}return C.rtm=M}
function drawRoute(){const mx=RTB.x,top=RTB.top,bot=RTB.bot,H=bot-top,f=Math.min(1,Math.max(0,rxNow()/ROUTE_LEN)),my=bot-H*f;
  G.fillStyle='rgba(24,38,30,.88)';G.strokeStyle=UI.ink;G.lineWidth=2;G.beginPath();G.roundRect(mx-6,top,12,H,6);G.fill();G.stroke();
  for(const [q,k,L] of rtMarks())if(k==='wall'){const h=Math.max(6,H*L);G.fillStyle='rgba(243,234,210,.35)';G.fillRect(mx-4,bot-H*q-h/2,8,h)}
  G.fillStyle=UI.or;G.beginPath();G.roundRect(mx-3.5,my,7,bot-my,3.5);G.fill();
  for(const [q,k] of rtMarks()){const y=bot-H*q,dn=q<f;if(k==='wall')continue;G.save();G.translate(mx,y);G.globalAlpha=dn?.65:1;G.fillStyle=k==='hut'?UI.yel:'#cfe8f5';G.strokeStyle=UI.ink;G.lineWidth=1.8;G.beginPath();G.arc(0,0,10,0,7);G.fill();G.stroke();
    if(k==='hut'){G.fillStyle=UI.pk;G.beginPath();G.moveTo(-6.5,0);G.lineTo(0,-6.5);G.lineTo(6.5,0);G.closePath();G.fill();G.fillStyle=UI.wood;G.fillRect(-4,0,8,5)}else{G.strokeStyle='#2f7fb0';G.lineWidth=2;G.beginPath();for(const dy of [-2.6,2.6]){G.moveTo(-6,dy);G.quadraticCurveTo(-3,dy-3.4,0,dy);G.quadraticCurveTo(3,dy+3.4,6,dy)}G.stroke()}G.restore()}
  // 山頂の旗と標高
  G.strokeStyle=UI.ink;G.lineWidth=2.4;G.beginPath();G.moveTo(mx,top);G.lineTo(mx,top-24);G.stroke();G.fillStyle=UI.pk;G.lineWidth=1.6;G.beginPath();G.moveTo(mx,top-24);G.lineTo(mx+17,top-18);G.lineTo(mx,top-12);G.closePath();G.fill();G.stroke();
  // いまの位置と標高
  const t=altS(altM(CH.base.position.y))+' m';G.font=UIF(15);const w=G.measureText(t).width+18;G.fillStyle=UI.yel;G.strokeStyle=UI.ink;G.lineWidth=2;G.beginPath();G.moveTo(mx-9,my);G.lineTo(mx-18,my-6);G.lineTo(mx-18,my-13);G.lineTo(mx-18-w,my-13);G.lineTo(mx-18-w,my+13);G.lineTo(mx-18,my+13);G.lineTo(mx-18,my+6);G.closePath();G.fill();G.stroke();G.fillStyle=UI.ink;G.textAlign='center';G.fillText(t,mx-18-w/2,my+5.4);G.textAlign='left'}
/* ---- 下：いま押すキーと、案内 ---- */
function hudMsg(){const sw=Math.abs(WIND.v),x=CH.base.position.x,W2=1,F={k:'F'},J={k:'J'},tch=INM.touch;
  if(S.mode==='climb'&&sw>.72)return{w:W2,p:['強い風です。手をのばさずに、弱まるのを待ちます']};
  if(S.mode==='walk'&&(PL[S.plat]||{}).exposed&&sw>.8)return{w:W2,p:tch?['強い風です。止まってたえ、弱まってから進みます']:['強い風です。',{k:'↓'},'でしゃがんでたえ、弱まってから進みます']};
  if(S.mode==='walk'&&(S.gustW||S.burst)&&!S.brace)return{w:W2,p:tch?['突風です。「しゃがむ」を押している間は、流されにくくなります']:[{k:'↓'},'を押している間、しゃがんで突風にたえます']};
  if(S.mode==='rest')return{p:[`休けい中（あと ${Math.ceil(S.rest)} 秒）`]};if(S.mode==='trip')return{p:['転びました。起き上がっています']};
  if(S.dizzy)return{w:W2,p:tch?['めまいがしています。酸素ボンベを使います']:['めまいがしています。',{k:'5'},'で酸素ボンベを使います']};
  if(S.mode==='walk'&&S.lostNear&&!S.pick)return{p:tch?['落とし物があります。「拾う」を押します']:[F,'で落とし物を拾います']};
  if(S.eat)return{p:['行動食を食べています']};
  if(LV.dizzyT&&S.hyp>LV.dizzyT*.5&&!S.eq.oxy)return{w:W2,p:tch?['息が苦しくなってきました。酸素ボンベを使います']:['息が苦しくなってきました。',{k:'5'},'で酸素ボンベを使います']};
  if(S.slide)return{p:['足もとがくずれています。止まらずに進みます']};
  if(S.choose)return{p:tch?['深い川です。画面を押すと、ロープにつかまります']:['深い川です。',{k:'→'},'でロープにつかまります']};
  if(S.mode==='walk'&&C.rivers){const r=C.rivers.find(r=>r.rising&&r.p===S.plat&&x>r.a-260&&x<r.b+40);if(r)return{p:[`水かさが増える川です（＋${Math.round(riseNow(r)/WPX*100)} cm）。早めにわたります`]}}
  if(S.mode==='walk'&&S.stam<TT.st.max*.25&&!S.eat)return{w:W2,p:S.food>0?(tch?['スタミナが少なくなりました。食料を食べます']:['スタミナが少なくなりました。',{k:'8'},'で食料を食べます']):['スタミナが少なくなりました。立ち止まって休みます']};
  return null}
// 手を動かすキー（F・J）。次に押す手がだいだい色になる。押してよい時間は、まわりの輪がいっぱいになって光る
// 指で遊ぶときは、画面の左下と右下に出す（l・r・b＝画面のはしから輪のまん中まで、R＝大きさ。style.css の #padR.hands と同じ所）
const HNDP={l:84,r:150,b:76,R:52};
function drawHands(){const o=S.mode==='climb'?S.cl:S.mode==='rope'?S.rp:S.mode==='trav'?S.tv:null;if(!o||S.bag)return;const mv=o.mv,lt=o.lastL||o.last||(mv&&mv.l),nx=lt==='LH'?'RH':lt==='RH'?'LH':null,tch=INM.touch,cy=LH-190,ready=!mv||mv.t>=CLIMB.early,gap=S.t-(o.endT==null?-9:o.endT),hotW=!mv&&nx&&gap<CLIMB.win;
  for(const [l,k,s] of [['LH','F',-1],['RH','J',1]]){const on=nx===l||!nx,x=tch?(s<0?HNDP.l:LW-HNDP.r):LW/2+s*56,cy=tch?LH-HNDP.b:LH-190,r=tch?HNDP.R:33;G.fillStyle='rgba(24,38,30,.88)';G.strokeStyle=UI.ink;G.lineWidth=2;G.beginPath();G.arc(x,cy,r+5,0,7);G.fill();G.stroke();
    if(on&&nx){const f=mv?Math.min(1,mv.t):1;G.strokeStyle=hotW?'#ffd25a':UI.or;G.lineWidth=5;G.beginPath();G.arc(x,cy,r+1,-Math.PI/2,-Math.PI/2+Math.PI*2*f);G.stroke();if(hotW){G.globalAlpha=1-gap/CLIMB.win;G.lineWidth=4;G.beginPath();G.arc(x,cy,r+7+gap*40,0,7);G.stroke();G.globalAlpha=1}}
    const lit=on&&ready;G.fillStyle=lit?UI.or:'rgba(70,92,78,.95)';G.beginPath();G.arc(x,cy,r-6,0,7);G.fill();G.textAlign='center';G.fillStyle=UI.txt;if(tch){G.font=UIF(22);G.fillText(l==='LH'?'左手':'右手',x,cy+8)}else{G.font=UIF(25);G.fillText(k,x,cy+4);G.font=UIF(11);G.fillText(l==='LH'?'左手':'右手',x,cy+18)}}
  const n=o.combo||0;if(n>=1){for(let i=0;i<CLIMB.max;i++){G.fillStyle=i<n?'#ffd25a':'rgba(24,38,30,.8)';G.strokeStyle=UI.ink;G.lineWidth=1.6;G.beginPath();G.arc(LW/2,cy+22-i*11,4.4,0,7);G.fill();G.stroke()}
    const rh=S.rhythm;if(rh&&S.t-rh.t<1&&n>=2){const q=(S.t-rh.t);G.globalAlpha=1-q;G.font=UIF(22+n*1.5);G.lineWidth=6;G.lineJoin='round';G.strokeStyle=UI.ink;const y=cy-52-q*14,tx=n>=CLIMB.max?`最高のリズム ×${n}`:`リズム ×${n}`;G.strokeText(tx,LW/2,y);G.fillStyle='#ffd25a';G.fillText(tx,LW/2,y);G.globalAlpha=1}}
  G.textAlign='left'}
// 突風の前ぶれ：風上の画面のはしに、大きなやじりを出す（体が流される少し前）
function drawGustWarn(){const q=S.gustW;if(!q||S.dead)return;const s=q.s,y=LH*.4,a=.55+.45*Math.sin(T*16);G.lineCap='round';G.lineJoin='round';for(let k=0;k<3;k++){const X=(s>0?40+k*26:LW-196-k*26);for(const [w,c] of [[13,UI.ink],[8,'#ffd25a']]){G.globalAlpha=Math.max(.25,a-(k===2?0:(2-k)*.1));G.strokeStyle=c;G.lineWidth=w;G.beginPath();G.moveTo(X-s*9,y-22);G.lineTo(X+s*9,y);G.lineTo(X-s*9,y+22);G.stroke()}}
  G.globalAlpha=1;G.lineCap='butt';G.font=UIF(20);G.textAlign=s>0?'left':'right';const tx='突風が来ます',X=s>0?26:LW-166;G.lineWidth=6;G.strokeStyle=UI.ink;G.strokeText(tx,X,y+54);G.fillStyle='#ffd25a';G.fillText(tx,X,y+54);G.textAlign='left'}
function drawBoardText(){if(!S.board||S.mode!=='walk'||typeof boardText!=='function')return false;const tx=boardText(S.board);if(!tx)return false;G.font=UIF(19,0);const lines=[];let ln='';for(const ch of tx){if(G.measureText(ln+ch).width>690){lines.push(ln);ln=ch}else ln+=ch}if(ln)lines.push(ln);
  const h=48+lines.length*28,y0=QB.y-14-h,x0=LW/2-370;G.fillStyle='rgba(10,16,12,.3)';G.beginPath();G.roundRect(x0+1,y0+4,740,h,12);G.fill();G.fillStyle='#f8f1df';G.strokeStyle=UI.ink;G.lineWidth=2.4;G.beginPath();G.roundRect(x0,y0,740,h,12);G.fill();G.stroke();
  G.fillStyle='#2a4434';G.beginPath();G.roundRect(x0+14,y0-12,112,28,6);G.fill();G.stroke();G.fillStyle=UI.yel;G.font=UIF(15);G.fillText('山の看板',x0+38,y0+7);G.fillStyle='#22301f';G.font=UIF(19,0);lines.forEach((l,i)=>G.fillText(l,x0+24,y0+44+i*28));return true}
function drawHud(){G.setTransform(KS,0,0,KS,0,0);
  // ミスをしたとき：画面のふちが赤く光って消える
  if(S.hurt>0){const a=S.hurt,g2=G.createRadialGradient(LW/2,LH/2,LH*.42,LW/2,LH/2,LW*.6);g2.addColorStop(0,'rgba(190,40,20,0)');g2.addColorStop(1,`rgba(190,40,20,${.6*a})`);G.fillStyle=g2;G.fillRect(0,0,LW,LH);S.hurt=Math.max(0,a-.035)}
  G.textAlign='left';G.textBaseline='alphabetic';if(S.dead||S.state==='done')return;
  const ask=S.state==='quiz'||S.state==='note'||S.state==='hut'||S.state==='hutres';if(!ask)drawHudMe();drawRoute();if(ask)return;
  drawQuick();drawGustWarn();if(S.bag)return;const bd=drawBoardText();drawHands();if(!bd&&S.state==='run'){const m=hudMsg();if(m)uiLine(m.p,LW/2,QB.y-54,m.w)}}

/* ===== 描画 ===== */
const lerpC=(a,b,f)=>'rgb('+[0,1,2].map(i=>Math.round(a[i]+(b[i]-a[i])*f)).join(',')+')';
function ridge(x,seed,amp){return Math.sin(x*.004+seed)*amp+Math.sin(x*.011+seed*2)*amp*.45+Math.sin(x*.027+seed*3)*amp*.18}
function drawBgProc(){const alt=Math.min(1,Math.max(0,-(cam.y+200)/1300));
  const sky=g.createLinearGradient(0,0,0,LH);sky.addColorStop(0,lerpC([58,120,201],[22,58,130],alt));sky.addColorStop(1,lerpC([172,205,234],[120,166,214],alt));g.fillStyle=sky;g.fillRect(0,0,LW,LH);
  const layers=[{k:.08,ky:.18,b:330,amp:60,c:[150,170,196],snow:1},{k:.16,ky:.3,b:420,amp:80,c:[96,112,136],snow:.6},{k:.28,ky:.45,b:520,amp:90,c:[70,84,96]}];
  for(const L of layers){const by=L.b+(-cam.y-200)*L.ky;g.beginPath();g.moveTo(0,LH);for(let sx=0;sx<=LW;sx+=8){g.lineTo(sx,by-ridge(sx+cam.x*L.k*Z,L.b,L.amp))}g.lineTo(LW,LH);g.closePath();g.fillStyle=lerpC(L.c,[L.c[0]+30,L.c[1]+30,L.c[2]+40],alt*.5);g.fill();
    if(L.snow){g.save();g.clip();g.fillStyle='rgba(240,245,250,.75)';g.beginPath();for(let sx=0;sx<=LW;sx+=8){g.lineTo(sx,by-ridge(sx+cam.x*L.k*Z,L.b,L.amp)+L.amp*.35*L.snow)}g.lineTo(LW,0);g.lineTo(0,0);g.fill();g.restore()}}
  // 雲海：登るほど下に見える
  const cy=(-700-cam.y)*Z*.7+LH*.3;g.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<14;i++){const x=((i*170-cam.x*Z*.5)%(LW+340)+LW+340)%(LW+340)-170;g.beginPath();g.ellipse(x,cy+Math.sin(i*1.7)*16,120,26,0,0,7);g.fill()}}
/* ---- 画像（assets/ の webp）。同じ種類が複数あるときは、コースごとに決まった順でまぜて使う。画像がないときは線と色でかく ---- */
const ASSET_LIST={"lost_map":["lost_map_1"],"lost_binoc":["lost_binoc_1"],"lost_bottle":["lost_bottle_1"],"lost_cap":["lost_cap_1"],"lost_compass":["lost_compass_1"],"lost_glove":["lost_glove_1"],"fx_lightning":["fx_lightning_1","fx_lightning_2"],"fx_snow":["fx_snow_1"],"prop_ice":["prop_ice_1","prop_ice_2","prop_ice_3","prop_ice_4","prop_ice_5","prop_ice_6"],"icon_rope":["icon_rope_1"],"icon_rain":["icon_rain_1"],"icon_lamp":["icon_lamp_1"],"icon_axe":["icon_axe_1"],"icon_cramp":["icon_cramp_1"],"icon_pole":["icon_pole_1"],"icon_oxy":["icon_oxy_1"],"icon_food":["icon_food_1"],"prop_haimatsu":["prop_haimatsu_1","prop_haimatsu_2","prop_haimatsu_3","prop_haimatsu_4"],"tex_slab":["tex_slab_1"],"tex_forest":["tex_forest_1"],"tex_scree":["tex_scree_1"],"tex_cliff":["tex_cliff_1"],"tex_rock":["tex_rock_1"],"tex_snow":["tex_snow_1"],"prop_step":["prop_step_1","prop_step_2","prop_step_3","prop_step_4"],"prop_log":["prop_log_1","prop_log_2","prop_log_3","prop_log_4","prop_log_5"],"prop_boulder":["prop_boulder_1","prop_boulder_2","prop_boulder_3","prop_boulder_4"],"prop_pine":["prop_pine_1","prop_pine_2","prop_pine_3","prop_pine_4"],"prop_cairn":["prop_cairn_1","prop_cairn_2","prop_cairn_3","prop_cairn_4","prop_cairn_5","prop_cairn_6","prop_cairn_7","prop_cairn_8"],"fx_dust":["fx_dust_1","fx_dust_2","fx_dust_3"],"prop_summit":["prop_summit_1","prop_summit_2","prop_summit_3","prop_summit_4","prop_summit_5"],"prop_sign":["prop_sign_1","prop_sign_2"],"fx_clouds":["fx_clouds_1"],"prop_flora":["prop_flora_1","prop_flora_2","prop_flora_3","prop_flora_4","prop_flora_5","prop_flora_6"],"prop_pole":["prop_pole_1","prop_pole_2","prop_pole_3"],"prop_snowrock":["prop_snowrock_1","prop_snowrock_2","prop_snowrock_3","prop_snowrock_4","prop_snowrock_5","prop_snowrock_6","prop_snowrock_7","prop_snowrock_8"],"prop_hut":["prop_hut_1"],"prop_hut_snow":["prop_hut_snow_1"],"prop_board":["prop_board_1","prop_board_2","prop_board_3"],"prop_log3d":["prop_log3d_1","prop_log3d_2","prop_log3d_3","prop_log3d_4","prop_log3d_5","prop_log3d_6","prop_log3d_7","prop_log3d_8","prop_log3d_9","prop_log3d_10","prop_log3d_11","prop_log3d_12","prop_log3d_13","prop_log3d_14","prop_log3d_15","prop_log3d_16"]};
// 雪の上には、灰色の岩（2番と4番）だけを置く。茶色やレンガ色の岩は雪山に合わないため
// 雪をかぶった岩の画像があればそれを使い、なければ灰色の岩（2番と4番）を使う
ASSET_LIST.prop_boulder_snow=(ASSET_LIST.prop_snowrock&&ASSET_LIST.prop_snowrock.length)?ASSET_LIST.prop_snowrock:(ASSET_LIST.prop_boulder||[]).filter(n=>/_(2|4)$/.test(n));
let G=null;// いま絵をかいている画面（ふだんは本番の画面。下書きのときは下書き用のキャンバス）
const IMG={},PATC={},TINT={};
/* ---- 動かない物（山はだ・木・岩・道・岩壁）は、512×512 の下書きに一度だけかいて、毎回はそれを貼るだけにする ---- */
const BK={s:1.5,ts:512,tiles:new Map(),on:null,gen:0};
function bakeReset(){BK.tiles.clear();BK.gen++}
function VIEW(){return BK.on||{x0:cam.x,y0:cam.y,x1:cam.x+LW/Z,y1:cam.y+LH/Z}}
function bakeTile(i,j){const ts=BK.ts,s=BK.s,ws=ts/s,c=document.createElement('canvas');c.width=ts;c.height=ts;const x=c.getContext('2d');
  const sv=G;G=x;BK.on={x0:i*ws,y0:j*ws,x1:(i+1)*ws,y1:(j+1)*ws};try{if(isFlat()){flatMass();flatTrails()}else{drawMass();drawTrails()}}finally{G=sv;BK.on=null}return c}
// 山より上の空だけの所や、ずっと下の所は、何もかかないので下書きを作らない
function tileEmpty(x0,x1,y0,y1){if(y0>960)return true;let m=Infinity;for(const e of ENV)if(e[0]>=x0-80&&e[0]<=x1+80&&e[1]<m)m=e[1];return m-140>y1}
function drawStatic(){BK.s=Math.max(1,1.5*KS);const ws=BK.ts/BK.s,v=VIEW(),k=Z*KS;G.setTransform(k,0,0,k,-cam.x*k,-cam.y*k);
  const i0=Math.floor(v.x0/ws),i1=Math.floor(v.x1/ws),j0=Math.floor(v.y0/ws),j1=Math.floor(v.y1/ws),ov=1/k;
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const key=i+','+j;let t=BK.tiles.get(key);if(!t||t.s!==BK.s){t={c:tileEmpty(i*ws,(i+1)*ws,j*ws,(j+1)*ws)?null:bakeTile(i,j),s:BK.s,i,j};BK.tiles.set(key,t)}if(t.c)G.drawImage(t.c,i*ws,j*ws,ws+ov,ws+ov)}
  if(BK.tiles.size>40){const cx=(i0+i1)/2,cy=(j0+j1)/2;[...BK.tiles.entries()].sort((a,b)=>Math.hypot(b[1].i-cx,b[1].j-cy)-Math.hypot(a[1].i-cx,a[1].j-cy)).slice(0,BK.tiles.size-30).forEach(e=>BK.tiles.delete(e[0]))}}
function loadAssets(){if(loadAssets.done)return;loadAssets.done=1;loadAssets.got=0;const emb=window.__yamaAssets||{},base=window.__yamaBase;
  for(const k in ASSET_LIST)for(const n of ASSET_LIST[k]){if(isFlat()&&!/^icon_/.test(n)||IMG[n])continue;const src=emb[n]||(base?base+'assets/'+n+'.webp':null);if(!src)continue;const im=new Image();if(!emb[n])im.crossOrigin='anonymous';loadAssets.want=(loadAssets.want||0)+1;im.onload=()=>{IMG[n]=im;if(++loadAssets.got>=loadAssets.want)bakeReset()};im.onerror=()=>{if(++loadAssets.got>=loadAssets.want)bakeReset()};im.src=src}}
function aname(kind,i){const L=ASSET_LIST[kind];return L&&L.length?L[Math.abs(i|0)%L.length]:null}
function aimg(kind,i){const n=aname(kind,i);return n?IMG[n]||null:null}
function apat(kind){const n=aname(kind,0);if(!n||!IMG[n])return null;if(PATC[n])return PATC[n];try{const p=G.createPattern(IMG[n],'repeat');if(p.setTransform&&window.DOMMatrix)p.setTransform(new DOMMatrix().scale(.8));PATC[n]=p;return p}catch(e){return null}}
// 遠くの物を少し暗く、かすませる（一度だけ作っておく）
function atint(kind,i,col){const n=aname(kind,i),im=n&&IMG[n];if(!im)return null;const key=n+col;if(TINT[key])return TINT[key];const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-atop';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);TINT[key]=c;return c}
// 画像の下のまん中を (x,y) に合わせてかく。h は高さ（世界の単位）
function prop(im,x,y,h,flip,dy){if(!im)return false;const w=h*im.width/im.height;G.save();G.translate(x,y+(dy||0));if(flip)G.scale(-1,1);G.drawImage(im,-w/2,-h,w,h);G.restore();return true}
let ENV=[],SPECK=[],TREES=[],DECO=[],BACKD=[];
function buildScenery(){loadAssets();bakeReset();ENV=[];SPECK=[];TREES=[];DECO=[];BACKD=[];let xmin=1e9,xmax=-1e9;for(const p of C.plats){xmin=Math.min(xmin,X0(p));xmax=Math.max(xmax,X1(p))}
  const lastP=PL[C.summitPlat],endY=surf(lastP,X1(lastP));
  for(let x=xmin-500;x<=xmax+500;x+=6){let y=Infinity;for(const p of C.plats)if(!p.cr&&x>=X0(p)&&x<=X1(p))y=Math.min(y,surf(p,x));
    for(const w of C.walls){const a=Math.min(w.bx,w.ex)-10,b=Math.max(w.bx,w.ex)+40;if(x>=a&&x<=b)y=Math.min(y,w.top)}
    if(y===Infinity)y=x<xmin?surf(C.plats[0],xmin)+6:x>xmax?endY+(x-xmax)*1.4:null;ENV.push([x,y])}
  for(let i=0;i<ENV.length;i++)if(ENV[i][1]===null){let j=i;while(ENV[j][1]===null)j++;const a=ENV[i-1],b=ENV[j];for(let k=i;k<j;k++)ENV[k][1]=a[1]+(b[1]-a[1])*(k-i+1)/(j-i+1)}
  for(let pass=0;pass<2;pass++){for(let i=ENV.length-2;i>=0;i--)ENV[i][1]=Math.min(ENV[i][1],ENV[i+1][1]+6*.9);for(let i=1;i<ENV.length;i++)ENV[i][1]=Math.min(ENV[i][1],ENV[i-1][1]+6*1.6)}
  const R0=rng(5);for(let i=0;i<800;i++){const e=ENV[Math.floor(R0()*ENV.length)];SPECK.push({x:e[0],y:e[1]+12+R0()*500,w:6+R0()*18,a:R0()})}
  // 森の木：山はだの中で、高さが森の帯に入る所にだけ立てる
  for(let i=0;i<900&&TREES.length<130;i++){const e=ENV[Math.floor(R0()*ENV.length)],y0=Math.max(e[1]+22,-C.H*.2),y=y0+R0()*(300-y0);if(y0<300)TREES.push({x:e[0]+(R0()-.5)*6,y,s:.7+R0()*.6,v:Math.floor(R0()*99),f:R0()<.5})}
  TREES.sort((a,b)=>a.y-b.y);
  // 山はだに置く物（ハイマツ・岩・雪のかたまり）
  const RD=rng(hashStr(String(C.seed)+'deco'));
  for(let i=0;i<260;i++){const e=ENV[Math.floor(RD()*ENV.length)],y=e[1]+16+RD()*Math.max(60,Math.min(900,300-e[1])),zk=zoneAt(y);let k=null;
    if(zk==='rock'){const q=RD();k=q<.45?'prop_haimatsu':q<.7?'prop_flora':'prop_boulder'}else if(zk==='scree')k=RD()<.3?'prop_haimatsu':'prop_boulder';else if(zk==='snow'||(zk==='ridge'&&C.snow))k=RD()<.5?'prop_ice':'prop_boulder_snow';else if(zk==='ridge')k='prop_boulder';
    if(k)BACKD.push({k,x:e[0],y,v:Math.floor(RD()*99),f:RD()<.5,h:(k==='prop_haimatsu'?16:k==='prop_ice'?13:12)*(.7+RD()*.6)})}
  BACKD.sort((a,b)=>a.y-b.y);
  // 登山道のわきに置く物（道の後ろ側）
  const near=(x,arr,d)=>arr.some(v=>Math.abs(v-x)<d);
  const avoid=[];for(const w of C.walls)avoid.push(w.bx,w.ex);for(const gp of C.gaps)avoid.push(gp.a,gp.b);for(const s of C.signs)avoid.push(s.x);for(const o of C.posts||[])avoid.push(o.x);avoid.push(C.summit);
  for(const p of C.plats){if(p.river||p.cr)continue;const x0=X0(p),x1=X1(p);const logs=p.logs||[];
    for(let x=x0+30+RD()*60;x<x1-30;x+=55+RD()*110){if(near(x,avoid,60)||near(x,logs,34))continue;const r=RD(),zk=p.zk;let k=null,h=0;
      if(zk==='forest'){if(r<.62){k='prop_pine';h=70+RD()*40}else if(r<.5){k='prop_log';h=0}}
      else if(zk==='rock'){if(r<.25){k='prop_haimatsu';h=20+RD()*8}else if(r<.4){k='prop_flora';h=13+RD()*5}else if(r<.5){k='prop_boulder';h=14+RD()*8}else if(r<.58){k='prop_cairn';h=20+RD()*6}}
      else if(zk==='scree'){if(r<.22){k='prop_boulder';h=12+RD()*10}else if(r<.34){k='prop_cairn';h=20+RD()*6}else if(r<.42){k='prop_haimatsu';h=18+RD()*6}else if(r<.5){k='prop_flora';h=12+RD()*4}}
      else if(zk==='snow'){if(r<.18){k='prop_ice';h=14+RD()*8}else if(r<.34){k='prop_boulder_snow';h=13+RD()*7}else if(r<.54){k='prop_pole';h=44+RD()*10}}
      else if(zk==='ridge'){if(r<.25){k='prop_cairn';h=20+RD()*8}else if(r<.35){k=C.snow?'prop_boulder_snow':'prop_boulder';h=13+RD()*6}else if(C.snow&&r<.45){k='prop_pole';h=44+RD()*10}}
      if(k){const zz=zoneAt(surf(p,x)),sn=zz==='snow'||(zz==='ridge'&&C.snow);if(sn&&(k==='prop_boulder'||k==='prop_haimatsu'||k==='prop_flora')){k='prop_boulder_snow';h=13+RD()*6}}
      if(k&&k!=='prop_log')DECO.push({k,x,y:surf(p,x),v:Math.floor(RD()*99),f:RD()<.5,h})}
    for(const s of p.ice||[]){const x=s[1]+14;if(x<x1-10&&!near(x,avoid,50))DECO.push({k:'prop_ice',x,y:surf(p,x),v:Math.floor(RD()*99),f:RD()<.5,h:14+RD()*6})}}
  // 柱・道標・倒木・段の画像は、コースごとに決まった順でまぜる
  C.vseed=Math.floor(RD()*997)}
// 高さ（y）から、そこが森・岩場・ガレ場・雪・稜線のどれかを決める（gen.js の zoneOf と同じ決まり）
function zoneAt(y){const f=-y/C.H,sf=GEN[C.lv].snowFrom;if(f<.2)return'forest';if(f<sf)return f>.42?'scree':'rock';if(f<.9)return'snow';return'ridge'}
const ZTEX={forest:'tex_forest',rock:'tex_rock',scree:'tex_scree',snow:'tex_snow'};
function ztex(z){return z==='ridge'?(C.snow?'tex_snow':'tex_rock'):ZTEX[z]}
// 山はだに岩・土・雪の写真の模様をかさねる。さかい目は少しずつ入れかえる
function drawTex(){const V=VIEW(),x0=V.x0-20,x1=V.x1+20,yt=V.y0-20,yb=V.y1+20,sf=GEN[C.lv].snowFrom,H=C.H;
  const cuts=[[-1e9,.2,'forest'],[.2,Math.min(sf,.42),'rock'],[.42,sf,'scree'],[sf,.9,'snow'],[.9,1e9,'ridge']].filter(c=>c[1]>c[0]);
  const F=26;
  for(const [fa,fb,z] of cuts){const pt=apat(ztex(z));if(!pt)continue;const tz=ztex(z),ov=tz==='tex_rock'||tz==='tex_scree',a0=ov?.68:tz==='tex_forest'?.5:.8;G.globalCompositeOperation=ov?'overlay':'source-over';let yB=fa<-1e8?1e6:-fa*H,yT=fb>1e8?-1e6:-fb*H;// yT<yB
    const top=Math.max(yt,yT-F),bot=Math.min(yb,yB+F);if(top>=bot)continue;G.fillStyle=pt;
    const strip=(y1,y2,a)=>{const s=Math.max(y1,top),e=Math.min(y2,bot);if(e>s){G.globalAlpha=a;G.fillRect(x0,s,x1-x0,e-s)}};
    strip(yT+F,yB-F,a0);for(let i=0;i<6;i++){const k=(i+.5)/6;strip(yT-F+i*F/3,yT-F+(i+1)*F/3,a0*k);strip(yB+F-(i+1)*F/3,yB+F-i*F/3,a0*k)}}
  G.globalAlpha=1;G.globalCompositeOperation='source-over'}

function drawMass(){W();const H=C.H,gr=G.createLinearGradient(0,40,0,-H);const snow=C.snow;
  gr.addColorStop(0,'#55603f');gr.addColorStop(.2,'#5d5a4a');gr.addColorStop(.45,'#6f6b64');gr.addColorStop(snow?Math.max(.5,GEN[C.lv].snowFrom-.02):.85,'#8c8984');gr.addColorStop(snow?Math.max(.52,GEN[C.lv].snowFrom+.04):.95,snow?'#cfd5dc':'#8c8984');gr.addColorStop(1,snow?'#eef2f6':'#9a958e');
  G.beginPath();G.moveTo(ENV[0][0],900);for(const e of ENV)G.lineTo(e[0],e[1]);G.lineTo(ENV[ENV.length-1][0],900);G.closePath();G.fillStyle=gr;G.fill();
  G.save();G.strokeStyle=snow?'rgba(255,255,255,.55)':'rgba(255,236,200,.4)';G.lineWidth=1.5;G.beginPath();ENV.forEach((e,i)=>i?G.lineTo(e[0],e[1]+1):G.moveTo(e[0],e[1]+1));G.stroke();G.restore();
  G.save();G.beginPath();G.moveTo(ENV[0][0],900);for(const e of ENV)G.lineTo(e[0],e[1]);G.lineTo(ENV[ENV.length-1][0],900);G.closePath();G.clip();drawTex();for(const s of SPECK){G.strokeStyle=`rgba(${snow&&s.y<-H*GEN[C.lv].snowFrom?'255,255,255':'30,28,24'},${.08+s.a*.1})`;G.lineWidth=1.2;G.beginPath();G.moveTo(s.x,s.y);G.lineTo(s.x+s.w,s.y+s.w*.25);G.stroke()}
  const V=VIEW(),vx0=V.x0-120,vx1=V.x1+120,vy0=V.y0-40,vy1=V.y1+160;
  for(const t of TREES){if(t.x<vx0||t.x>vx1||t.y<vy0||t.y>vy1)continue;if(!prop(atint('prop_pine',t.v,'rgba(22,36,28,.5)'),t.x,t.y,44*t.s,t.f)){G.fillStyle='#2f4a2c';G.beginPath();G.moveTo(t.x,t.y-24*t.s);G.lineTo(t.x-8*t.s,t.y);G.lineTo(t.x+8*t.s,t.y);G.fill()}}
  for(const d of BACKD){if(d.x<vx0||d.x>vx1||d.y<vy0||d.y>vy1)continue;prop(atint(d.k,d.v,'rgba(40,46,56,.3)'),d.x,d.y,d.h,d.f)}G.restore();
  for(const w of C.walls){const a=Math.min(w.bx,w.ex)-24,b=Math.max(w.bx,w.ex)+46;G.fillStyle=w.rope?'#77726b':'#57534d';G.beginPath();G.moveTo(a,w.by+4);for(let y=w.by;y>=w.top;y-=14)G.lineTo(a+Math.sin(y*.3)*(w.rope?1:4)+(w.ex-w.bx)*(w.by-y)/(w.by-w.top)*.3,y);
    G.lineTo(b,w.top);for(let y=w.top;y<=w.by;y+=14)G.lineTo(b+Math.sin(y*.21)*(w.rope?1:5),y);G.closePath();G.fill();
    {const pt=apat(w.rope?'tex_slab':'tex_cliff');if(pt){G.save();G.clip();G.globalAlpha=w.rope?.7:.78;G.fillStyle=pt;G.fillRect(a-10,w.top-10,b-a+20,w.by-w.top+20);G.restore()}}
    if(w.rope){const lg=G.createLinearGradient(a,0,b,0);lg.addColorStop(0,'rgba(255,255,255,.0)');lg.addColorStop(.5,'rgba(255,255,255,.12)');lg.addColorStop(1,'rgba(0,0,0,.1)');G.fillStyle=lg;G.fillRect(a,w.top,b-a,w.by-w.top)}
    else{G.strokeStyle='rgba(20,18,16,.35)';G.lineWidth=1.5;for(let i=0;i<7;i++){const x=a+10+i*(b-a-20)/6;G.beginPath();G.moveTo(x,w.top+8);for(let y=w.top+8;y<w.by;y+=18)G.lineTo(x+Math.sin(y*.13+i)*5,y);G.stroke()}}
    if(w.snowy){G.fillStyle='rgba(255,255,255,.55)';G.fillRect(a,w.top-3,b-a,5)}else{G.fillStyle='rgba(255,255,255,.12)';G.fillRect(a,w.top-2,b-a,4)}}
  for(const gp of C.gaps){const pa=C.plats.find(p=>Math.abs(X1(p)-gp.a)<2),pb=C.plats.find(p=>Math.abs(X0(p)-gp.b)<2);if(!pa||!pb)continue;const ya=surf(pa,gp.a),yb=surf(pb,gp.b);
    drawGap(gp,ya,yb)}}
// 穴・クレバス：ふちはぎざぎざの岩（雪）で、中は下へ行くほど暗くなり、底は見えない
function drawGap(gp,ya,yb){const crev=gp.kind==='crev',w=gp.b-gp.a,D=crev?150:125,top=Math.min(ya,yb),sd=gp.a*.37;
  const N=12,L=[],Rr=[];
  // 上は広く、下へ行くほど細くなる。壁はでこぼこ（下の方は暗くて見えない）
  for(let i=0;i<=N;i++){const f=i/N,y=f*D,k=Math.pow(f,.75),wob=Math.sin(f*7+sd)*3;
    const jl=i?(hh(sd+i)-.5)*9:0,jr=i?(hh(sd+i+50)-.5)*9:0;
    L.push([gp.a+w*.4*k+jl+wob,ya+y+(i?(hh(sd+i*3)-.5)*5:0)]);Rr.push([gp.b-w*.36*k+jr+wob,yb+y+(i?(hh(sd+i*5)-.5)*5:0)])}
  L[0]=[gp.a,ya];Rr[0]=[gp.b,yb];
  // 穴のまわりの地面も少しくぼんで、影になる
  {const cx=(gp.a+gp.b)/2,cy=Math.max(ya,yb)+2,rg=G.createRadialGradient(cx,cy,w*.2,cx,cy,w*1.1);rg.addColorStop(0,crev?'rgba(40,80,130,.22)':'rgba(20,14,8,.26)');rg.addColorStop(1,'rgba(0,0,0,0)');G.fillStyle=rg;G.beginPath();G.ellipse(cx,cy,w*1.1,w*.8,0,0,Math.PI);G.fill()}
  const gr=G.createLinearGradient(0,top,0,top+D);
  if(crev){gr.addColorStop(0,'rgba(140,185,222,1)');gr.addColorStop(.3,'rgba(45,95,150,1)');gr.addColorStop(.65,'rgba(10,28,52,1)');gr.addColorStop(1,'rgba(8,18,32,.2)')}
  else{gr.addColorStop(0,'rgba(88,80,68,1)');gr.addColorStop(.3,'rgba(42,38,32,1)');gr.addColorStop(.7,'rgba(14,12,10,1)');gr.addColorStop(1,'rgba(12,11,10,.25)')}
  G.fillStyle=gr;G.beginPath();G.moveTo(L[0][0],L[0][1]);for(const q of L)G.lineTo(q[0],q[1]);for(let i=Rr.length-1;i>=0;i--)G.lineTo(Rr[i][0],Rr[i][1]);G.closePath();G.fill();
  // 内側の壁のでこぼこ（岩の層・氷のすじ）
  G.save();G.clip();G.lineWidth=1.2;
  for(let k=0;k<5;k++){const y0=top+8+k*(D*.55/5)+hh(sd+k)*6,al=.3*(1-k/6);
    if(crev){G.strokeStyle=`rgba(210,235,255,${al})`;G.beginPath();G.moveTo(gp.a,y0);G.lineTo(gp.a+w*.3,y0+6+hh(sd+k+9)*8);G.stroke();G.beginPath();G.moveTo(gp.b,y0+4);G.lineTo(gp.b-w*.3,y0+12+hh(sd+k+19)*8);G.stroke()}
    else{G.strokeStyle=`rgba(15,12,8,${al+.1})`;G.beginPath();G.moveTo(gp.a-2,y0);G.lineTo(gp.a+w*.35,y0+3+hh(sd+k+9)*5);G.stroke();G.strokeStyle=`rgba(190,175,150,${al*.6})`;G.beginPath();G.moveTo(gp.b+2,y0+5);G.lineTo(gp.b-w*.3,y0+7+hh(sd+k+19)*5);G.stroke()}}
  // 片側は光が当たり、もう片側は影になる
  const sh=G.createLinearGradient(gp.a,0,gp.b,0);sh.addColorStop(0,'rgba(0,0,0,.28)');sh.addColorStop(.5,'rgba(0,0,0,0)');sh.addColorStop(1,crev?'rgba(200,230,255,.12)':'rgba(255,240,210,.08)');G.fillStyle=sh;G.fillRect(gp.a-10,top,w+20,D);G.restore();
  // ふち：ぎざぎざの岩、またはせり出した雪
  for(const [x,y,s] of [[gp.a,ya,1],[gp.b,yb,-1]]){
    if(crev){G.fillStyle='#f3f8fc';G.beginPath();G.moveTo(x-s*14,y-2);G.quadraticCurveTo(x-s*2,y-6,x+s*5,y+1);G.quadraticCurveTo(x+s*2,y+6,x-s*4,y+5);G.lineTo(x-s*14,y+4);G.closePath();G.fill();
      G.fillStyle='rgba(120,170,215,.55)';G.beginPath();G.moveTo(x+s*5,y+1);G.quadraticCurveTo(x+s*1,y+7,x-s*4,y+5);G.lineTo(x-s*1,y+3);G.closePath();G.fill()}
    else{G.fillStyle='#6d665b';G.beginPath();G.moveTo(x-s*12,y);G.lineTo(x+s*1,y-1);G.lineTo(x+s*4,y+4);G.lineTo(x+s*1,y+9);G.lineTo(x+s*3,y+15);G.lineTo(x-s*3,y+20);G.lineTo(x-s*12,y+12);G.closePath();G.fill();
      G.strokeStyle='rgba(235,225,205,.45)';G.lineWidth=1.2;G.beginPath();G.moveTo(x-s*12,y);G.lineTo(x+s*1,y-1);G.lineTo(x+s*4,y+4);G.stroke();
      G.strokeStyle='rgba(20,16,12,.5)';G.beginPath();G.moveTo(x+s*4,y+4);G.lineTo(x+s*1,y+9);G.lineTo(x+s*3,y+15);G.lineTo(x-s*3,y+20);G.stroke()}}}
// 道ぞいの地形：道の下の切り通しの影、道の上の土手、斜面のけば（短い線）、つづら折りの尾根の線
function hh(x){const s=Math.sin(x*12.9898)*43758.5453;return s-Math.floor(s)}
function drawRelief(){const V=VIEW(),vx0=V.x0-60,vx1=V.x1+60;G.lineCap='round';
  const below=(p,x,y)=>{let m=999;for(const q of C.plats){if(q===p||x<X0(q)||x>X1(q))continue;const d=surf(q,x)-y;if(d>4&&d<m)m=d}return m};
  for(const p of C.plats){const a=p.pts;if(p.bridge||p.cr||X1(p)<vx0||X0(p)>vx1)continue;
    // 道の下の影と、道の上の土手
    G.strokeStyle='rgba(255,246,226,.3)';G.lineWidth=1.4;G.beginPath();a.forEach((q,i)=>i?G.lineTo(q[0],q[1]-5):G.moveTo(q[0],q[1]-5));G.stroke();
    // 道の下の斜面：道にそった細い段の線（とぎれとぎれ）と、まばらなけば（下の道にかからない長さ）
    const x0=Math.max(X0(p),vx0)+4,x1=Math.min(X1(p),vx1)-4;
    for(const [off,al] of [[50,.3],[64,.18]]){G.strokeStyle=`rgba(28,20,12,${al})`;G.lineWidth=1.5;G.beginPath();let on=false;
      for(let x=x0;x<x1;x+=6){const y=surf(p,x)+off+Math.sin(x*.05+off)*2.5,ok=hh(Math.floor(x/34)*7+off)>.3&&below(p,x,surf(p,x))>off+14;if(ok){on?G.lineTo(x,y):G.moveTo(x,y);on=true}else on=false}G.stroke()}
    G.strokeStyle='rgba(28,20,12,.4)';G.lineWidth=1.3;G.beginPath();
    for(let x=x0;x<x1;x+=9+hh(x)*16){const y=surf(p,x)+44,L=Math.min(5+hh(x+3)*hh(x+11)*26,below(p,x,y)-12);if(L<4)continue;const sl=(surf(p,x+4)-surf(p,x-4))/8,ang=Math.sign(sl||1)*(.15+hh(x+5)*.45);G.moveTo(x,y);G.lineTo(x+ang*L,y+L)}
    G.stroke()}
  // つづら折りの曲がり角を結ぶ尾根の線（外側に、けばをつける）
  const cs=[];for(const p of C.plats)for(const q of C.plats){if(p.id>=q.id)continue;for(const [e1,e2,sd] of [[p.pts[0],q.pts[0],-1],[p.pts[p.pts.length-1],q.pts[q.pts.length-1],1]])if(Math.hypot(e1[0]-e2[0],e1[1]-e2[1])<3)cs.push({x:e1[0],y:e1[1],sd})}
  for(const sd of [-1,1]){const L=cs.filter(c=>c.sd===sd).sort((a,b)=>b.y-a.y);
    for(let i=0;i<L.length;i++){let nx=null;for(let j=0;j<L.length;j++){const c=L[j];if(c.y<L[i].y-20&&L[i].y-c.y<260&&Math.abs(c.x-L[i].x)<140&&(!nx||c.y>nx.y))nx=c}
      const A=L[i],ox=sd*16;
      if(Math.max(A.x,nx?nx.x:A.x)<vx0||Math.min(A.x,nx?nx.x:A.x)>vx1)continue;
      const B=nx||{x:A.x+sd*10,y:A.y-60};const mx=(A.x+B.x)/2+ox*1.6,my=(A.y+B.y)/2;
      G.strokeStyle='rgba(36,26,16,.5)';G.lineWidth=2.2;G.beginPath();G.moveTo(A.x+ox*.5,A.y+12);G.quadraticCurveTo(mx,my,B.x+ox*.5,B.y+12);G.stroke();
      G.strokeStyle='rgba(28,20,12,.4)';G.lineWidth=1.3;G.beginPath();
      for(let k=0;k<=10;k++){const f=k/10,u=1-f,x=u*u*(A.x+ox*.5)+2*u*f*mx+f*f*(B.x+ox*.5),y=u*u*(A.y+12)+2*u*f*my+f*f*(B.y+12),l=8+hh(x+y)*10;G.moveTo(x+sd*2,y);G.lineTo(x+sd*l,y+l*.7)}
      G.stroke();
      G.strokeStyle='rgba(255,246,226,.26)';G.lineWidth=1.4;G.beginPath();G.moveTo(A.x+ox*.5-sd*2,A.y+10);G.quadraticCurveTo(mx-sd*2,my-2,B.x+ox*.5-sd*2,B.y+10);G.stroke()}}
  G.lineCap='butt'}
// 道の手前の地面：道の下に厚みのある土・岩・雪をかき、道がその上を通っているように見せる
const GCOL={forest:['#5c4a35','#3d3023'],rock:['#6b655c','#433f39'],scree:['#7a736a','#4d4842'],snow:['#e4ecf3','#a9bccd']};
function drawGround(p){const a=p.pts,ym=surf(p,(X0(p)+X1(p))/2),zz=zoneAt(ym),zk=zz==='ridge'?(C.snow?'snow':'rock'):zz,col=GCOL[zk]||GCOL.rock,snow=zk==='snow';
  const thick=x=>{let m=999;for(const q of C.plats){if(q===p||x<X0(q)||x>X1(q))continue;const d=surf(q,x)-surf(p,x);if(d>4&&d<m)m=d}const e=Math.min(x-X0(p),X1(p)-x),tp=Math.min(1,e/34),tq=.25+.75*tp*tp*(3-2*tp);return Math.max(4,Math.min((30+hh(Math.floor(x/23))*14)*tq,m-12))};
  const top=[],bot=[];for(let x=X0(p);x<=X1(p)+.01;x+=Math.min(6,Math.max(.5,X1(p)-x))){const y=surf(p,x);top.push([x,y]);bot.push([x,y+thick(x)+(hh(x*.7)-.5)*5])}
  const path=(k)=>{G.beginPath();G.moveTo(top[0][0],top[0][1]);for(const q of top)G.lineTo(q[0],q[1]);for(let i=bot.length-1;i>=0;i--){const q=bot[i],t=top[i];G.lineTo(q[0],t[1]+(q[1]-t[1])*k)}G.closePath()};
  // 影 → 地面 → 模様 → 下の暗がり → 上のふちの明るさ
  G.fillStyle='rgba(0,0,0,.22)';G.save();G.translate(0,5);path(1);G.fill();G.restore();
  G.fillStyle=col[0];path(1);G.fill();
  const pt=apat(zk==='forest'?'tex_rock':ztex(zk));if(pt){G.save();path(1);G.clip();G.globalCompositeOperation=snow?'source-over':'overlay';G.globalAlpha=snow?.45:.7;G.fillStyle=pt;G.fillRect(X0(p)-4,Math.min(...top.map(q=>q[1]))-4,X1(p)-X0(p)+8,60);G.restore()}
  G.fillStyle=col[1];G.globalAlpha=.55;G.save();path(1);G.clip();G.beginPath();for(let i=0;i<bot.length;i++){const q=bot[i],t=top[i],y=t[1]+(q[1]-t[1])*.55;i?G.lineTo(q[0],y):G.moveTo(q[0],y)}for(let i=bot.length-1;i>=0;i--)G.lineTo(bot[i][0],bot[i][1]+6);G.closePath();G.fill();G.restore();G.globalAlpha=1;
  // 地面の手前に出た石・根・雪のかたまり
  for(let i=2;i<top.length-2;i+=3){const x=top[i][0],h=hh(x*1.3);if(h<.62)continue;const y=top[i][1]+(bot[i][1]-top[i][1])*(.3+hh(x+2)*.5);
    G.fillStyle=snow?'rgba(255,255,255,.55)':zk==='forest'?'rgba(70,52,34,.7)':'rgba(150,142,130,.6)';G.beginPath();G.ellipse(x,y,2+h*3,1.4+h*1.6,0,0,7);G.fill();
    if(!snow){G.fillStyle='rgba(0,0,0,.25)';G.beginPath();G.ellipse(x,y+1.6,2+h*3,.8,0,0,7);G.fill()}}
  // 上のふち：森は草、雪はせり出した雪、岩場は小石
  G.lineCap='round';
  if(zk==='forest'){G.strokeStyle='rgba(98,124,58,.9)';G.lineWidth=1.2;G.beginPath();for(let i=0;i<top.length;i++){const [x,y]=top[i];if(hh(x*2.1)<.35)continue;const l=2+hh(x)*4;G.moveTo(x,y+3);G.lineTo(x+(hh(x+1)-.5)*3,y+3-l)}G.stroke()}
  else if(snow){G.strokeStyle='#f7fbff';G.lineWidth=3.2;G.beginPath();top.forEach((q,i)=>i?G.lineTo(q[0],q[1]+3):G.moveTo(q[0],q[1]+3));G.stroke()}
  else{G.fillStyle='rgba(120,112,100,.9)';for(let i=0;i<top.length;i++){const [x,y]=top[i];if(hh(x*3.3)<.7)continue;G.beginPath();G.arc(x,y+4,1.2+hh(x)*1.4,0,7);G.fill()}}
  G.lineCap='butt'}
/* ---- 道具の標識：危険を黄色の三角、必要な道具を青い丸の絵記号で示す（安全標識の決まりにならった形）
   絵記号：game-icons.net（climb・rope、CC BY 3.0）、Material Design Icons（lungs・cyl・snow・cleat、Apache License 2.0） ---- */
const PICTO={"climb":{"vb":512,"d":"m90.67 25l96.83 144.3l-1.5-24.6L105.7 25zM131 25l156.2 123.1l-5-41.8l121.5 129.5L435 487h51.7V25zm70.5 98.2l3.6 61.8c-5 7.4-24.1 32.5-56.9 36.8c-4.1.5-7.2 4-7.2 8.2c0 0-.8 37.2 45.7 83.1l34.7-55.7c-7-7.3-14-16.5-21.5-28.7l27.6-30.1c1.8-1.9 2.5-4.4 2.1-7L218 121.4c-2.7-11.2-16.9-7.5-16.5 1.8m-69.8 27c-9.2 0-16.9 3.8-20.8 10.3c-7.1 11.8-.1 29.1 15.8 38.6s34.5 7.4 41.5-4.5s-.1-29.1-15.9-38.5c-6.5-3.8-13.7-5.9-20.6-5.9m155.5 76.2l-42.6 32.7l-12.1 80.1c12.4 3.1 25.4 4 38.3 2.2l22.5-3.1l45.9 50.4c1.9 2 4.6 3 7.3 2.6l29-4c11.2-3.3 7.2-16.5-1.4-16.6l-21.4.7l-30.6-66.1c-1.1-2.2-3-3.8-5.3-4.5l-38.7-11.2l22.6-19.4L353 289c4.7 1.5 9.3-1.1 10.8-5.3l10.5-34c1.7-11.3-11.7-13.6-15.5-6l-8.1 17.1l-53.9-34.8c-3.2-1.8-6.8-1.5-9.6.4M223.9 285l-24.3 38.9c5.3 3.8 11 7.1 16.9 9.7zm19 74.3L274.4 487h12.8l-31.4-127.4q-6.45.15-12.9-.3"},"rope":{"vb":512,"d":"M248.9 57.48c0 3.7.2 7.9 1.1 12.6c20.6-.3 43 .3 61.4 2.1c-.4-4.3-.4-8.3.2-12.1c-22.7-2.4-41.8-3.3-62.7-2.6m-18 1c-30.5 2.3-57.8 7.8-78.9 15.2c1.5 2.6 3.5 5.7 5.6 9.2c18.1-5.9 44.5-10.2 74.3-12c-.7-4.6-1-8.8-1-12.4m98.5 4.2c-.5 3.2-.4 7.1.6 11.9c17.3 2.8 31 6.6 39.8 11.1c6.2-2.2 12.7-3.5 19-4.1c-18.7-10.1-40.6-15.6-59.4-18.9m-194.2 18c-7.4 3.7-13.5 7.6-17.9 11.4c-6.8 6-9.2 11.22-9.2 15.82c2.9 14.4 16.6 21.4 28 26.7c3.6-7.3 7.9-14.2 13.3-20.3c-10.4-4.1-15.9-8.9-16-13.8c0-3.42 2.6-6.82 7.6-10.12c-2.1-3.4-4.1-6.6-5.8-9.7m243.9 20.92c-3.4 5.5-13.3 10.6-28.4 14.9c2.5 8.6 3.3 17 3.6 25.4c15.8-5 33.1-11.3 45.4-21.9c5.4-5.5 10.7-12.1 8.6-19.4c-9.6-2.12-19.9-1.52-29.2 1m-203.6 13.8c-13.2 8.3-21.9 21.6-27.6 37.8c.9 14.7 1.6 34.9 13 45.5c4.4-31.8 21.3-64.2 39.6-81.5c-8.2-7.8-16.5-7.1-25-1.8m157.5 5.3c-17.9 3.5-39.2 5.8-61.7 6.7c-6.6 12.4-6.9 17.5-8.3 27.4c26.7-.5 51.7-3.5 73.2-8.3c-.2-9-.3-17.6-3.2-25.8m-116.2 6c-9.2 7.6-16.3 15.7-21.7 24c15.4 2.3 32.1 3.8 49.7 4.2c1.5-9.6 2.2-16.8 6.4-27.1c-11.7 0-23.3-.4-34.4-1.1m-120.36.1c-10.37 22.3 13.36 36.6 28.26 44c1.2-6.5 2.8-13.1 4.8-19.4c-13-6.4-25.3-13.4-33.06-24.6m318.16 3.9c-9.5 8.9-22 15.9-32 20.2c2.9 10 3.6 20.3 1 29.7c11.6-4.6 21-9.8 27.4-15.2c7.8-6.4 11-12.5 11.2-18.2c.2-5.1-2.1-10.5-7.6-16.5m-48.9 26.5c-19.5 6.4-42.7 11.1-68.1 13.6c-8.2 7.1-8.3 18.1-7.2 27.2c24.3-1.2 46.8-4.3 66-9c10.2-11.2 13-18.5 9.3-31.8m-279.88 7.4c-16.43 29.7 13.58 45.8 34.28 54.7c.2-9.6.7-19.7 1.8-29.8c-13.9-7.3-26.6-14.2-36.08-24.9m348.98.6c-6.3 9.9-14.8 16.8-24 22.2c2.1 7.4 2.3 14.4.5 21.1c11.6-6.9 26.5-19.5 26.6-32.6c0-3.5-1-7-3.1-10.7m-248.4 2.4c-2.8 7.2-4.7 14.4-6 21.8c5.1 1.1 10.4 2.1 15.9 3.1c.4-8.7 2.7-16 7.3-22.4c-5.9-.7-11.6-1.5-17.2-2.5m39.8 4.5c-7.2 6.4-13 14.6-11.9 23c20.9 2.4 38.8 3.5 58 3.4c-.6-9.6-.5-17.9 2.6-26c-16.3.7-33.6.5-48.7-.4M63.79 194.2c-5.2 10.1-1.05 22.2 4.29 29.4c1.34-4 2.89-8.8 4.97-14.3c-4.05-4.7-7.22-9.7-9.26-15.1m330.81 1.4c-21.7 8.8-47.2 14.4-67.5 17.2c-6.3 6.7-3.7 16-2.4 23.4c24.5-3.9 46.3-9.7 64.1-16.8c2.8-7.6 7.3-16.4 5.8-23.8m-255.5 3c-1.7 20.8-1.1 41.8-.9 58.8c4.9 20.2 23.5 7.1 23.5 4.4c-.3-12.2-1.8-27.1-1.7-43.3c-10.2-5.3-16.7-11.2-20.9-19.9m303.2 8.4c-.9 1-1.8 1.9-2.8 2.8c1.4 10.5 1.7 22.4 1.4 32c4.7-5.6 7-11.1 7.3-16.7c.3-5.8-1.5-11.8-5.9-18.1m-264 .4c-.5 9.6-.3 19.1.2 28.3c10.6 1.8 21.9 3.3 33.6 4.3c-2.1-9.6-2.2-18.6 2-26.8c-12.5-1.4-24.4-3.4-35.8-5.8m127.8 7.6c-25.5 1.7-47.4 1.9-70.7.3c-9.1 6.9-6.9 18.2-3.9 26c25.4 1.1 51.8 0 75.3-2.7c-1.3-8.4-2.6-15.9-.7-23.6m-218.49 7.1c-1.93 5.7-3.42 10.6-5.27 15.4c13.3 9.2 24.56 15.3 37.86 20.8c-.1-6-.2-12.6-.3-19.6c-12.4-4.8-23.26-10.3-32.29-16.6m335.09.6c-16.5 9.8-33.3 16.3-50.3 21.3c-1.4 11.2-4.9 22-1.1 31.8c16.4-4 32.7-9.4 46.9-16.9c4.9-11.3 5.1-26.1 4.5-36.2m38.3 23.7c1.3 4.8 1.8 9.9 1.7 15c6.7-3.2 13.7-3.8 20.1-1.2c0-6.3-.8-12.6-2.4-18.8c-5.2-14.1-21.7-5.2-19.4 5M53.99 234.8c-3.31 5.4-4.88 10.7-4.88 16c2.71 17.2 12 26.6 24.31 35.3c-.92-10.1 1.9-20.1 7.91-27.4c-10.73-7.3-20.11-14.4-27.34-23.9m298.81 14.3c-18 4.1-37.6 7.2-58.5 8.9c-7.4 7.5-7.7 18.4-4.3 27.6c22.7-.5 44-2.7 63.2-6.1c-1.8-10-1.6-21.5-.4-30.4m-173.4 5c.5 7.1-.1 15.4-4 20.9c5.1 1.1 10.4 2.2 15.8 3.2c-1.1-7.9-1.2-15.3 1.5-22.1c-4.5-.6-9-1.3-13.3-2m32.7 4c-5.8 6.5-3.4 16.3-1.8 23.1c21.7 2.7 40.8 4.2 60.9 4.5c-1.8-9.2-1.6-18.1 1.2-26.4c-20.1.8-42.1.3-60.3-1.2m235.3 2.6c-11.1 9.2-24.8 16.7-36 21.3c-2.2 7-.4 13.4 1.2 19.6c14.3-6.1 26-13 34.7-20.2c-.5-7 1.4-14.4.1-20.7m-349.96 7c-9.27 8.4-5.52 22.6-2.7 30.7c13.96 6.6 29.76 11.9 43.16 15.6c-2.4-10.8-2.3-20.6 2.9-29.3c-15.8-5.2-29.9-10.3-43.36-17m375.86 8.8c-20.1 14.4-27.9 35-44.1 52.7c2.7 7 6.2 13.1 9.2 19.4c20.3-20.6 36.1-43.9 42-68c-1.9-2.2-4.5-4.7-7.1-4.1m-80.9 12.2c-20.7 6.3-44.7 10.8-70.9 13.2c-3.9 7.1-.5 16.1 1.7 22.5c27.1-3.5 51.7-9.2 72.5-16.3c-1.8-6.8-3.4-12.9-3.3-19.4m-232.9 1.2c-9 9-3.9 22-.3 29.1c17.7 3.7 37 6.4 57.4 8c-2.8-9.1-3-18.6.4-26.8c-20.3-2.4-39.6-5.9-57.5-10.3m77.9 12.3c-7.9 6.9-4.9 18.4-.6 26c22.7.8 47.2.1 68.1-1.8c-2.4-7.7-4-15.8-2.9-23.2c-23.6.8-43.5.6-64.6-1M51.5 359c.46 7.7 3.53 15.5 6.97 21.5c19.87-17.9 41.63-25.4 65.13-20.2c.9-6.9 4.6-13.9 8.8-18.6c-28.2-7.4-60.89.3-80.9 17.3m362.8-15.1c-10.8 9.8-22.9 19-35.6 27.2c3.4 5.9 7.6 11.7 10.4 17.2c12.5-8.1 24.4-17 35.4-26.7c-2.2-4.4-8.1-19.4-10.2-17.7m-262.2 4.6c-6.4 4.7-11.1 10.2-10.8 17.5c18.5 7.5 37.1 19.4 56.3 31.2c1.3-6 3.5-14.1 6.3-19.6c-16.5-10.3-33.6-21.3-51.8-29.1M36.81 376.4c-6.69 11.2-9.67 24.8-6.04 38.5c1.92 7.2 5.61 14.2 11.05 20.8c3.15-7.2 6.85-12.5 13.04-15.9c-4.23-6.3-6.36-13.8-5.46-20.8c-5.67-6.8-9.89-14.7-12.59-22.6m326.49 4.1c-19.4 11-39.4 19.7-57.8 24.9c-1.8 5.3-2.4 12.2-.5 20.9c22.2-5.6 45.9-15.5 68.7-28.6c-3.3-6.4-7-11.5-10.4-17.2m-144.2 6.4c-3.1 5.6-5.1 11.7-3.4 21.2c22.4 12.8 46.1 23 71.6 21.2c-1.4-7.1-1.7-13.8-1-20c-22 1.6-43.9-8.6-67.2-22.4M61.46 453c4.6 3.2 10.89 1.9 13.98-2.7c3.09-4.7 1.78-10.9-2.91-14c-11.83-7.4-18.76 11.4-11.07 16.7"},"lungs":{"vb":24,"d":"M15.47 3.11C15 2.85 14.37 3.05 14.11 3.54C14.04 3.68 14 3.84 14 4V6.59L13.29 5.88C13.1 5.69 13 5.44 13 5.18V1H11V5.17C11 5.44 10.9 5.69 10.71 5.88L10 6.59V4C10 3.44 9.54 3 9 3C8.83 3 8.67 3.04 8.53 3.11C4.72 5 2 9.97 2 15.77C2 17.67 2.33 19.55 3 21.32C3.19 21.85 3.76 22.13 4.29 21.94C4.34 21.92 4.39 21.9 4.44 21.87L9.5 19.07C9.81 18.9 10 18.56 10 18.19V9.41L11.3 8.12C11.69 7.73 12.32 7.73 12.71 8.12L14 9.42V18.2C14 18.56 14.21 18.9 14.5 19.08L19.58 21.88C20.07 22.14 20.68 21.96 20.94 21.46C20.96 21.42 21 21.37 21 21.32C21.67 19.55 22 17.67 22 15.77C22 9.97 19.29 5 15.47 3.11Z"},"cyl":{"vb":24,"d":"M16,9V14L16,20A2,2 0 0,1 14,22H10A2,2 0 0,1 8,20V14L8,9C8,7.14 9.27,5.57 11,5.13V4H9V2H15V4H13V5.13C14.73,5.57 16,7.14 16,9Z"},"snow":{"vb":24,"d":"M20.79,13.95L18.46,14.57L16.46,13.44V10.56L18.46,9.43L20.79,10.05L21.31,8.12L19.54,7.65L20,5.88L18.07,5.36L17.45,7.69L15.45,8.82L13,7.38V5.12L14.71,3.41L13.29,2L12,3.29L10.71,2L9.29,3.41L11,5.12V7.38L8.5,8.82L6.5,7.69L5.92,5.36L4,5.88L4.47,7.65L2.7,8.12L3.22,10.05L5.55,9.43L7.55,10.56V13.45L5.55,14.58L3.22,13.96L2.7,15.89L4.47,16.36L4,18.12L5.93,18.64L6.55,16.31L8.55,15.18L11,16.62V18.88L9.29,20.59L10.71,22L12,20.71L13.29,22L14.7,20.59L13,18.88V16.62L15.5,15.17L17.5,16.3L18.12,18.63L20,18.12L19.53,16.35L21.3,15.88L20.79,13.95M9.5,10.56L12,9.11L14.5,10.56V13.44L12,14.89L9.5,13.44V10.56Z"},"cleat":{"vb":24,"d":"M21 8C20.76 8 20.53 8 20.3 8L20.25 7.97C18.14 7.84 16.38 7.17 15.53 6.23L14 7C13.95 7.1 13.89 7.19 13.84 7.28C14.55 7.89 15 8.65 15 9.5C15 9.83 14.91 10.14 14.79 10.45L12.92 8.58C12.7 8.83 12.47 9.07 12.22 9.29L14.25 11.32C14.04 11.57 13.8 11.79 13.5 12L11.43 9.91C11.14 10.11 10.85 10.28 10.55 10.45L12.58 12.5C12.25 12.63 11.89 12.74 11.5 12.82L9.59 10.91C9.25 11.05 8.91 11.18 8.56 11.29L10.26 13C10.17 13 10.09 13 10 13C8.5 13 7.2 12.54 6.28 11.82C5.46 11.95 4.68 12 4 12C2 12 2 15 2 15V15C2 16.11 2.89 17 4 17H4V18C4 18.55 4.45 19 5 19S6 18.55 6 18V17H7V18C7 18.55 7.45 19 8 19S9 18.55 9 18V17H10V18C10 18.55 10.45 19 11 19S12 18.55 12 18V17H15V18C15 18.55 15.45 19 16 19S17 18.55 17 18V17H18V18C18 18.55 18.45 19 19 19S20 18.55 20 18V17H21C21 17 22 17 22 12.5C22 9 21 8 21 8Z"}};const PP={};function pp(k){return PP[k]||(PP[k]=new Path2D(PICTO[k].d))}
const SIGNPIC={rope:['climb','rope'],oxy:['lungs','cyl'],cramp:['snow','cleat']};
function glyph(k,cx,cy,sz,col){const v=PICTO[k].vb;G.save();G.translate(cx-sz/2,cy-sz/2);G.scale(sz/v,sz/v);G.fillStyle=col;G.fill(pp(k));G.restore()}
function drawPictoSign(s,y){const [hz,eq]=SIGNPIC[s.icon],w=64,h=34,x0=s.x-w/2,y0=y-88;
  G.fillStyle='rgba(0,0,0,.25)';G.fillRect(x0+2,y0+2,w,h);
  const mg=G.createLinearGradient(0,y0,0,y0+h);mg.addColorStop(0,'#fbfaf6');mg.addColorStop(1,'#dcd8ce');G.fillStyle=mg;G.strokeStyle='#5a5650';G.lineWidth=1.2;G.beginPath();G.roundRect(x0,y0,w,h,2.5);G.fill();G.stroke();
  G.fillStyle='#8a857c';for(const bx of [x0+3,x0+w-3])for(const by of [y0+3,y0+h-3]){G.beginPath();G.arc(bx,by,.9,0,7);G.fill()}
  // 黄色の三角（この先の危険）
  const tx=x0+17,ty=y0+h/2+1;G.fillStyle='#f3c300';G.strokeStyle='#111';G.lineWidth=1.8;G.lineJoin='round';G.beginPath();G.moveTo(tx,ty-13);G.lineTo(tx+13.5,ty+10.5);G.lineTo(tx-13.5,ty+10.5);G.closePath();G.fill();G.stroke();glyph(hz,tx,ty+3,12.5,'#111');
  // 青い丸（使う道具）
  const cx=x0+w-17,cy=y0+h/2;G.fillStyle='#1f5fae';G.beginPath();G.arc(cx,cy,13,0,7);G.fill();G.strokeStyle='#fff';G.lineWidth=1.1;G.beginPath();G.arc(cx,cy,11.4,0,7);G.stroke();glyph(eq,cx,cy,15.5,'#fff')}
function drawTrails(){W();const V=VIEW(),vx0=V.x0-140,vx1=V.x1+140;for(const d of DECO){if(d.x<vx0||d.x>vx1)continue;prop(aimg(d.k,d.v),d.x,d.y,d.h,d.f,d.k==='prop_pine'?6:3)}
  drawRelief();
  // 道の手前の地面（道は、この地面の上の面を走る）。高い所の道から順にかき、下の道が手前に来るようにする
  for(const p of C.plats.slice().sort((a,b)=>Math.min(...a.pts.map(q=>q[1]))-Math.min(...b.pts.map(q=>q[1]))))if(!p.bridge&&!p.cr&&X1(p)>vx0&&X0(p)<vx1)drawGround(p);
  for(const p of C.plats){const a=p.pts;if(p.bridge||p.cr)continue;
    G.lineJoin='round';G.lineCap='round';
    G.strokeStyle=p.col;G.lineWidth=6;G.beginPath();a.forEach((q,i)=>i?G.lineTo(q[0],q[1]+2):G.moveTo(q[0],q[1]+2));G.stroke();
    G.strokeStyle='rgba(255,248,232,.35)';G.lineWidth=1.2;G.beginPath();a.forEach((q,i)=>i?G.lineTo(q[0],q[1]-.5):G.moveTo(q[0],q[1]-.5));G.stroke();
    for(let i=1;i<a.length;i++){const dx=a[i][0]-a[i-1][0],dy=a[i][1]-a[i-1][1];if(Math.abs(Math.atan2(dy,dx))*180/Math.PI>48&&Math.abs(Math.atan2(dy,dx))*180/Math.PI<132&&false){G.fillStyle='#625d56';const lo=a[i-1][1]>a[i][1]?a[i-1]:a[i],hi=lo===a[i]?a[i-1]:a[i];G.beginPath();G.moveTo(lo[0],lo[1]);G.lineTo(hi[0],hi[1]);G.lineTo(hi[0],lo[1]+4);G.closePath();G.fill();G.strokeStyle='#3d3a35';G.lineWidth=1.5;G.stroke()}}
    for(const s of p.scree||[])for(let x=s[0];x<s[1];x+=5){const y=surf(p,x);G.fillStyle='#7d776d';G.beginPath();G.arc(x+(x*7%4),y+1-(x*13%3),1.8+(x%3)*.6,0,7);G.fill()}
    for(const s of p.ice||[]){G.strokeStyle='rgba(170,215,245,.95)';G.lineWidth=6;G.beginPath();for(let x=s[0];x<=s[1];x+=4){const y=surf(p,x)+2;x===s[0]?G.moveTo(x,y):G.lineTo(x,y)}G.stroke();
      G.strokeStyle='rgba(255,255,255,.9)';G.lineWidth=1.2;G.beginPath();for(let x=s[0]+6;x<s[1];x+=14){const y=surf(p,x);G.moveTo(x,y);G.lineTo(x+5,surf(p,x+5))}G.stroke()}
    for(const L of p.logs||[]){const y=surf(p,L);G.save();G.translate(L,y-8);G.rotate(Math.atan2(surf(p,L+5)-surf(p,L-5),10));const v3=Math.round(L)+C.vseed,i3=aimg('prop_log3d',v3),im=aimg('prop_log',v3);if(i3){const w=112,h=w*i3.height/i3.width;if(v3%2)G.scale(-1,1);G.drawImage(i3,-w/2,10-h,w,h)}else if(im){G.drawImage(im,-32,-12,64,22)}else{G.fillStyle='#6b4a2c';G.beginPath();G.roundRect(-20,-8.5,40,17,8);G.fill();G.fillStyle='#c79a63';G.beginPath();G.ellipse(19,0,4,8,0,0,7);G.fill()}G.restore()}}
  for(const o of C.posts||[]){{const sn=zoneAt(o.y)==='snow'||(zoneAt(o.y)==='ridge'&&C.snow);if(prop(aimg(sn?'prop_boulder_snow':'prop_boulder',Math.round(o.x)+C.vseed),o.x,o.y+15,32,o.x%2<1))continue}G.fillStyle='#6b665e';G.strokeStyle='#3d3a35';G.lineWidth=1.2;G.beginPath();G.moveTo(o.x-6,o.y+14);G.lineTo(o.x-4,o.y-12);G.lineTo(o.x+3,o.y-15);G.lineTo(o.x+6,o.y+14);G.closePath();G.fill();G.stroke()}
  // 「この先 川」「この先 一枚岩」などの立て看板は出さない（先生の希望）。出すときは SIGNS_ON を true にする
  if(SIGNS_ON)for(const s of C.signs){const p=PL[s.p],y=surf(p,s.x);if(!prop(aimg('prop_sign',Math.round(s.x)+C.vseed),s.x,y+3,78)){G.strokeStyle='#4a3a28';G.lineWidth=2.5;G.beginPath();G.moveTo(s.x,y);G.lineTo(s.x,y-50);G.stroke()}
    if(s.icon&&SIGNPIC[s.icon]){drawPictoSign(s,y);continue}
    G.font='bold 8px "BIZ UDPGothic"';const w=Math.max(G.measureText(s.t[0]).width,G.measureText(s.t[1]).width)+10;G.fillStyle='rgba(244,239,228,.95)';G.strokeStyle='#4a3a28';G.lineWidth=1;G.beginPath();G.rect(s.x-w/2,y-72,w,24);G.fill();G.stroke();
    G.fillStyle='#222';G.textAlign='center';G.fillText(s.t[0],s.x,y-62);G.font='7px "BIZ UDPGothic"';G.fillText(s.t[1],s.x,y-52);G.textAlign='left'}
  const sp=PL[C.summitPlat],sy=surf(sp,C.summit),sx=C.summit+16;
  if(prop(aimg('prop_summit',C.vseed),sx,sy+5,88)){G.fillStyle='rgba(20,16,12,.88)';G.font='bold 11px "BIZ UDPGothic"';G.textAlign='center';G.fillText('山',sx,sy-58);G.fillText('頂',sx,sy-45);G.textAlign='left'}
  else{G.strokeStyle='#4a3a28';G.lineWidth=3;G.beginPath();G.moveTo(C.summit,sy);G.lineTo(C.summit,sy-46);G.stroke();G.fillStyle='#f4efe4';G.fillRect(C.summit-2,sy-46,44,20);G.fillStyle='#222';G.font='bold 11px "BIZ UDPGothic"';G.fillText('山頂',C.summit+8,sy-32)}}
function drawHolds(pass){W();if(isFlat()){flHolds(pass);return}const cl=S.cl;for(const w of C.walls){if(w.rope)continue;const active=cl&&cl.w===w&&S.mode==='climb';const kt={};
    if(active&&!cl.mv&&usedKeys)for(const l of LIMBS){const h=keyTarget(l);if(h)(kt[h.id]=kt[h.id]||[]).push(KEYL[l])}
    for(const h of w.holds){if(h.gone)continue;const can=active&&!occupied(h)&&!cl.mv&&LIMBS.some(l=>canMove(l,h));
      if(!pass&&h.snow&&!h.seen){G.fillStyle='#eef2f6';G.beginPath();G.ellipse(h.x,h.y-1,7,5,0,0,7);G.fill();continue}
      if(can&&pass){G.fillStyle='rgba(255,226,138,.22)';G.beginPath();G.arc(h.x,h.y,8.5,0,7);G.fill();G.strokeStyle='#ffe28a';G.lineWidth=1.6;G.stroke()}
      if(!pass||can){G.fillStyle=h.wet?'#6f7a86':h.loose?'#a39684':'#9a9184';G.beginPath();G.ellipse(h.x,h.y,6.2,4.3,0,0,7);G.fill();G.fillStyle='rgba(255,255,255,.35)';G.beginPath();G.ellipse(h.x-1,h.y-1.3,3,1.3,0,0,7);G.fill();
        if(h.wet){G.fillStyle='rgba(190,225,255,.7)';G.beginPath();G.ellipse(h.x+1.5,h.y-1.6,2.2,1,0,0,7);G.fill()}
        if(h.snow){G.fillStyle='#f4f7fa';G.beginPath();G.ellipse(h.x,h.y-3,5.6,2,0,0,7);G.fill()}
        if(h.loose){G.strokeStyle='#2a2622';G.lineWidth=.9;G.beginPath();G.moveTo(h.x-3,h.y-2);G.lineTo(h.x,h.y);G.lineTo(h.x-1,h.y+2.5);G.moveTo(h.x,h.y);G.lineTo(h.x+3,h.y-1);G.stroke()}}
      if(kt[h.id]&&pass){const s=kt[h.id].join('');G.fillStyle='rgba(20,24,30,.85)';G.fillRect(h.x+6,h.y-12,4+s.length*6.5,10);G.fillStyle='#fff';G.font='bold 8px "BIZ UDPGothic"';G.fillText(s,h.x+8,h.y-4)}}}
  if(pass&&S.mode==='climb'&&cl&&!cl.mv){const show=(l,h,main)=>{const f=cl.H[l];G.setLineDash([3,3]);G.strokeStyle=main?'rgba(255,240,180,.95)':'rgba(255,255,255,.8)';G.lineWidth=1.3;G.beginPath();G.moveTo(f.x,f.y);G.lineTo(h.x,h.y);G.stroke();G.setLineDash([]);
      const pr=main?1+Math.sin(T*6)*.18:1;G.strokeStyle=main?'#ffd23c':'#fff';G.lineWidth=2.4;G.beginPath();G.arc(h.x,h.y,11*pr,0,7);G.stroke();
      const s=(main?'次：':'')+NAME[l];G.font='bold 9px "BIZ UDPGothic"';const w=G.measureText(s).width+8;G.fillStyle=main?'#ffd23c':'#fff';G.beginPath();G.roundRect(h.x-w/2,h.y-26,w,13,4);G.fill();G.fillStyle='#1d232b';G.fillText(s,h.x-w/2+4,h.y-16.5)};
    const r=bestMove();if(r&&(LV.guide==='on'||(LV.guide==='late'&&cl.idle>5)))show(r.l,r.h,true);
    if(hover){let hb=null,bd=15;for(const h of cl.w.holds){if(h.gone)continue;const d=Math.hypot(h.x-hover.x,h.y-hover.y);if(d<bd){bd=d;hb=h}}if(hb&&(!r||hb!==r.h)){const l=pickLimb(hb);if(l)show(l,hb,false)}}}}
// 岩壁の手がかり（描画）。pass＝1 は体の手前：いまつかめる手がかりを光らせ、次の手（F・J）を出す
function flHolds(pass){const V=VIEW(),cl=S.cl;for(const w of C.walls){if(w.rope||w.by<V.y0-30||w.top>V.y1+30||Math.max(w.bx,w.ex)+60<V.x0||Math.min(w.bx,w.ex)-60>V.x1)continue;const on=cl&&cl.w===w&&S.mode==='climb',kt={};if(on&&!cl.mv)for(const l of LIMBS){const h=keyTarget(l);if(h)(kt[h.id]=kt[h.id]||[]).push(l)}
    if(pass&&!on)continue;for(const h of w.holds){if(h.gone||h.y<V.y0-20||h.y>V.y1+20)continue;if(h.snow&&!h.seen){if(!pass){G.fillStyle='#f8fcff';G.strokeStyle=FIA(.6);G.lineWidth=1.4;G.beginPath();G.ellipse(h.x,h.y-1,9,6,0,0,7);G.fill();G.stroke()}continue}
      const can=on&&!cl.mv&&!occupied(h)&&LIMBS.some(l=>canMove(l,h));if(!pass){flHold(h);continue}if(can&&(LV.guide!=='off'||hover))flHold(h,1)}}
  if(!pass||!cl||S.mode!=='climb'||cl.mv)return;
  // 次に手をのばす手がかり：左手（F）は水色、右手（J）はだいだい色の輪。すすめる手は大きく動く
  const best=bestMove(),gd=LV.guide==='on'||(LV.guide==='late'&&cl.idle>5),mk=(l,h,main)=>{const c=l==='LH'?'#58b6e8':'#ff9a3d',r=10.5+(main?1.6+Math.sin(T*7)*1.6:0);G.lineWidth=main?5.4:4.2;G.strokeStyle=FI;G.beginPath();G.arc(h.x,h.y,r,0,7);G.stroke();G.lineWidth=main?3:2;G.strokeStyle=c;G.stroke();const s=INM.touch?(l==='LH'?'左':'右'):l==='LH'?'F':'J',x=h.x+(l==='LH'?-1:1)*(r+7);G.fillStyle='#fffdf5';G.strokeStyle=FI;G.lineWidth=1.6;G.beginPath();G.roundRect(x-6.4,h.y-7,12.8,13.4,3);G.fill();G.stroke();G.fillStyle=FI;G.font='bold 10.5px "BIZ UDPGothic",sans-serif';G.textAlign='center';G.fillText(s,x,h.y+3.6);G.textAlign='left'};
  if(gd||usedKeys||LV.guide!=='off')for(const l of LIMBS){const h=keyTarget(l);if(h)mk(l,h,gd&&best&&best.l===l)}
  if(hover){let hb=null,bd=15;for(const h of cl.w.holds){if(h.gone)continue;const d=Math.hypot(h.x-hover.x,h.y-hover.y);if(d<bd){bd=d;hb=h}}if(hb){const l=pickLimb(hb);if(l)mk(l,hb,true)}}}
function flFx(){const D=S.dead,rk=D&&D.rock;if(rk&&rk.px!=null){const r=rk.r;G.save();G.translate(rk.px,rk.py);G.rotate(rk.a);flStone([[-r,0],[-r*.5,-r],[r*.6,-r*.85],[r,r*.2],[r*.2,r],[-r*.7,r*.7]]);G.restore()}
  for(const f of S.fx){if(f.puff){flPuff(f);continue}if(f.drop){if(f.box)continue;if(f.wet){G.fillStyle=LV.rain>=1?'#d8c49a':'#dff2fc';G.strokeStyle=FIA(.55);G.lineWidth=.9;G.beginPath();G.arc(f.x,f.y,2,0,7);G.fill();G.stroke()}else{G.fillStyle='#9b1018';G.beginPath();G.arc(f.x,f.y,1.8,0,7);G.fill()}continue}
    if(f.kind==='snow'){G.fillStyle='#fbfdff';G.strokeStyle='rgba(90,130,165,.9)';G.lineWidth=1.4;G.beginPath();G.arc(f.position.x,f.position.y,f.r,0,7);G.fill();G.stroke();G.fillStyle='#c6dcec';G.beginPath();G.arc(f.position.x+f.r*.25,f.position.y+f.r*.3,f.r*.5,0,7);G.fill()}
    else flStone(f.vertices.map(q=>[q.x,q.y]),fsn(f.position.y)?'#8f9aa5':'#94826b')}
  if(S.flood&&S.flood.t<3){const lv=Math.min(1,S.flood.t)*(S.flood.t>2?3-S.flood.t:1),x0=S.flood.x,y0=S.flood.y,wv=x=>y0+30-lv*40+Math.sin(x*.08+T*8)*5,go=d=>{for(let x=-300;x<=300;x+=10)x===-300?G.moveTo(x0+x,wv(x)+d):G.lineTo(x0+x,wv(x)+d)};for(const [d,c] of [[0,'rgba(128,150,140,.85)'],[10,'rgba(92,118,116,.9)']]){G.fillStyle=c;G.beginPath();go(d);G.lineTo(x0+300,y0+130);G.lineTo(x0-300,y0+130);G.fill()}G.strokeStyle=FI;G.lineWidth=4;G.beginPath();go(0);G.stroke();G.strokeStyle='#f6fbf6';G.lineWidth=2.4;G.beginPath();go(2);G.stroke()}
  if(S.flash>.3){const b=CH.base.position;let x=b.x+46,y=b.y-430,P=[[x,y]];for(let i=0;y<b.y-40;i++){y+=34;x+=(h2(i,Math.floor(T*14))-.5)*44;P.push([x,y])}G.lineJoin='miter';for(const [w,c] of [[13,'rgba(255,240,150,.45)'],[6,'#ffe14d'],[2.6,'#ffffff']]){G.strokeStyle=c;G.lineWidth=w;G.beginPath();P.forEach((q,i)=>i?G.lineTo(q[0],q[1]):G.moveTo(q[0],q[1]));G.stroke()}}}
// 画面のふちを少しだけ暗くする（1枚の小さな絵を重ねるだけ）
function flPost(){const k=!!S.dead;if(!flPost.c||flPost.k!==k){flPost.k=k;const c=flPost.c=document.createElement('canvas');c.width=160;c.height=90;const x=c.getContext('2d'),v=x.createRadialGradient(80,46,46,80,46,112);v.addColorStop(0,'rgba(14,20,30,0)');v.addColorStop(1,`rgba(14,20,30,${k?.5:.2})`);x.fillStyle=v;x.fillRect(0,0,160,90)}G.drawImage(flPost.c,0,0,LW,LH)}
function drawRope(){if(!S.rp)return;W();const r=S.rp,w=r.w;if(isFlat()){flRope([[w.bx+14,w.top-2]].concat(r.segs.map(s=>[s.position.x,s.position.y])),2.6);G.fillStyle='#c9d0d6';G.strokeStyle=FI;G.lineWidth=1.8;G.beginPath();G.arc(w.bx+14,w.top-3,4.4,0,7);G.fill();G.stroke();return}G.strokeStyle='#c8432b';G.lineWidth=2.2;G.lineCap='round';G.beginPath();G.moveTo(w.bx+14,w.top-2);for(const s of r.segs)G.lineTo(s.position.x,s.position.y);G.stroke();
  G.fillStyle='#555';G.beginPath();G.arc(w.bx+14,w.top-3,3,0,7);G.fill()}
function drawFx(){W();if(isFlat()){flFx();return}if(S.dead&&S.dead.rock&&S.dead.rock.px!=null){const r=S.dead.rock;G.save();G.translate(r.px,r.py);G.rotate(r.a);G.fillStyle='#4a4540';G.strokeStyle='#211e1b';G.lineWidth=1.5;G.beginPath();G.moveTo(-r.r,0);G.lineTo(-r.r*.5,-r.r);G.lineTo(r.r*.6,-r.r*.85);G.lineTo(r.r,r.r*.2);G.lineTo(r.r*.2,r.r);G.lineTo(-r.r*.7,r.r*.7);G.closePath();G.fill();G.stroke();G.fillStyle='rgba(255,255,255,.22)';G.beginPath();G.moveTo(-r.r*.5,-r.r);G.lineTo(r.r*.6,-r.r*.85);G.lineTo(0,-r.r*.2);G.fill();G.restore()}
  for(const f of S.fx){if(f.puff){const im=aimg(f.snow?'fx_snow':'fx_dust',(f.x*7|0));if(im){const s=f.r*(f.snow?3:3.4)*(1.6-Math.min(1,f.life)*.6);G.globalAlpha=Math.min(f.snow?.9:.75,f.life*.6);G.drawImage(im,f.x-s/2,f.y-s/2,s,s*im.height/im.width);G.globalAlpha=1;continue}G.fillStyle=f.snow?`rgba(250,252,255,${Math.min(.85,f.life*.7)})`:`rgba(150,135,115,${Math.min(.6,f.life*.5)})`;G.beginPath();G.arc(f.x,f.y,f.r,0,7);G.fill();continue}if(f.drop){if(f.box)continue;G.fillStyle=f.wet?(LV.rain>=1?'rgba(176,150,110,.9)':'rgba(205,228,245,.9)'):'#9b1018';G.beginPath();G.arc(f.x,f.y,f.wet?1.3:1.8,0,7);G.fill();continue}
    G.save();G.translate(f.position.x,f.position.y);G.rotate(f.angle);if(f.kind==='snow'){G.fillStyle='rgba(248,250,253,.95)';G.beginPath();G.arc(0,0,f.r,0,7);G.fill()}
    else{G.fillStyle='#4a4540';G.strokeStyle='#211e1b';G.lineWidth=1.2;G.beginPath();const v=f.vertices;G.moveTo(v[0].x-f.position.x,v[0].y-f.position.y);for(const q of v){const dx=q.x-f.position.x,dy=q.y-f.position.y,c=Math.cos(-f.angle),s=Math.sin(-f.angle);G.lineTo(dx*c-dy*s,dx*s+dy*c)}G.closePath();G.fill();G.stroke()}G.restore()}
  if(S.flood&&S.flood.t<3){const lv=Math.min(1,S.flood.t)*(S.flood.t>2?3-S.flood.t:1),x0=S.flood.x,y0=S.flood.y;G.fillStyle='rgba(70,110,140,.75)';G.beginPath();G.moveTo(x0-260,y0+120);for(let x=-260;x<=260;x+=10)G.lineTo(x0+x,y0+30-lv*40+Math.sin(x*.08+T*8)*4);G.lineTo(x0+260,y0+120);G.fill()}
  if(S.flash>.4&&aimg('fx_lightning',0)){const b=CH.base.position,im=aimg('fx_lightning',C.vseed),h=380,w=h*im.width/im.height;G.globalCompositeOperation='lighter';G.globalAlpha=Math.min(1,S.flash);G.drawImage(im,b.x+40-w/2,b.y-430,w,h);G.globalAlpha=1;G.globalCompositeOperation='source-over'}
  else if(S.flash>.4){const b=CH.base.position;G.strokeStyle='#fffbe0';G.lineWidth=3;G.beginPath();let x=b.x+40,y=b.y-400;G.moveTo(x,y);while(y<b.y-50){y+=30;x+=(Math.random()-.5)*30;G.lineTo(x,y)}G.stroke()}}
/* ---- 登山者（体と動きは body.js） ---- */
// 酸素ボンベを使っている間の顔：ゴーグルと酸素マスク（座標は頭の絵の 100×120。頭の中心は (50,38)）
const OXF={eyeY:40,mouthY:54,cx:50};
function drawOxyFace(){const F=OXF;G.save();G.strokeStyle=BINK;G.lineWidth=2;
  G.fillStyle='#2b2f36';G.fillRect(F.cx-23,F.eyeY-4,46,8);
  G.fillStyle='#3a4250';G.beginPath();G.roundRect(F.cx-20,F.eyeY-9.5,40,18,8);G.fill();G.stroke();
  for(const dx of [-9,9]){G.fillStyle='#f09a3c';G.beginPath();G.ellipse(F.cx+dx,F.eyeY-.5,8,6,0,0,7);G.fill();G.fillStyle='#c2571a';G.beginPath();G.ellipse(F.cx+dx,F.eyeY+2.6,6.6,2.6,0,0,7);G.fill();G.fillStyle='rgba(255,255,255,.7)';G.beginPath();G.ellipse(F.cx+dx-2.6,F.eyeY-3.4,2.8,1.5,-.4,0,7);G.fill()}
  G.fillStyle='#e9edf1';G.beginPath();G.moveTo(F.cx-10,F.mouthY-6);G.quadraticCurveTo(F.cx,F.mouthY-10,F.cx+10,F.mouthY-6);G.lineTo(F.cx+8,F.mouthY+5);G.quadraticCurveTo(F.cx,F.mouthY+9,F.cx-8,F.mouthY+5);G.closePath();G.fill();G.stroke();
  G.fillStyle='#8f99a3';G.beginPath();G.arc(F.cx,F.mouthY,3,0,7);G.fill();G.stroke();
  G.lineCap='round';for(const [w,c] of [[5,BINK],[3,'#4c88c4']]){G.strokeStyle=c;G.lineWidth=w;G.beginPath();G.moveTo(F.cx+2,F.mouthY+8);G.quadraticCurveTo(F.cx+13,F.mouthY+15,F.cx+18,F.mouthY+27);G.stroke()}
  G.restore()}
function drawOxyBack(){const F=OXF;G.fillStyle='#2b2f36';G.fillRect(F.cx-23,F.eyeY-4,46,8);G.fillRect(F.cx-22,F.mouthY-4,44,3.4)}
function drawChar(){if(S.state==='done'&&document.querySelector('#ui .rs'))return;W();if(!ready()){G.fillStyle='#d9542b';G.fillRect(CH.base.position.x-6,CH.base.position.y-40,12,40);return}
  drawBody();const d=S.dead,off=d&&d.off;if(DIRTK||!off)return;
  // 落石で取れた頭・腕（血の表現は設定で消せる）
  const blood=(x,y,r)=>{if(d.blood){G.fillStyle='#8e0d14';G.beginPath();G.ellipse(x,y,r,r*.6,0,0,7);G.fill()}};
  for(const l of LIMBS)if(off[l]){const a=l==='LH'?CH.armL:CH.armR,t1=tp(a,0,-8),t2=tp(a,0,8);G.lineCap='round';for(const [w,c] of [[6.2,BINK],[4.3,S.eq.rain?RAINC:RC.arm]]){G.strokeStyle=c;G.lineWidth=w;G.beginPath();G.moveTo(t1.x,t1.y);G.lineTo(t2.x,t2.y);G.stroke()}G.fillStyle=bdSkin();G.strokeStyle=BINK;G.lineWidth=1;G.beginPath();G.arc(t2.x,t2.y,3,0,7);G.fill();G.stroke();blood(t1.x,t1.y,2.6)}
  if(off.head){const h=off.head;G.save();G.translate(h.position.x,h.position.y);G.rotate(h.angle);G.scale(PS,PS);G.translate(0,80);bdImg('front','head',0);G.restore();const n=tp(CH.torso,CH.o0.x,CH.o0.y-11);blood(n.x,n.y,4)}}
/* ---- 画面の上に重ねるもの ---- */
const WP=[];for(let i=0;i<260;i++)WP.push({x:Math.random()*LW,y:Math.random()*LH,s:.5+Math.random()});
function drawWeather(){g.setTransform(KS,0,0,KS,0,0);const wv=WIND.v,dt=1/60;
  if(LV.sky){g.fillStyle=`rgba(40,48,60,${LV.sky*.32})`;g.fillRect(0,0,LW,LH)}
  if(LV.rain){g.strokeStyle='rgba(200,215,235,.55)';g.lineWidth=1.3;g.beginPath();const n=Math.floor(220*LV.rain);for(let i=0;i<n;i++){const p=WP[i];p.y+=14*p.s+4;p.x+=wv*10;if(p.y>LH){p.y=-20;p.x=Math.random()*LW}if(p.x<-20)p.x+=LW+40;if(p.x>LW+20)p.x-=LW+40;g.moveTo(p.x,p.y);g.lineTo(p.x+wv*12,p.y+18*p.s)}g.stroke()}
  if(LV.blizzard){g.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<260;i++){const p=WP[i];p.x+=wv*14*p.s+1;p.y+=2+Math.sin(T*3+i)*1.5;if(p.x>LW+10)p.x=-10;if(p.x<-10)p.x=LW+10;if(p.y>LH)p.y=0;g.beginPath();g.arc(p.x,p.y,1.2+p.s*1.4,0,7);g.fill()}
    // 見通しが悪い：登山者のまわりだけ見える
    const sx=(CH.base.position.x-cam.x)*Z,sy=(CH.base.position.y-30-cam.y)*Z,gr=g.createRadialGradient(sx,sy,120,sx,sy,520);gr.addColorStop(0,'rgba(235,240,246,0)');gr.addColorStop(1,`rgba(235,240,246,${.75+Math.abs(wv)*.15})`);g.fillStyle=gr;g.fillRect(0,0,LW,LH)}
  else if(Math.abs(wv)>.35){g.strokeStyle=`rgba(255,255,255,${(Math.abs(wv)-.3)*.5})`;g.lineWidth=1.2;g.beginPath();for(let i=0;i<40;i++){const p=WP[i+200];p.x+=wv*30*p.s;if(p.x>LW+60)p.x=-60;if(p.x<-60)p.x=LW+60;g.moveTo(p.x,p.y);g.lineTo(p.x-wv*50*p.s,p.y)}g.stroke()}}
function drawDark(){const left=S.limit-S.t;if(left>60)return;const a=Math.min(.9,(60-left)/60*.95);G.setTransform(KS,0,0,KS,0,0);const b=CH.base.position,sx=(b.x-cam.x)*Z,sy=(b.y-30-cam.y)*Z;
  const r1=S.eq.lamp?150:30,r2=S.eq.lamp?420:150;const gr=G.createRadialGradient(sx,sy,r1,sx,sy,r2);gr.addColorStop(0,'rgba(8,10,24,0)');gr.addColorStop(1,`rgba(8,10,24,${a})`);G.fillStyle=gr;G.fillRect(0,0,LW,LH);
  if(S.eq.lamp){G.globalCompositeOperation='lighter';const lx=sx+S.face*20,lg=G.createRadialGradient(lx,sy-6,10,lx+S.face*160,sy+10,260);lg.addColorStop(0,`rgba(255,240,190,${.28*a})`);lg.addColorStop(1,'rgba(255,240,190,0)');G.fillStyle=lg;G.beginPath();G.moveTo(lx,sy-8);G.lineTo(lx+S.face*360,sy-120);G.lineTo(lx+S.face*360,sy+140);G.closePath();G.fill();G.globalCompositeOperation='source-over'}
  if(!S.toldDark){S.toldDark=1;toast('日がくれてきました。ヘッドランプを使うと足もとが見えます。',3)}}
const SIGNS_ON=false;
function drawBag(){if(typeof invOverlay==='function')invOverlay()}   // リュックの画面は engine/inv.js（HTML）

/* ---- 画面の効果（光のにじみ・色あい・周辺減光・日ざし・霧・ただようちり） ----
   重い端末では自動で軽くする（光のにじみと、ちりを切る） */
const FX={on:true,auto:true,acc:0,n:0,last:0,amb:[]};
let BL=null,BLc=null;const FXOK=(()=>{try{return 'filter' in document.createElement('canvas').getContext('2d')}catch(e){return false}})();
function fxMeasure(){const now=performance.now();if(FX.last){const d=now-FX.last;if(d<200){FX.acc+=d;FX.n++}}FX.last=now;
  if(FX.auto&&FX.n>=60){const avg=FX.acc/FX.n;FX.acc=0;FX.n=0;if(avg>26&&FX.on){FX.on=false}}}
function zoneMood(){const p=PL[S.plat]||{},z=S.cl||S.rp?'rock':p.zk||'forest';return{z,snow:z==='snow'||(z==='ridge'&&C.snow),forest:z==='forest'}}
function preFx(){if(isFlat())return;G.setTransform(KS,0,0,KS,0,0);
  // 雲海（高く登るほど、下に雲が広がって見える）
  const ci=aimg('fx_clouds',0);if(ci&&C){const f=Math.min(1,Math.max(0,-cam.y/C.H));if(f<.15)return;const w=LW*.95,h=w*ci.height/ci.width,sy=LH*(1.08-.4*f),ox=((-cam.x*Z*.05+T*5)%w+w)%w;
    G.globalAlpha=.55+.35*f;const yb=sy+h/2;for(let x=ox-w;x<LW;x+=w){G.drawImage(ci,x,sy-h/2,w,h);
      // 雲の下は、雲のいちばん下の行をのばして画面の下まで埋める
      if(yb<LH)G.drawImage(ci,0,ci.height-3,ci.width,3,x,yb-1,w,LH-yb+1)}G.globalAlpha=1}}
// 日ざし・光の筋・色あい・周辺減光は、小さな絵に一度まとめてかいておき、1回で重ねる（場面が変わったときだけかき直す）
function overlayCanvas(m,clear,dead){const key=[m.snow,m.forest,clear,dead,!!LV.blizzard].join();if(FX.ov&&FX.ov.key===key)return FX.ov;
  const w=320,h=180,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');c.key=key;
  x.fillStyle=m.snow?'rgba(150,185,255,.10)':m.forest?'rgba(255,190,120,.09)':'rgba(255,214,170,.06)';x.fillRect(0,0,w,h);
  if(clear){const sx=w*.84,sy=h*.06,sg=x.createRadialGradient(sx,sy,0,sx,sy,75);sg.addColorStop(0,'rgba(255,246,214,.42)');sg.addColorStop(.25,'rgba(255,230,180,.12)');sg.addColorStop(1,'rgba(255,220,160,0)');x.fillStyle=sg;x.fillRect(0,0,w,h);
    for(const [f,r,a] of [[.35,2.5,.08],[.55,5,.04],[.8,1.8,.07]]){x.fillStyle=`rgba(255,240,210,${a})`;x.beginPath();x.arc(sx+(w*.5-sx)*f*2,sy+(h*.55-sy)*f*2,r,0,7);x.fill()}
    if(m.forest)for(let i=0;i<4;i++){const x0=w*(.2+i*.22);x.fillStyle='rgba(255,240,200,.05)';x.beginPath();x.moveTo(x0,0);x.lineTo(x0+18,0);x.lineTo(x0-30,h);x.lineTo(x0-65,h);x.closePath();x.fill()}}
  const vg=x.createRadialGradient(w/2,h*.55,h*.35,w/2,h*.55,w*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(10,14,24,${dead?.55:.36})`);x.fillStyle=vg;x.fillRect(0,0,w,h);
  FX.ov=c;return c}
function postFx(){fxMeasure();if(isFlat()){G.setTransform(KS,0,0,KS,0,0);flPost();return}const m=zoneMood();G.setTransform(1,0,0,1,0,0);const W0=cv.width,H0=cv.height;
  // 光のにじみ（明るい所をぼかして重ねる。3回に1回だけ作り直す。重い端末では自動で切る）
  if(FX.on&&FXOK){const w=Math.max(8,Math.round(W0/8)),h=Math.max(8,Math.round(H0/8));FX.fr=(FX.fr||0)+1;
    if(!BL||BL.width!==w){FX.fr=0;BL=document.createElement('canvas');BL.width=w;BL.height=h;BLc=BL.getContext('2d')}
    if(FX.fr%3===0){BLc.globalCompositeOperation='copy';BLc.filter='brightness(.9) contrast(3.2) saturate(1.35) blur(2px)';BLc.drawImage(cv,0,0,w,h);BLc.filter='none'}
    const k=(m.snow?.45:1)*(LV.blizzard?.6:1)*(S.dead?1.3:1);G.globalCompositeOperation='screen';G.globalAlpha=.36*k;G.drawImage(BL,0,0,W0,H0);G.globalAlpha=1;G.globalCompositeOperation='source-over'}
  G.setTransform(KS,0,0,KS,0,0);
  // ただようちり・花粉（森）、雪のきらめき（雪）
  if(FX.on&&!LV.rain&&!LV.blizzard){if(!FX.amb.length)for(let i=0;i<30;i++)FX.amb.push({x:Math.random()*LW,y:Math.random()*LH,s:.3+Math.random(),p:Math.random()*7});
    for(const a of FX.amb){a.x+=(WIND.v*.6+.15)*a.s;a.y+=Math.sin(T*.8+a.p)*.25;if(a.x>LW+10)a.x=-10;if(a.x<-10)a.x=LW+10;
      const tw=m.snow?Math.max(0,Math.sin(T*3+a.p*5))*.7:.3;G.fillStyle=m.snow?`rgba(255,255,255,${tw})`:`rgba(255,236,170,${.2*a.s})`;G.fillRect(a.x,a.y,m.snow?2:1.6+a.s,m.snow?2:1.6+a.s)}}
  const left=S.limit-S.t,clear=LV.sky<.35&&!LV.blizzard&&left>60;
  G.drawImage(overlayCanvas(m,clear,!!S.dead),0,0,LW,LH)}
// 山小屋（木の壁・赤いトタン屋根・灯りのついた窓）と、手前の看板
const DIM={};
function dimImg(im){if(!im)return null;if(DIM[im.src])return DIM[im.src];const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.filter='brightness(.62) saturate(.8)';x.drawImage(im,0,0);return DIM[im.src]=c}
function drawHuts(){W();if(isFlat()){for(const b of C.boards||[])flBoard(b,S.board===b);for(const h of C.huts||[])flHut(h);flSumFlag();return}if(!C.huts||!C.huts.length&&!(C.boards||[]).length)return;
  for(const [i,bd] of (C.boards||[]).entries()){const p=PL[bd.p];if(!p)continue;const y=surf(p,bd.x);
    const bim=aimg('prop_board',hashStr(C.seed+'b'+i));if(bim){prop(bim,bd.x,y,50,false,3);if(S.board===bd){G.fillStyle='#ffd25a';G.beginPath();G.moveTo(bd.x-6,y-60);G.lineTo(bd.x+6,y-60);G.lineTo(bd.x,y-52);G.closePath();G.fill()}continue}G.fillStyle='#5a3d24';G.fillRect(bd.x-2,y-30,4,30);
    G.fillStyle='#c9a46a';G.strokeStyle='#5a3d24';G.lineWidth=1.5;G.beginPath();G.roundRect(bd.x-20,y-44,40,22,2);G.fill();G.stroke();
    G.strokeStyle='rgba(60,40,20,.55)';G.lineWidth=1;for(let i=0;i<3;i++){G.beginPath();G.moveTo(bd.x-14,y-38+i*5);G.lineTo(bd.x+(i===2?4:14),y-38+i*5);G.stroke()}
    if(S.board===bd){G.strokeStyle='#ffd25a';G.lineWidth=2;G.beginPath();G.roundRect(bd.x-22,y-46,44,26,3);G.stroke()}}
  for(const h of C.huts){const p=PL[h.p];if(!p)continue;const x=h.x,y=surf(p,x),yl=Math.max(surf(p,x-50),surf(p,x+50),y),d=h.d,top=y-58;
    const snowy=C.snow&&(p.zk==='snow'||p.zk==='ridge'),him=aimg(snowy&&ASSET_LIST.prop_hut_snow?'prop_hut_snow':'prop_hut',h.i);
    if(him){const w=136,hh=w*him.height/him.width,ys=Math.max(surf(p,x-w*.42),surf(p,x+w*.42));
      G.fillStyle='#5e5a52';G.beginPath();G.moveTo(x-w*.46,surf(p,x-w*.46));G.lineTo(x+w*.46,surf(p,x+w*.46));G.lineTo(x+w*.46,ys+4);G.lineTo(x-w*.46,ys+4);G.closePath();G.fill();
      G.save();G.translate(x,ys+4);if(d<0)G.scale(-1,1);G.drawImage(h.done?dimImg(him):him,-w/2,-hh,w,hh);G.restore();continue}
    G.fillStyle='#6d6a64';G.beginPath();G.moveTo(x-50,surf(p,x-50));G.lineTo(x+50,surf(p,x+50));G.lineTo(x+50,yl+6);G.lineTo(x-50,yl+6);G.closePath();G.fill();
    G.fillStyle='#7a5434';G.fillRect(x-44,top,88,y-top+2);G.strokeStyle='rgba(40,25,12,.45)';G.lineWidth=1;for(let i=1;i<6;i++){G.beginPath();G.moveTo(x-44,top+i*10);G.lineTo(x+44,top+i*10);G.stroke()}
    G.fillStyle='#9a2e22';G.beginPath();G.moveTo(x-56,top+2);G.lineTo(x,top-30);G.lineTo(x+56,top+2);G.lineTo(x+52,top+7);G.lineTo(x,top-23);G.lineTo(x-52,top+7);G.closePath();G.fill();
    G.fillStyle='#7a2219';G.fillRect(x+20,top-26,9,16);
    const dx=x-d*24;G.fillStyle='#3f2918';G.fillRect(dx-9,y-30,18,30);G.fillStyle='#c9a46a';G.beginPath();G.arc(dx+d*5,y-15,1.6,0,7);G.fill();
    const wx=x+d*18;G.fillStyle=h.done?'#3c4048':'#ffd98a';G.fillRect(wx-9,top+14,18,14);G.strokeStyle='#3f2918';G.lineWidth=2;G.strokeRect(wx-9,top+14,18,14);G.beginPath();G.moveTo(wx,top+14);G.lineTo(wx,top+28);G.moveTo(wx-9,top+21);G.lineTo(wx+9,top+21);G.stroke();
    if(!h.done){G.fillStyle='rgba(255,217,138,.18)';G.beginPath();G.arc(wx,top+21,24,0,7);G.fill()}
    G.fillStyle='#2b2016';G.fillRect(x-20,top-12,40,12);G.fillStyle='#f3ead8';G.font='bold 9px "BIZ UDPGothic",sans-serif';G.textAlign='center';G.fillText('山小屋',x,top-3);G.textAlign='left'}}
// 息苦しさとめまい：酸素を使わずに空気がうすい所にいると、画面のふちが暗くなる。めまいが起きると、画面が二重になってゆれる
let DZ=null,DZc=null;
function drawDizzy(){const D=S.dizzy,h=LV.dizzyT?Math.min(1,(S.hyp||0)/LV.dizzyT):0;if((!D&&h<.05)||S.dead)return;
  const k=D?Math.max(0,Math.min(1,D.t/.6,(D.dur-D.t)/1)):0;G.setTransform(1,0,0,1,0,0);const W0=cv.width,H0=cv.height;
  if(k>0){if(!DZ||DZ.width!==W0>>1){DZ=document.createElement('canvas');DZ.width=W0>>1;DZ.height=H0>>1;DZc=DZ.getContext('2d')}
    DZc.drawImage(cv,0,0,DZ.width,DZ.height);const t=D.t,dx=Math.sin(t*2.1)*16*k,dy=Math.cos(t*1.6)*9*k,r=Math.sin(t*1.3)*.03*k;
    G.save();G.globalAlpha=.45*k;G.translate(W0/2+dx,H0/2+dy);G.rotate(r);G.drawImage(DZ,-W0/2,-H0/2,W0,H0);G.restore();G.globalAlpha=1;
    G.fillStyle=`rgba(80,30,110,${.14*k})`;G.fillRect(0,0,W0,H0)}
  const a=Math.max(h*.5,k*.75)*(.85+.15*Math.sin(T*3));const gr=G.createRadialGradient(W0/2,H0/2,H0*.22,W0/2,H0/2,H0*.78);gr.addColorStop(0,'rgba(12,0,24,0)');gr.addColorStop(1,`rgba(12,0,24,${a})`);G.fillStyle=gr;G.fillRect(0,0,W0,H0);
  G.setTransform(KS,0,0,KS,0,0)}
let LANEOFF=0;   // 吊り橋の列（奥・手前）で、体を少し上下にずらしてかく
let W_ov=null;   // 試験で、体だけを別の絵にかくときの座標
function W(){if(W_ov){W_ov();return}if(BK.on){const s=BK.s;G.setTransform(s,0,0,s,-BK.on.x0*s,-BK.on.y0*s);return}G.setTransform(Z*KS,0,0,Z*KS,-cam.x*Z*KS,(LANEOFF-cam.y)*Z*KS)}
// 突風の線（画面を横切る白い筋）
function drawGust(){const B=S.burst;if(!B)return;const k=Math.sin(Math.min(1,B.t/B.dur)*Math.PI),s=Math.sign(B.s);G.setTransform(KS,0,0,KS,0,0);G.lineCap='round';
  for(let i=0;i<22;i++){const ph=(T*1.6+i*.37)%1,y=((i*97.3)%1)*LH*.9+LH*.05,x=s>0?ph*(LW+300)-150:LW+150-ph*(LW+300),len=60+((i*53)%90);
    G.strokeStyle=`rgba(255,255,255,${(.18+.25*((i*31)%7)/7)*k})`;G.lineWidth=1.5+((i*17)%3);G.beginPath();G.moveTo(x,y);G.lineTo(x-s*len,y+Math.sin(i)*3);G.stroke()}G.lineCap='butt'}
function draw(){G=g;G.setTransform(1,0,0,1,0,0);sndTick();if(!C||!S){drawIdle();return}
  const sk=typeof OPT==='undefined'||OPT.shake,shx=sk&&S.shake>0?(Math.random()-.5)*S.shake*10:0,shy=sk&&S.shake>0?(Math.random()-.5)*S.shake*10:0;cam.x+=shx/Z;cam.y+=shy/Z;
  drawBg();preFx();G.setTransform(KS,0,0,KS,0,0);drawStatic();drawHuts();drawLure();drawRemains();drawHolds(0);drawRope();drawRiverBack();LANEOFF=bridgeLaneOff();drawChar();drawDirt();drawCargo();LANEOFF=0;drawRiverFront();drawFx();if(S.mode==='climb')drawHolds(1);drawWeather();drawGust();drawDark();postFx();drawDizzy();drawBubbles();drawScreenSnow();drawHud();drawBag();
  if(S.flash>0&&(typeof OPT==='undefined'||OPT.flash)){G.setTransform(KS,0,0,KS,0,0);G.fillStyle=`rgba(255,255,240,${S.flash*.8})`;G.fillRect(0,0,LW,LH)}cam.x-=shx/Z;cam.y-=shy/Z}

/* ===== トレイルランナー：物理で登る山を、ソーシャルトレイルの山（単元）・問題・標識・お守り・結果とつなぐ ===== */
let KS=1;   // 絵の細かさ（論理の1が、絵の何画素か）。stageFit が決める
for(const L of LEVELS){if(!TUNE.level[L.n])TUNE.level[L.n]={};TUNE.level[L.n].name=L.name}
// このゲームで使う危険（TUNE.ev にないものを足し、ことばを合わせる）
Object.assign(TUNE.ev,{
  gap:{name:'岩のすき間',pre:.5,death:'drop',lead:'足をふみはずしました！',ok:'岩のふちにしがみついて、はい上がりました。',head:'正しく答えると、岩のふちにしがみつけます。'},
  threepoint:{name:'岩壁',pre:.45,death:'drop',lead:'両手が岩からはなれました！',ok:'足でふんばり、手がかりをつかみ直しました。',head:'正しく答えると、手がかりをつかみ直せます。'},
  windhand:{name:'岩壁の突風',pre:.45,death:'blown',lead:'突風にあおられて、手がはずれました！',ok:'もう一度、手がかりをつかみました。',head:'正しく答えると、手がかりをつかみ直せます。'},
  tired:{name:'力つき',pre:.45,death:'drop',lead:'力がつきて、手がすべりました！',ok:'最後の力で、手がかりをつかみ直しました。',head:'正しく答えると、手がかりをつかみ直せます。'},
  rainslip:{name:'ぬれた道',pre:.5,death:'slide',lead:'ぬれた岩で足をすべらせました！',ok:'ふみとどまりました。',head:'正しく答えると、ふみとどまれます。'},
  snowslip:{name:'雪の斜面',pre:.5,death:'slide',lead:'雪で足をすべらせました！',ok:'ピッケルがなくても、なんとか止まれました。',head:'正しく答えると、止まれます。'},
  iceslip:{name:'凍った斜面',pre:.5,death:'slide',lead:'凍った斜面ですべりました！',ok:'岩にしがみついて止まりました。',head:'正しく答えると、止まれます。'},
  edge:{name:'踏みはずし',pre:.5,death:'drop',lead:'道のはしから足をふみはずし、縁に手をかけました！',ok:'縁からはい上がって、道にもどりました。',head:'正しく答えると、縁からはい上がれます。まちがえると手がはなれます。'},
  trip:{name:'つまずき',pre:.35,death:'slide',lead:'つかれて足がもつれ、転びました！',ok:'手をついて起き上がりました。食料でスタミナをもどします。',head:'正しく答えると、起き上がれます。まちがえると斜面を転げ落ちます。'},
  dizzy:{name:'高山病のめまい',pre:.35,death:'slide',lead:'目の前がぐるぐる回り、ひざをつきました！',ok:'深く息をして、めまいがおさまるのを待ちました。酸素ボンベを使います。',head:'正しく答えると、持ちなおせます。まちがえると斜面を転げ落ちます。'},
  ford:{name:'川の流れ',pre:.5,death:'drop',lead:'川の流れに足をとられそうです！',ok:'足をふんばって、流れにたえました。',head:'正しく答えると、ふんばれます。まちがえると流されます。'},
  bridge:{name:'吊り橋の穴',pre:.5,death:'drop',lead:'吊り橋の板がぬけて、板のはしにぶら下がりました！',ok:'板のはしからはい上がって、吊り橋にもどりました。',head:'正しく答えると、はい上がれます。まちがえると川へ落ちます。'},
  trav:{name:'ロープの渡河',pre:.45,death:'drop',lead:'ロープから手がすべりました！',ok:'ロープをつかみ直しました。',head:'正しく答えると、ロープをつかみ直せます。まちがえると川へ落ちます。'},
  fallover:{name:'転倒',pre:.5,death:'slide',lead:'バランスをくずして、たおれました！',ok:'すぐに起き上がりました。',head:'正しく答えると、起き上がれます。'}});
TUNE.ev.blow.ok='姿勢を低くして、風にたえました。';TUNE.ev.lightning.ok='姿勢を低くして、雷をやりすごしました。';TUNE.ev.slip.ok='ピッケルを雪に突きさして止まりました。';
TUNE.ev.gap=Object.assign({},TUNE.ev.gap,{lead:'穴に落ちかけて、向こう側の縁に手をかけました！',ok:'縁からはい上がって、道にもどりました。',head:'正しく答えると、縁からはい上がれます。まちがえると穴の底へ落ちます。'});
TUNE.ev.crevasse=Object.assign({},TUNE.ev.crevasse,{lead:'クレバスに落ちかけて、向こう側の縁に手をかけました！',ok:'縁からはい上がって、道にもどりました。',head:'正しく答えると、縁からはい上がれます。まちがえるとクレバスの底へ落ちます。'});TUNE.ev.loose.ok='となりの手がかりにつかまりました。';
if(!TUNE.ev.hypoxia)TUNE.ev.hypoxia={name:'空気がうすい',pre:.5,death:'slide',lead:'息が苦しくなって、たおれそうです！',ok:'深く息をして、持ちなおしました。',head:'正しく答えると、持ちなおせます。'};
let BACK=null;
async function makeRig(rig){await loadRig(rig)}
function canControl(){return !!S&&S.state==='run'&&!S.dead&&!S.paused}
function drawIdle(){homeDraw()}
// 写真の背景（あれば使う）。登るほど、遠くの山なみが下に沈んで見える
// （地域の絵 npterr・nphigh・npgorge は使わない。bg/ の絵はそのまま残す）
function drawBg(){if(isFlat()){flatBg();return}loadBg();const W0=cv.width,H0=cv.height,q0=H0/540;g.setTransform(1,0,0,1,0,0);
  if(BG.imgs.sky&&BG.imgs.far&&BG.imgs.mid){g.drawImage(BG.imgs.sky,0,0,W0,H0);const alt=Math.max(0,-(cam.y+200));
    // 絵は、1枚おきに左右を反転して並べる（つなぎ目で絵がとぎれないように）。いちばん手前の絵は、下のはしの色を画面の下までのばす
    const lay=(n,i,a)=>{const c=BG.imgs[n];if(!c||a<.01)return;const L=BGL[n],info=(BGINFO[n]||{sky:150}),w=c.width*q0,ch=c.height*q0;
      const y=H0*L.y-info.sky*L.sc*q0+alt*[.10,.17,.22,.26][i]*KS,sx=cam.x*KS*L.pf*2,k0=Math.floor(sx/w);g.globalAlpha=a;
      for(let k=k0,x=k0*w-sx;x<W0;k++,x+=w){if(k%2){g.save();g.translate(x+w,0);g.scale(-1,1);g.drawImage(c,0,y,w,ch);if(i===3&&y+ch<H0)g.drawImage(c,0,c.height-2,c.width,2,0,y+ch-1,w,H0-y-ch+1);g.restore()}
        else{g.drawImage(c,x,y,w,ch);if(i===3&&y+ch<H0)g.drawImage(c,0,c.height-2,c.width,2,x,y+ch-1,w,H0-y-ch+1)}}g.globalAlpha=1};
    // 地域の絵（段々畑の村・高地の村・谷）は、切りぬいたふちが不自然に見えるので使わない。遠い山なみ・中くらいの山・近い山の3枚の写真だけを重ねる（絵のタッチがちがう npfar も使わない）
    lay('far',0,1);lay('mid',1,1);lay('near',3,1);return}
  g.setTransform(KS,0,0,KS,0,0);drawBgProc()}
/* ---- 道のり（標識の位置は、ふもとから山頂までを 0〜10000 で記録する） ---- */
function posAt(rx){rx=Math.max(0,Math.min(ROUTE_LEN-1,rx));const L=C.legs;for(let i=0;i<L.length;i++){const l=L[i];if(rx<=l.s+l.len){
  if(l.p)return{plat:l.p,x:l.a+Math.sign(l.b-l.a)*(rx-l.s)};const pv=L[i-1];return{plat:pv.p,x:pv.b-Math.sign(pv.b-pv.a)*30}}}return{plat:C.plats[0].id,x:100}}
// 先に滑落した登山者の亡きがら（標識の位置に置く）。足りない分は、名前のわからない亡きがらを置く
function placeRem(marks){const list=[];
  marks.forEach(m=>{const p=posAt((Number(m.x)||0)/10000*ROUTE_LEN);let x=p.x;list.filter(r=>r.plat===p.plat).forEach(r=>{if(Math.abs(r.x-x)<30)x+=34});
    x=Math.max(X0(PL[p.plat])+20,Math.min(X1(PL[p.plat])-20,x));const r={plat:p.plat,x,mark:m,taken:false,img:null};list.push(r);grayAvatar(m.avatarSvg||avatarFromNums(m.avatar||{}),c=>r.img=c)});
  const need=Math.max(0,(R.charms||0)-list.length);
  for(let i=0;i<need;i++){const p=posAt(ROUTE_LEN*(.28+.22*i));const r={plat:p.plat,x:p.x,mark:{id:null,icon:-1,phraseId:null,hazard:''},taken:false,img:null};list.push(r);grayAvatar(avatarFromNums({wear:i,pack:i,hat:i}),c=>r.img=c)}
  return list}
function onWalk(){const x=CH.base.position.x;for(const r of S.rem){if(r.taken||r.plat!==S.plat||Math.abs(x-r.x)>16)continue;
  if(S.charm){if(!r.warned){r.warned=1;toast('お守りはもう持っています（持てるのは1つまで）。')}continue}
  r.taken=true;S.charm=r.mark;const ph=phrase(r.mark.phraseId);
  toast(r.mark.id?`お守りを受け取りました。<br>「${esc(ph||'')}」${r.mark.hazard?'<br><span class="small">（'+esc(r.mark.hazard)+'で滑落した登山者）</span>':''}`:'名前のわからない登山者の亡きがらから、お守りを受け取りました。',3.2)}}
function drawRemains(){if(VS)vsDrawGhosts();W();for(const r of S.rem){if(!r.img)continue;const y=surf(PL[r.plat],r.x);
  g.save();g.translate(r.x,y-3);g.rotate(-Math.PI/2*.92);g.globalAlpha=r.taken?.55:1;g.drawImage(r.img,-60*PS,-50*PS,100*PS,120*PS);g.restore()}}
function drawBubbles(){g.setTransform(KS,0,0,KS,0,0);const placed=[];g.font='16px "BIZ UDPGothic",sans-serif';g.textAlign='center';
  for(const r of S.rem){if(!r.mark.phraseId)continue;const t=phrase(r.mark.phraseId);if(!t)continue;const wy=surf(PL[r.plat],r.x);
    const x=(r.x-cam.x)*Z,y=(wy-cam.y)*Z;if(x<-100||x>LW+100||y<-60||y>LH+80)continue;
    const w=g.measureText(t).width+48,h=30;let bx=Math.max(w/2+8,Math.min(LW-w/2-60,x)),by=Math.max(190,Math.min(LH-150,y-140));
    for(const p of placed){if(Math.abs(p.x-bx)<(p.w+w)/2+4&&Math.abs(p.y-by)<h+4)by=p.y-h-6}placed.push({x:bx,y:by,w});
    g.strokeStyle='rgba(40,40,40,.7)';g.lineWidth=1.5;g.beginPath();g.moveTo(bx,by+h/2);g.lineTo(x,Math.max(by+h/2,y-12));g.stroke();
    g.fillStyle='rgba(251,250,246,.97)';g.strokeStyle='#333';g.beginPath();g.roundRect(bx-w/2,by-h/2,w,h,8);g.fill();g.stroke();
    if(r.mark.icon>=0&&ICONIMG[r.mark.icon]&&ICONIMG[r.mark.icon].complete)g.drawImage(ICONIMG[r.mark.icon],bx-w/2+6,by-11,22,22);
    g.fillStyle='#222';g.fillText(t,bx+12,by+6)}g.textAlign='left';if(VS)vsDrawBar();if(S.practice)drawPractice()}
/* ---- 1回の登山 ---- */
async function startClimb(mtn,seed,pack){
  vsQuit();
  ui.innerHTML=`<div class="ov"><div class="card sm load"><p>${esc(mtn.name)}の問題を用意しています…</p></div></div>`;
  let qs,marks;
  try{[qs,marks]=await Promise.all([call('gameQuestions',mtn.unitId,R.questionsPerClimb,Math.max(1,Math.min(5,Math.round(Number(mtn.level)||3)))),call('gameMarks',mtn.unitId).catch(()=>[]),window.__yamaLibs||Promise.resolve()])}
  catch(e){ui.innerHTML=`<div class="ov"><div class="card md"><h2>山に入れませんでした</h2><p>${esc(e&&e.message||e)}</p><button class="b main" id="bk" data-esc>山を選ぶ画面にもどる</button></div></div>`;$('#bk').onclick=showSelect;return}
  // closed は「遊べない時間」と「問題を先生が確かめているところ」の両方で返る。文をそのまま出し、もどるときは gameInit から読みなおす（登れる山と遊べるかを新しくする）
  if(qs&&qs.closed){ui.innerHTML=`<div class="ov"><div class="card md"><h2>この山には、いまは登れません</h2><p>${esc(qs.msg||'')}</p><button class="b main" id="bk" data-esc>山を選ぶ画面にもどる</button></div></div>`;$('#bk').onclick=boot;return}
  if(!qs||!qs.length){ui.innerHTML=`<div class="ov"><div class="card md"><h2>この山の問題がまだありません</h2><button class="b main" id="bk" data-esc>山を選ぶ画面にもどる</button></div></div>`;$('#bk').onclick=showSelect;return}
  beginClimb(mtn,qs,marks,seed||null,pack?packExtra(pack,Math.max(1,Math.min(5,Math.round(Number(mtn.level)||3)))):null)}
// 山を作って登りはじめる（一人でも、みんなでも同じ）。seed が同じなら同じ形の山になる
function beginClimb(mtn,qs,marks,seed,extra){
  if(!window.Matter){ui.innerHTML=`<div class="ov"><div class="card md"><h2>ゲームの部品を読みこめませんでした</h2><p>通信を確かめて、もう一度開いてください。</p><button class="b main" id="bk" data-esc>山を選ぶ画面にもどる</button></div></div>`;$('#bk').onclick=showSelect;return false}
  const lv=Math.max(1,Math.min(5,Math.round(Number(mtn.level)||3)));
  startCourse(lv,seed,Object.assign({mtn,qs,qi:0,state:'run',limit:R.climbLimit,answered:0,correct:0,wrong:[],log:[],charm:null,charmUsed:0,charmFrom:[],fellHaz:'',toast:null,ev:null,helped:0,rescued:0,rope:false},extra||{}));
  setupHuts();S.rem=placeRem(marks||[]);ui.innerHTML='';showPads();startLoop();
  try{if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();window.focus()}catch(e){}
  toast(`<b>${esc(mtn.name)}</b>　レベル${LV.n}・${esc(LV.name)}<br><span class="small">${VS?'全員が同じ形の山を登ります。':'山の形は、登るたびに変わります。'}</span>`,3.4);return true}
/* ---- ミスと問題 ---- */
// ミス：問題が残っていれば問題を出す。残っていなければ、問題は出さずに時間とスタミナを失うだけ
function onMiss(type,msg,big){const s=S;if(s.state!=='run')return;cargoMiss(type);
  if(s.qi<s.qs.length){trigger(type,big?'':msg);return}
  // 問題をすべて使ったあとのミス：問題は出ないが、立て直すのに時間とスタミナを使う
  if(s.practice){toast((msg||esc((TUNE.ev[type]||{}).lead||''))+'<br><span class="small">練習なので、問題は出ません。本番の山では、ここで問題が出ます。</span>',3);onMissOk(type);return}
  s.t=Math.min(s.limit-.5,s.t+HUTC.missSec);onMissOk(type);useSt(HUTC.missSt);
  toast((big?esc((TUNE.ev[type]||{}).lead||'')+'<br>すばやく身をかわしました。':msg)+`<br><span class="small">立て直すのに${HUTC.missSec}秒かかりました。</span>`,2.8)}
function trigger(type,msg){const s=S,E=TUNE.ev[type]||TUNE.ev.fallover;const q=s.qs[s.qi++];s.halt=true;s.hurt=1;(s.evs=s.evs||[]).push({x:CH.base.position.x,y:CH.base.position.y,n:s.log.length});s.shake=Math.max(s.shake||0,.35);if(VS)vsSend('q',s.qi-1);
  s.state='event';s.ev={type,q,phase:'pre',t:0,msg};s.fellHaz=E.name;toast(`<b>${esc(E.lead)}</b>`,E.pre+.3)}
function evTick(dt){const s=S,e=s.ev,E=TUNE.ev[e.type]||TUNE.ev.fallover;e.t+=dt;physStep(dt,true);
  if(e.phase==='pre'){if(e.t>=E.pre){e.phase='q';askQuiz()}}
  else if(e.phase==='res'&&e.t>=.6){if(e.ok)onMissOk(e.type);s.ev=null;s.state='run';s.halt=false;toast(esc(E.ok)+(e.msg?'<br><span class="small">'+e.msg+'</span>':''),3)}}
function resolve(ok){const e=S.ev;e.phase='res';e.t=0;e.ok=ok;S.state='event'}
/* ---- 滑落 ---- */
function fall(by){const s=S;if(s.state==='fall'||s.state==='done')return;const type=s.ev&&s.ev.type;
  s.state='fall';s.fellBy=by;s.fellY=CH.base.position.y;s.fellX=Math.round(rxNow()/ROUTE_LEN*10000);if(VS)vsSend('f',s.fellX);hidePads();HQ=null;if(by==='time')s.fellHaz='';if(Q){Q.done=true;Q=null}ui.innerHTML='';s.halt=false;
  if(by==='time'){toast('日がくれて、これ以上登れなくなりました。',4)}die(by==='time'?'dusk':(type||'fallover'))}
function fallTick(dt){engineStep(dt)}
function onDeadDone(){if(!S.markAsked){S.markAsked=1;askMark()}}
function onTimeUp(){fall('time')}
function onSummit(){summit()}
/* ---- 1こま ---- */
function step(dt){const s=S;if(!s)return;if(VS)vsTick(dt);if(s.practice)practiceTick(dt);
  if(s.state==='run'){s.halt=false;engineStep(dt)}
  else if(s.state==='event'){s.t+=dt;T+=dt;evTick(dt)}
  else if(s.state==='quiz'){s.t+=dt;T+=dt;physStep(dt,true)}
  else if(s.state==='hut'){s.t+=dt;T+=dt;physStep(dt,true);hutTickQ(dt);if(s.t>=s.limit)fall('time')}}
addEventListener('keydown',e=>{if(S&&S.state==='quiz'&&/^(Digit|Numpad)[1-4]$/.test(e.code)){pick(+e.code.slice(-1)-1);e.preventDefault()}});

/* ===== みんなで登る（2〜4人） =====
   ソーシャルトレイルの Realtime Database（rules.firebase）を、REST と EventSource で使う（ライブラリは読まない）。
   書くのは、すべて /trail の下。名前・メールアドレス・学年組番号は書かない（呼び名は me.label と称号）。
     lobby/{単元ID}/{部屋}  … 人を待っている部屋の札：host, label, title, svg, n, max, lv, at
     idx/{部屋}             … 部屋を作った時刻（古い部屋を消すため）
     rooms/{部屋}/meta      … host, unitId, lv, st（wait／go）, at
     rooms/{部屋}/p/{uid}   … label, title, svg（登山者の姿）, at
     rooms/{部屋}/go        … seed（山の形）, qs（部屋を作った人が受け取った問題）, n（出発した人数）, at
     rooms/{部屋}/ev/{id}   … できごと。u（だれ）, k, v, t
        k：p＝進んだ段（ふもと0〜山頂20）　q＝問題が出た（v＝何問めか）　a＝答えた（ok）
           h＝助けた（v＝cut／time／rope、to＝助けた相手、q＝何問めか）　f＝滑落　s＝登頂　x＝途中で抜けた
   順位は、登頂（s）の書きこみにつく Firebase の時刻の順で、それぞれの画面が同じように決める。 */
const VSC={steps:20,waitMin:20,dropMin:180,col:['#c8541e','#2b6fc0','#2d8a4e','#8a4fd0']};
let VS=null;
const FB={base:'',auth:''};
const TS={'.sv':'timestamp'};
function fbOn(){const u=String(R&&R.firebase||'').trim();
  if(!/^https:\/\/[^\s/]+/.test(u)&&!/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?/.test(u))return false;
  FB.base=u.replace(/\.json$/,'').replace(/\/+$/,'');FB.auth=String(R.firebaseAuth||'');return true}
function fbUrl(p,q){const a=[];if(FB.auth)a.push('auth='+encodeURIComponent(FB.auth));if(q)a.push(q);
  return FB.base+'/trail/'+p.split('/').map(encodeURIComponent).join('/')+'.json'+(a.length?'?'+a.join('&'):'')}
async function fb(method,p,body,keep){
  const r=await fetch(fbUrl(p,method==='GET'?'':'print=silent'),{method,body:body===undefined?undefined:JSON.stringify(body),keepalive:!!keep,cache:'no-store'});
  if(!r.ok)throw new Error(r.status===401||r.status===403?'Firebase に書きこめませんでした。Firebase のルールに、トレイルランナーの分が入っているかを先生に確かめてもらってください。':'Firebase につながりませんでした（'+r.status+'）。');
  if(r.status===204)return null;const t=await r.text();return t?JSON.parse(t):null}
function fbSet(root,path,val){const ks=String(path).split('/').filter(Boolean);if(!ks.length)return val;
  root=(root&&typeof root==='object')?Object.assign({},root):{};let o=root;
  for(let i=0;i<ks.length-1;i++){const c=o[ks[i]];o[ks[i]]=(c&&typeof c==='object')?Object.assign({},c):{};o=o[ks[i]]}
  const k=ks[ks.length-1];if(val===null)delete o[k];else o[k]=val;return root}
// 読みつづける。最初にいまの中身、そのあとは変わった所だけが届く
function fbListen(p,on,bad){let data=null,es;try{es=new EventSource(fbUrl(p))}catch(e){if(bad)bad(e);return()=>{}}
  es.addEventListener('put',e=>{try{const m=JSON.parse(e.data);data=fbSet(data,m.path,m.data);on(data)}catch(err){console.warn(err)}});
  es.addEventListener('patch',e=>{try{const m=JSON.parse(e.data);for(const k in m.data)data=fbSet(data,m.path+'/'+k,m.data[k]);on(data)}catch(err){console.warn(err)}});
  es.addEventListener('cancel',()=>{es.close();if(bad)bad(new Error('Firebase を読む許可がありません。先生に Firebase のルールを確かめてもらってください。'))});
  es.onerror=()=>{if(es.readyState===2&&bad)bad(new Error('Firebase につながりませんでした。'))};
  return()=>es.close()}

/* ---- 呼び名・姿 ---- */
const okId=id=>/^r[0-9a-z]{6,14}$/.test(id);
const vsKey=u=>String(u||'').replace(/[.#$\[\]\/]/g,'_').slice(0,64)||'guest';
const svgSrc=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120">'+String(s||'')+'</svg>');
function vsMe(){return{label:String(INIT.me.label||'登山者').slice(0,30),title:String(INIT.me.title||'').slice(0,30),svg:String(INIT.me.avatarSvg||avatarFromNums(INIT.me.avatar||{}))}}
const vsLv=m=>Math.max(1,Math.min(5,Math.round(Number(m.level)||3)));
const vsRoomLv=()=>{const m=VS&&VS.data&&VS.data.meta;return Math.max(1,Math.min(5,Math.round(Number(m&&m.lv)||vsLv(VS.mtn))))};
const LET='ABCD';
function vsPlayers(d){const p=(d&&d.p)||{};
  return Object.entries(p).filter(([u,x])=>x&&typeof x==='object').sort((a,b)=>(+a[1].at||0)-(+b[1].at||0)||(a[0]<b[0]?-1:1))
    .map(([u,x],i)=>({uid:u,i,label:String(x.label||'登山者').slice(0,30),title:String(x.title||'').slice(0,30),svg:String(x.svg||''),ready:x.ready===true}))}
const pName=p=>p?(p.title?p.title+'・':'')+p.label:'登山者';
const badge=p=>`<span class="vsb" style="background:${VSC.col[p.i%4]}">${LET[p.i%4]}</span>`;
const pRow=(p,extra)=>`<div class="vsr">${badge(p)}<img src="${svgSrc(p.svg)}" alt=""><span class="vsn">${esc(p.label)}${p.title?'<br><small>'+esc(p.title)+'</small>':''}</span>${extra||''}</div>`;
function vsStatus(t){const s=$('#vsst');if(s)s.textContent=t||''}
const lobbyPath=id=>'lobby/'+vsKey(VS.mtn.unitId)+'/'+id;

/* ---- 待合所 ---- */
function vsLobby(mtn){
  if(!fbOn()){toast('みんなで登るための通信先（Firebaseのアドレス）が、まだ設定されていません。',3);return}
  vsQuit();VS={mtn,uid:vsKey(INIT.me.uid),stage:'lobby',unsub:null,rooms:{},img:{},st:{},seen:new Set()};
  vsLobbyView();VS.unsub=fbListen('lobby/'+vsKey(mtn.unitId),d=>{if(!VS||VS.stage!=='lobby')return;VS.rooms=d||{};vsLobbyView()},e=>vsStatus(e.message))}
function vsLobbyView(){const v=VS,now=Date.now(),max=R.maxPlayers||4;
  const all=Object.entries(v.rooms||{}).filter(([id,r])=>okId(id)&&r&&typeof r==='object');
  all.forEach(([id,r])=>{if(now-(+r.at||0)>VSC.dropMin*6e4)fb('DELETE',lobbyPath(id)).catch(()=>{})});
  const list=all.filter(([id,r])=>now-(+r.at||0)<VSC.waitMin*6e4&&(+r.n||1)<Math.min(+r.max||max,max)).sort((a,b)=>(+b[1].at||0)-(+a[1].at||0));
  const keep=$('#vsst')?$('#vsst').textContent:'';
  ui.innerHTML=`<div class="scr vsw">${topBar('みんなで登る',{back:'bk',backT:'山を選ぶ',sub:`<b>${esc(v.mtn.name)}</b>　レベル${vsLv(v.mtn)}（${esc((TUNE.level[vsLv(v.mtn)]||{}).name||'')}）`})}<div class="bdy two2">
    <section class="sheet"><header><h2>人を待っている部屋</h2></header>${list.length?`<div class="vsl">${list.map(([id,r])=>`<div class="vsr"><img src="${svgSrc(r.svg)}" alt=""><span class="vsn"><b>${esc(String(r.label||'登山者').slice(0,30))}</b>${r.title?'<br><small>'+esc(String(r.title).slice(0,30))+'</small>':''}</span><span>${R.chooseLevel&&+r.lv?'レベル'+(+r.lv)+'　'+esc(lvName(+r.lv))+'<br>':''}${uic('users',18)}${+r.n||1}／${Math.min(+r.max||max,max)}人</span><button class="b main" data-r="${id}">この部屋に入る</button></div>`).join('')}</div>`
      :'<p class="note">いま、人を待っている部屋はありません。部屋を作ると、同じ山を選んだ人の画面に出ます。</p>'}</section>
    <section class="sheet how"><header><h2>きまり</h2></header><ul><li>${uic('flag')}<span>同じ山に挑む2〜${max}人で、だれが先に山頂に着くかを競います。全員が同じ形の山を登ります。</span></li><li>${uic('down')}<span>滑落した人は、この山をクリアしたことになりません。</span></li><li>${uic('users')}<span>仲間が問題に答えていると、画面の右に知らせが出ます。選択肢を1つ消す・時間をのばす・命綱を渡すのどれかで助けられます。助けるかどうかは、自分で決めます。</span></li></ul></section></div>
    <footer class="bar2"><span class="small" id="vsst">${esc(keep)}</span><span class="sp"></span><button class="b main" id="mkr" data-af>${uic('house')}部屋を作る</button></footer></div>`;wireTop();
  ui.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{b.disabled=true;vsJoin(b.dataset.r)});
  $('#mkr').onclick=()=>{$('#mkr').disabled=true;vsCreate()};$('#bk').onclick=()=>{vsQuit();showSelect()}}
async function vsCreate(){const v=VS,id='r'+Math.random().toString(36).slice(2,10).padEnd(8,'0'),me=vsMe(),lv=vsLv(v.mtn),max=R.maxPlayers||4;
  vsStatus('部屋を作っています…');
  const seed='v'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  try{await fb('PUT','rooms/'+id,{meta:{host:v.uid,unitId:String(v.mtn.unitId),lv,seed,st:'wait',at:TS},p:{[v.uid]:Object.assign({at:TS},me)}});
    await fb('PUT','idx/'+id,TS);
    await fb('PUT',lobbyPath(id),{host:v.uid,label:me.label,title:me.title,svg:me.svg,n:1,max,lv,at:TS})}
  catch(e){vsStatus(e.message);const b=$('#mkr');if(b)b.disabled=false;return}
  vsCleanOld();vsEnterRoom(id,true)}
async function vsJoin(id){const v=VS;if(!okId(id))return;vsStatus('部屋に入っています…');
  try{const m=await fb('GET','rooms/'+id+'/meta');if(!m||m.st!=='wait'){vsStatus('この部屋は、もう出発したか、閉じられました。');vsLobbyView();return}
    await fb('PUT','rooms/'+id+'/p/'+v.uid,Object.assign({at:TS},vsMe()))}
  catch(e){vsStatus(e.message);vsLobbyView();return}
  vsEnterRoom(id,false)}
// 3時間より古い部屋を消す（部屋を作った人が、ついでに行う）
async function vsCleanOld(){try{const ix=await fb('GET','idx');const now=Date.now();
  for(const id in ix||{})if(okId(id)&&now-(+ix[id]||0)>VSC.dropMin*6e4){await fb('DELETE','rooms/'+id).catch(()=>{});await fb('DELETE','idx/'+id).catch(()=>{})}}catch(e){}}

/* ---- 部屋（出発を待つ） ---- */
function vsEnterRoom(id,host){const v=VS;if(v.unsub)v.unsub();vsStatus('');Object.assign(v,{room:id,host,stage:'room',data:null,lastN:1});
  v.unsub=fbListen('rooms/'+id,d=>vsOnRoom(d),e=>{if(VS&&VS.stage==='room')vsBack(e.message)})}
function vsBack(msg){const v=VS;if(!v)return;if(v.unsub)v.unsub();v.unsub=null;v.stage='lobby';v.roomDrawn=0;v.starting=0;v.room=null;v.rooms={};
  vsLobbyView();vsStatus(msg);v.unsub=fbListen('lobby/'+vsKey(v.mtn.unitId),d=>{if(!VS||VS.stage!=='lobby')return;VS.rooms=d||{};vsLobbyView()},e=>vsStatus(e.message))}
function vsOnRoom(d){const v=VS;if(!v)return;v.data=d;
  if(v.stage==='room'){
    if(!d||!d.meta){vsBack('部屋を作った人が、部屋を閉じました。');return}
    const ps=vsPlayers(d),max=R.maxPlayers||4,me=ps.find(p=>p.uid===v.uid);
    if(d.go&&d.meta.st==='go'){vsGo(d);return}
    if(!me){vsBack('部屋から外れました。');return}
    if(me.i>=max){fb('DELETE','rooms/'+v.room+'/p/'+v.uid).catch(()=>{});vsBack('部屋がいっぱいでした。ほかの部屋を選ぶか、部屋を作ってください。');return}
    if(v.host&&ps.length!==v.lastN){v.lastN=ps.length;fb('PATCH',lobbyPath(v.room),{n:ps.length}).catch(()=>{})}
    vsRoomView(ps)}
  else if(v.stage==='climb'||v.stage==='done'||v.stage==='start')vsUpdate(d)}
// 部屋：出発を待つ間に、全員が出発の準備（持ち物選び）をする。準備ができたら「準備ができた」を押して、ほかの人に知らせる
function vsRoomView(ps){const v=VS,max=R.maxPlayers||4,lv=vsLv(v.mtn);
  if(!v.roomDrawn){v.roomDrawn=1;v.pack=v.pack||packLoad(lv);v.ready=false;const keep=$('#vsst')?$('#vsst').textContent:'';
    ui.innerHTML=`<div class="scr pr room">${topBar('部屋で準備する',{back:'lv',backT:'部屋を出る',sub:`<b>${esc(v.mtn.name)}</b>　<span id="vslt"></span>　<span id="vsn"></span>`})}<div class="bdy"><div class="vsl h" id="vsmem"></div>${R.chooseLevel?'<div id="vslv"></div>':''}<div id="prep"></div></div>
      <footer class="bar2"><span class="small" id="vsst">${esc(keep)}</span><span class="sp"></span>${v.host?'<span class="small" id="gon"></span>':'<span class="small">部屋を作った人が「出発する」を押すと、3秒後に始まります。</span>'}<button class="b" id="prdy">準備ができた</button>${v.host?`<button class="b main" id="go">${uic('mt')}出発する</button>`:''}</footer></div>`;wireTop();
    v.rec=lv;v.curLv=0;
    $('#prdy').onclick=()=>{const vv=VS;vv.ready=!vv.ready;$('#prdy').textContent=vv.ready?'準備ができた（取り消す）':'準備ができた';$('#prdy').classList.toggle('main',vv.ready);fb('PATCH','rooms/'+vv.room+'/p/'+vv.uid,{ready:vv.ready}).catch(e=>vsStatus(e.message))};
    const g2=$('#go');if(g2)g2.onclick=()=>{g2.disabled=true;vsStart()};
    $('#lv').onclick=()=>{const vv=VS;if(vv.host){fb('DELETE',lobbyPath(vv.room)).catch(()=>{});fb('DELETE','rooms/'+vv.room).catch(()=>{});fb('DELETE','idx/'+vv.room).catch(()=>{})}
      else fb('DELETE','rooms/'+vv.room+'/p/'+vv.uid).catch(()=>{});vsBack('')}}
  // レベル：部屋を作った人がえらぶ。変わったら、全員の準備の画面（天気と道のようす）を作りなおす
  const clv=vsRoomLv();if(clv!==v.curLv){v.curLv=clv;const s=$('#vslv');if(s){s.innerHTML=levelRow(clv,v.rec,v.host);s.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{const n=+b.dataset.lv;fb('PATCH','rooms/'+v.room+'/meta',{lv:n}).catch(e=>vsStatus(e.message));fb('PATCH',lobbyPath(v.room),{lv:n}).catch(()=>{})})}
    prepPanel($('#prep'),clv,String(v.data.meta.seed||''),v.pack,p=>{v.pack=p});const lt=$('#vslt');if(lt)lt.textContent=`レベル${clv}　${lvName(clv)}（${LEVELS[clv-1].name}）`}
  const list=ps.slice(0,max);$('#vsn').textContent=`${list.length}／${max}人　準備ができた人 ${list.filter(p=>p.ready).length}人`;
  $('#vsmem').innerHTML=list.map(p=>pRow(p,'<span class="vsx">'+(p.ready?'<span class="vsready">✓ 準備ができた</span>':'<span class="small">準備中</span>')+'<span>'+(p.uid===v.uid?'<span class="tag">あなた</span>':'')+(p.uid===v.data.meta.host?'<span class="tag">部屋の主</span>':'')+'</span></span>')).join('');
  const g2=$('#go');if(g2&&!v.starting){g2.disabled=list.length<2;$('#gon').textContent=list.length<2?'2人以上そろうと出発できます。':list.every(p=>p.ready)?'全員の準備ができました。':'まだ準備中の人がいます。出発すると、ほかの人は入れません。'}}
async function vsStart(){const v=VS,ps=vsPlayers(v.data).slice(0,R.maxPlayers||4);if(ps.length<2)return;v.starting=1;vsStatus('問題を受け取っています…');
  let qs;try{qs=await call('gameQuestions',v.mtn.unitId,R.questionsPerClimb,vsRoomLv())}catch(e){v.starting=0;vsStatus(String(e&&e.message||e));return}
  if(!VS||VS.stage!=='room')return;
  if(qs&&qs.closed){v.starting=0;vsStatus(qs.msg||'');return}
  if(!qs||!qs.length){v.starting=0;vsStatus('この山の問題がまだありません。');return}
  v.marked=true;const seed=String(v.data.meta.seed||('v'+Date.now().toString(36)));
  const q2=qs.map(q=>({id:String(q.id),text:String(q.text),choices:q.choices.map(String),answer:+q.answer,note:String(q.note||''),level:+q.level||2}));
  try{await fb('PATCH','rooms/'+v.room,{go:{seed,qs:q2,n:ps.length,at:TS},'meta/st':'go'});fb('DELETE',lobbyPath(v.room)).catch(()=>{})}
  catch(e){v.starting=0;vsStatus(e.message);const b=$('#go');if(b)b.disabled=false}}

/* ---- 出発 ---- */
// Firebase では、配列が数字の名前のついた入れものとして届くことがあるので、どちらでも読む
const arr=a=>Array.isArray(a)?a:(a&&typeof a==='object'?Object.keys(a).sort((x,y)=>x-y).map(k=>a[k]):[]);
function vsQs(a){return arr(a).filter(q=>q&&arr(q.choices).length===4)
  .map(q=>({id:String(q.id||''),text:String(q.text||''),choices:arr(q.choices).map(c=>String(c)),answer:Math.max(0,Math.min(3,+q.answer||0)),note:String(q.note||''),level:+q.level||2}))}
async function vsGo(d){const v=VS;v.stage='start';v.mtn=Object.assign({},v.mtn,{level:Math.max(1,Math.min(5,+d.meta.lv||vsLv(v.mtn)))});const n=Math.max(1,Math.min(4,+d.go.n||4)),ps=vsPlayers(d).slice(0,n);
  if(!ps.find(p=>p.uid===v.uid)){vsBack('この部屋は、あなたが入る前に出発しました。');return}
  v.ps=ps;v.n=ps.length;v.qs=vsQs(d.go.qs);v.seed=String(d.go.seed||'').slice(0,40);v.st={};v.seen=new Set();v.helpSig='';
  ps.forEach(p=>{v.st[p.uid]={step:0,rx:0,q:null,fell:false,sum:false,left:false,t:0}});
  ui.innerHTML=`<div class="ov"><div class="card sm load"><p>出発の準備をしています…</p></div></div>`;
  if(!v.marked){let r;try{r=await call('gameQuestions',v.mtn.unitId,0,v.mtn.level)}catch(e){r={closed:true,msg:String(e&&e.message||e)}}
    if(!VS)return;if(r&&r.closed){vsSend('x',0);const m=r.msg||'';vsQuit();ui.innerHTML=`<div class="ov"><div class="card md"><h2>いまは登れません</h2><p>${esc(m)}</p><button class="b main" id="bk" data-esc>山を選ぶ画面にもどる</button></div></div>`;$('#bk').onclick=boot;return}
    v.marked=true}
  let marks=[];try{marks=await call('gameMarks',v.mtn.unitId)}catch(e){}
  await (window.__yamaLibs||Promise.resolve());if(!VS)return;
  await Promise.all(ps.filter(p=>p.uid!==v.uid).map(p=>svgImg(p.svg||avatarFromNums({})).then(c=>{v.img[p.uid]=c})));
  if(!v.qs.length){vsSend('x',0);vsQuit();ui.innerHTML=`<div class="ov"><div class="card md"><h2>この山の問題を受け取れませんでした</h2><button class="b main" id="bk" data-esc>山を選ぶ画面にもどる</button></div></div>`;$('#bk').onclick=showSelect;return}
  for(let c=3;c>0;c--){ui.innerHTML=`<div class="ov"><div class="card md cd"><p>${esc(v.mtn.name)}　${v.n}人で登ります</p><b class="cdn">${c}</b>
    <div class="vsl">${ps.map(p=>pRow(p,p.uid===v.uid?'<span class="tag">あなた</span>':'')).join('')}</div></div></div>`;await new Promise(r=>setTimeout(r,1000));if(!VS)return}
  v.stage='climb';v.sent=0;v.lastSend=0;
  if(!beginClimb(v.mtn,v.qs,marks,v.seed,Object.assign(packExtra(v.pack||packLoad(vsLv(v.mtn)),vsLv(v.mtn)),{helped:0,rescued:0,rope:false}))){vsSend('x',0);vsQuit();return}
  vsUpdate(v.data)}
const vsSend=(k,v,extra,keep)=>{if(!VS||!VS.room)return Promise.resolve();return fb('POST','rooms/'+VS.room+'/ev',Object.assign({u:VS.uid,k,v:v===undefined?0:v,t:TS},extra||{}),keep).catch(e=>console.warn(e))};

/* ---- 登っている間 ---- */
const HELPN=()=>({cut:'選択肢を1つ消す',time:`時間を${R.helpPlus||10}秒のばす`,rope:'命綱を渡す'});
const vsP=u=>VS&&VS.ps?VS.ps.find(p=>p.uid===u):null;
function vsUpdate(d){const v=VS;if(!v||!v.ps)return;if(d)v.data=d;const ev=(v.data&&v.data.ev)||{};
  for(const id of Object.keys(ev).sort()){if(v.seen.has(id))continue;v.seen.add(id);const e=ev[id];if(!e||typeof e!=='object')continue;
    const p=vsP(e.u),st=p&&v.st[p.uid];if(!st)continue;const mine=p.uid===v.uid,nm=pName(p);
    if(e.k==='p')st.step=Math.max(st.step,Math.max(0,Math.min(VSC.steps,+e.v||0)));
    else if(e.k==='q'){if(!mine&&!st.fell&&!st.sum)st.q={qi:+e.v||0,at:performance.now(),given:null}}
    else if(e.k==='a'){if(st.q&&st.q.qi===(+e.v||0))st.q=null}
    else if(e.k==='h'){if(String(e.to)===v.uid&&!mine&&v.stage==='climb')vsGetHelp(p,String(e.v),+e.q||0)}
    else if(e.k==='f'){if(!st.fell){st.fell=true;st.q=null;if(!mine&&v.stage==='climb')toast(`${esc(nm)}（${LET[p.i]}）が滑落しました。`,2.4)}}
    else if(e.k==='s'){if(!st.sum){st.sum=true;st.q=null;st.t=+e.t||Date.now();st.key=id;st.step=VSC.steps;if(!mine&&v.stage==='climb')toast(`${esc(nm)}（${LET[p.i]}）が頂上に着きました！`,2.4)}}
    else if(e.k==='x'){st.left=true;st.q=null}}
  const r=$('#vsres');if(r)r.innerHTML=vsResHtml();vsHelpView()}
function vsPlace(uid){const v=VS;const s=v.ps.filter(p=>v.st[p.uid].sum).sort((a,b)=>(v.st[a.uid].t-v.st[b.uid].t)||(v.st[a.uid].key<v.st[b.uid].key?-1:1));const i=s.findIndex(p=>p.uid===uid);return i<0?0:i+1}
function vsTick(dt){const v=VS;if(!v||!v.ps||!S)return;const now=performance.now();
  if(v.stage==='climb'&&S.state!=='done'&&S.state!=='fall'&&!S.dead){const stp=Math.floor(Math.max(0,Math.min(1,rxNow()/ROUTE_LEN))*VSC.steps);
    const me=v.st[v.uid];if(me)me.step=Math.max(me.step,stp);
    if(stp>v.sent&&stp<VSC.steps&&now-v.lastSend>900){v.sent=stp;v.lastSend=now;vsSend('p',stp)}}
  for(const p of v.ps){const st=v.st[p.uid];const tg=(st.sum?1:st.step/VSC.steps)*ROUTE_LEN,d=tg-st.rx;st.rx+=Math.sign(d)*Math.min(Math.abs(d),Math.max(70,Math.abs(d)*.9)*dt);
    if(st.q&&now-st.q.at>((R.timeLimit||20)+(R.helpPlus||10)*3+25)*1000)st.q=null}
  v.hv=(v.hv||0)+dt;if(v.hv>.25){v.hv=0;vsHelpView()}}
// 道のりの長さ（rx）から、山の中の位置を出す
function vsPos(rx){rx=Math.max(0,Math.min(ROUTE_LEN,rx));const L=C.legs;
  for(const l of L){if(rx<=l.s+l.len){if(l.p){const x=l.a+Math.sign(l.b-l.a)*(rx-l.s);return{x,y:surf(PL[l.p],x)}}
    const w=WL[l.w],f=l.len?(rx-l.s)/l.len:0;return{x:w.bx+(w.ex-w.bx)*f,y:w.by-(w.by-w.top)*f}}}
  const l=[...L].reverse().find(q=>q.p);return l?{x:l.b,y:surf(PL[l.p],l.b)}:{x:0,y:0}}
function vsDrawGhosts(){const v=VS;if(!v||!v.ps||!C)return;W();G.textAlign='center';
  for(const p of v.ps){if(p.uid===v.uid)continue;const st=v.st[p.uid],im=v.img[p.uid];const q=vsPos(st.rx);
    G.save();G.translate(q.x,q.y);G.globalAlpha=st.fell||st.left?.22:.5;if(im){const go=st.rx!==st.rx0;st.rx0=st.rx;st.wk=(st.wk||0)*.9+(go?.1:0);const w=Math.sin(T*11)*st.wk;G.save();G.translate(0,-Math.abs(w)*2.4);G.rotate(w*.07);G.drawImage(im,-50*PS,-118*PS,100*PS,120*PS);G.restore()}
    G.globalAlpha=st.fell||st.left?.4:.95;G.fillStyle=VSC.col[p.i%4];G.beginPath();G.arc(0,-128*PS,9,0,7);G.fill();G.fillStyle='#fff';G.font='bold 12px "BIZ UDPGothic",sans-serif';G.fillText(LET[p.i%4],0,-128*PS+4.5);G.restore()}
  G.textAlign='left'}
// 進み具合：右の縦の帯に印、右上に一覧
function vsDrawBar(){const v=VS;if(!v||!v.ps||S.state==='done')return;G.setTransform(KS,0,0,KS,0,0);const mx=RTB.x,top=RTB.top,bot=RTB.bot;G.textAlign='center';G.lineWidth=2;
  v.ps.forEach(p=>{if(p.uid===v.uid)return;const st=v.st[p.uid],f=st.sum?1:st.step/VSC.steps,y=bot-(bot-top)*f,x=mx-20;G.globalAlpha=st.fell||st.left?.4:1;G.fillStyle=VSC.col[p.i%4];G.strokeStyle=UI.ink;G.beginPath();G.moveTo(mx-5,y);G.lineTo(x+4,y-7);G.lineTo(x+4,y+7);G.fill();G.beginPath();G.arc(x,y,10,0,7);G.fill();G.stroke();G.fillStyle='#fff';G.font=UIF(12);G.fillText(LET[p.i%4],x,y+4.5);G.globalAlpha=1});
  const w=282,x0=LW-92-w,y0=16,h=14+v.ps.length*27;uiPanel(x0,y0,w,h,14);
  v.ps.forEach((p,k)=>{const st=v.st[p.uid],y=y0+k*27+27;G.fillStyle=VSC.col[p.i%4];G.strokeStyle=UI.ink;G.beginPath();G.arc(x0+22,y-5,9.5,0,7);G.fill();G.stroke();G.fillStyle='#fff';G.font=UIF(12);G.textAlign='center';G.fillText(LET[p.i%4],x0+22,y-.7);G.textAlign='left';
    G.fillStyle=UI.txt;G.font=UIF(15,p.uid===v.uid?1:0);let nm=p.uid===v.uid?'あなた':p.label;while(G.measureText(nm).width>136&&nm.length>2)nm=nm.slice(0,-2)+'…';G.fillText(nm,x0+38,y);
    const pl=st.sum?vsPlace(p.uid):0,s=st.sum?`登頂 ${pl}位`:st.fell?'滑落':st.left?'抜けた':st.q?'問題中':`${Math.round(st.step/VSC.steps*100)}％`;G.fillStyle=st.fell||st.left?'#f0a08c':st.sum?UI.gr:st.q?'#ffd25a':UI.sub;G.textAlign='right';G.fillText(s,x0+w-14,y);G.textAlign='left'})}
// 助ける：問題に答えている仲間の知らせ（右）
function vsBox(){let d=document.getElementById('vsh');if(!d){d=document.createElement('div');d.id='vsh';d.className='vsh';d.hidden=true;ui.parentNode.appendChild(d)}return d}
function vsHelpView(){const v=VS,d=vsBox();const on=v&&v.ps&&v.stage==='climb'&&S&&S.state!=='done'&&S.state!=='fall'&&!S.dead;
  const list=on?v.ps.filter(p=>p.uid!==v.uid&&v.st[p.uid].q&&!v.st[p.uid].fell):[];
  const sig=list.map(p=>p.uid+':'+v.st[p.uid].q.qi+':'+(v.st[p.uid].q.given||'')).join('|');if(sig===(v&&v.helpSig)&&!d.hidden===!!list.length)return;if(v)v.helpSig=sig;
  if(!list.length){d.hidden=true;d.innerHTML='';return}
  const H=HELPN();d.hidden=false;
  d.innerHTML=list.map(p=>{const q=v.st[p.uid].q;return `<div class="vshc"><div class="row" style="gap:6px">${badge(p)}<b>${esc(p.label)}</b></div><p>問題に答えています。助けますか。</p>
    ${q.given?`<p class="small">助けを送りました（${esc(H[q.given])}）。</p>`:`<div class="vshb">${['cut','time','rope'].map(k=>`<button class="b s" data-h="${k}" data-u="${esc(p.uid)}">${esc(H[k])}</button>`).join('')}</div>`}</div>`}).join('');
  d.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>vsHelp(b.dataset.u,b.dataset.h))}
function vsHelp(uid,k){const v=VS;const p=vsP(uid),st=p&&v.st[uid];if(!st||!st.q||st.q.given||!S)return;st.q.given=k;S.helped=(S.helped||0)+1;
  vsSend('h',k,{to:uid,q:st.q.qi});v.helpSig='';vsHelpView();try{if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();window.focus()}catch(e){}}
function vsGetHelp(p,k,qi){const s=S;if(!s||s.state==='done'||s.state==='fall'||s.dead)return;const nm=`${pName(p)}（${LET[p.i]}）`;let msg='';
  if(k==='rope'){if(s.rope)return;s.rope=true;msg=`${nm}から命綱を受け取りました。次のまちがい1回では滑落しません。`;const t=ui.querySelector('.qcard .row');if(t&&!t.querySelector('.rope'))t.insertAdjacentHTML('beforeend','<span class="tag rope">命綱あり</span>')}
  else if(Q&&!Q.done&&s.qi-1===qi&&Q.q===s.qs[qi]){
    if(k==='time'){const add=R.helpPlus||10;Q.left+=add;Q.max=(Q.max||R.timeLimit)+add;msg=`${nm}が、答える時間を${add}秒のばしてくれました。`}
    else if(k==='cut'){Q.cut=Q.cut||[];const wr=[0,1,2,3].filter(i=>i!==Q.q.answer&&!Q.cut.includes(i));if(wr.length<2)return;const c=wr[Math.floor(Math.random()*wr.length)];Q.cut.push(c);
      const b=ui.querySelector(`[data-c="${c}"]`);if(b){b.disabled=true;b.classList.add('cut')}msg=`${nm}が、まちがいの選択肢を1つ消してくれました。`}
    else return}
  else return;
  s.rescued=(s.rescued||0)+1;const h=$('#qh');if(h&&Q&&!Q.done)h.innerHTML+=(h.innerHTML?'<br>':'')+esc(msg);else toast(esc(msg),3)}
// 登頂：自分の書きこみに Firebase の時刻がつくのを待って、順位を決める
async function vsSummit(){const v=VS,t0=performance.now();await vsSend('s',0);
  while(performance.now()-t0<5000&&VS&&!(v.st[v.uid]&&v.st[v.uid].sum))await new Promise(r=>setTimeout(r,200));
  const w=1400-(performance.now()-t0);if(w>0)await new Promise(r=>setTimeout(r,w));v.place=vsPlace(v.uid)||1}
function vsResHtml(){const v=VS;if(!v||!v.ps)return'';const H=v.ps.slice().sort((a,b)=>{const A=v.st[a.uid],B=v.st[b.uid];const r=s=>s.sum?0:(!s.fell&&!s.left)?1:2;
    return r(A)-r(B)||(A.sum&&B.sum?vsPlace(a.uid)-vsPlace(b.uid):B.step-A.step)});
  return `<table class="res">${H.map(p=>{const s=v.st[p.uid];const st=s.sum?`<b>登頂　${vsPlace(p.uid)}位</b>${vsPlace(p.uid)===1?'（優勝）':''}`:s.fell?'滑落':s.left?'途中で抜けた':`登っている途中（${Math.round(s.step/VSC.steps*100)}％）`;
    return `<tr><td style="width:46%">${pRow(p,p.uid===v.uid?'<span class="tag">あなた</span>':'')}</td><td>${st}</td></tr>`}).join('')}</table>`}
// 終わる・抜ける
function vsQuit(){const v=VS;if(!v)return;VS=null;if(v.unsub)try{v.unsub()}catch(e){}
  const d=document.getElementById('vsh');if(d){d.hidden=true;d.innerHTML=''}
  if(!v.room)return;
  if(v.stage==='room'){if(v.host){fb('DELETE',lobbyPath2(v)).catch(()=>{});fb('DELETE','rooms/'+v.room).catch(()=>{});fb('DELETE','idx/'+v.room).catch(()=>{})}else fb('DELETE','rooms/'+v.room+'/p/'+v.uid).catch(()=>{});return}
  if(v.ps&&v.ps.every(p=>{const s=v.st[p.uid];return s.sum||s.fell||s.left})){fb('DELETE','rooms/'+v.room).catch(()=>{});fb('DELETE','idx/'+v.room).catch(()=>{})}}
const lobbyPath2=v=>'lobby/'+vsKey(v.mtn.unitId)+'/'+v.room;
addEventListener('pagehide',()=>{const v=VS;if(!v||!v.room)return;
  if(v.stage==='climb'&&S&&S.state!=='done')fb('POST','rooms/'+v.room+'/ev',{u:v.uid,k:'x',v:0,t:TS},true).catch(()=>{});
  else if(v.stage==='room'){if(v.host){fb('DELETE',lobbyPath2(v),undefined,true).catch(()=>{});fb('DELETE','rooms/'+v.room,undefined,true).catch(()=>{})}else fb('DELETE','rooms/'+v.room+'/p/'+v.uid,undefined,true).catch(()=>{})}});

/* ===== 山小屋と看板 =====
   山小屋（C.huts）と看板（C.boards）の場所は engine/core.js の placeHuts が山の形の番号（seed）から決める。みんなで登るときも、全員の山の同じ場所に出る。
   山小屋の問題は、配られた問題の最後のほうから使う（ミスで出る問題とは分ける）。ミスの問題は HUTC.minMiss 問より少なくしない。
   看板には、問題の解説（note）を出す。「hut」の看板はその先の山小屋の問題、「next」の看板は次にミスをしたときに出る問題の解説。
   正しく答えると、食料・酸素・お守りから1つ選んでもらえる。まちがえても滑落はしない。問題に答えている間も、登頂までの時計は進む。 */
const HUTC={minMiss:4,foodMax:5,missSec:8,missSt:12};
let HQ=null;
function setupHuts(){const s=S,hs=C.huts||[];const n=Math.min(hs.length,Math.max(0,s.qs.length-HUTC.minMiss));
  C.huts=hs.slice(0,n);C.boards=(C.boards||[]).filter(b=>b.hut<n);
  C.huts.forEach((h,i)=>{h.q=s.qs[s.qs.length-n+i]});if(n)s.qs=s.qs.slice(0,s.qs.length-n);s.hutUsed=0}
function boardText(b){const s=S;if(!s)return'';
  if(b.k==='hut'){const h=(C.huts||[])[b.hut];return h&&h.q?h.q.note:''}
  const q=s.qs[s.qi];return q?q.note:'この先も、足もとと天気に気をつけて進みます。'}
function onHut(h){const s=S;if(!s||s.state!=='run'||!h.q)return;s.state='hut';s.halt=true;KEY.L=KEY.R=KEY.S=0;s.bag=false;
  // 背負ってきた物資をわたす（問題に答えなくても受け取ってもらえる）
  let dm='';if(s.cargo>0){const n=s.cargo,f=Math.min(Math.max(0,HUTC.foodMax-s.food),n*RIV.cargo.food);s.delivered=(s.delivered||0)+n;invCargoOut(n);s.food+=f;
    dm=`<p class="note">リュックに入れてきた物資を${n}つ、山小屋にわたしました。${f?`お礼に食料を${f}つもらいました（いま ${s.food}こ）。`:'食料はもう持ちきれないので、お礼は気持ちだけ受け取りました。'}リュックが軽くなり、スタミナが減りにくくなります。</p>`}
  HQ={h,q:h.q,stage:'ask',left:R.timeLimit,done:false};
  ui.innerHTML=`<div class="ov"><div class="card md"><h2>${uic('house',26)}山小屋</h2>${dm}
    <p>山小屋の人が、問題を1つ出してくれます。正しく答えると、登山に役立つものを1つもらえます。</p>
    <p class="small">まちがえても滑落はしません。ここにいる間も、登頂までの時計は進みます。</p>
    <p class="row end"><button class="b" id="hutno" data-esc>${ukey(2)}寄らずに先へ進む</button><button class="b main" id="hutq">${ukey(1)}問題に答える</button></p></div></div>`;navRoot.t=performance.now();
  $('#hutq').onclick=hutAsk;$('#hutno').onclick=()=>hutLeave('山小屋には寄らずに、先へ進みます。')}
function hutAsk(){if(!HQ||HQ.stage!=='ask')return;HQ.stage='q';quizCard({q:HQ.q,hut:1,tag:'山小屋',head:'正しく答えると、登山に役立つものを1つもらえます。',bid:'hb',tid:'hl',at:'data-hc',pick:hutPick})}
function hutTickQ(dt){if(!HQ||HQ.stage!=='q')return;HQ.left-=dt;quizTime('hb','hl',HQ.left,R.timeLimit);if(HQ.left<=0)hutPick(-1)}
function hutPick(c){const s=S;if(!HQ||HQ.stage!=='q')return;HQ.stage='res';const q=HQ.q,ok=c===q.answer;
  s.answered++;if(ok)s.correct++;else s.wrong.push(q.id);s.log.push({q,c,ok,hut:1});s.hutUsed++;s.state='hutres';
  quizMark('data-hc',q,c);setTimeout(()=>{if(S===s&&HQ)ok?hutReward():hutWrong(q,c)},800)}
function hutReward(){const s=S;const R2=[
    {k:'food',t:'食料を1つもらう',d:`行動食が1つふえます（いま ${s.food}こ）。`,ok:s.food<HUTC.foodMax,no:`食料は${HUTC.foodMax}こまでしか持てません。`},
    {k:'oxy',t:'酸素ボンベを満タンにする',d:`酸素が100％になります（いま ${Math.round(s.oxy)}％）。`,ok:s.oxy<99,no:'酸素ボンベは満タンです。'},
    {k:'charm',t:'お守りをもらう',d:'まちがえて滑落しそうなときに、1回だけ身代わりになります。',ok:!s.charm,no:'お守りは、もう持っています。'}].filter(r=>r.k!=='oxy'||(C.thinY>-1e9&&(!s.carry||s.carry.oxy)));
  const im=k=>k==='charm'?uic('star',40):iconSrc(k)?`<img src="${iconSrc(k)}" alt="">`:'';
  ui.innerHTML=`<div class="ov"><div class="card md"><h2 class="ok">正解です</h2><div class="note">${uic('book')}<span>${esc(HQ.q.note)}</span></div>
    <p>山小屋の人が、登山に役立つものを1つくれます。どれにしますか。</p>
    <div class="rw">${R2.map((r,i)=>`<button class="b" data-rw="${r.k}" ${r.ok?'':'disabled'}>${ukey(i+1)}<span class="im">${im(r.k)}</span><b>${r.t}</b><small>${esc(r.ok?r.d:r.no)}</small></button>`).join('')}</div>
    ${R2.some(r=>r.ok)?'':'<p class="row end"><button class="b main" id="hutok">先へ進む</button></p>'}</div></div>`;
  ui.querySelectorAll('[data-rw]').forEach(b=>b.onclick=()=>{const k=b.dataset.rw;
    if(k==='food'){s.food++;hutLeave('食料を1つもらいました。')}
    else if(k==='oxy'){s.oxy=100;hutLeave('酸素ボンベを満タンにしてもらいました。')}
    else{s.charm={name:'山小屋のお守り',id:null};hutLeave('お守りをもらいました。')}});
  const k2=$('#hutok');if(k2)k2.onclick=()=>hutLeave('')}
function hutWrong(q,c){noteCard({q,c,id:'hutok',msg:'<p class="res">山小屋では、何ももらえませんでした。このまま先へ進みます。</p>',go:()=>hutLeave('')})}
function hutLeave(msg){const s=S;HQ=null;ui.innerHTML='';if(!s||s.state==='fall'||s.state==='done')return;s.state='run';s.halt=false;S.hutWait=0;if(msg)toast(msg,2.2)}
addEventListener('keydown',e=>{if(!S||!HQ)return;const m=/^(Digit|Numpad)([1-4])$/.exec(e.code);if(!m)return;const n=+m[2];
  if(HQ.stage==='ask'){e.preventDefault();if(n===1)hutAsk();else if(n===2)hutLeave('山小屋には寄らずに、先へ進みます。')}
  else if(HQ.stage==='q'){e.preventDefault();hutPick(n-1)}
  else if(S.state==='hutres'){const b=ui.querySelectorAll('[data-rw]')[n-1];if(b&&!b.disabled){e.preventDefault();b.click()}}});

/* ===== 出発前の準備・練習の山 =====
   準備：山の形（seed）を先に決め、その山の天気と道のようすを見せる。重さに限りのあるリュック（PACK.cap）に、持っていく物を選んで入れる。
         重いほどスタミナが早く減る（PACK.k）。持ってこなかった道具は、山の上では使えない。前に選んだ物は、その端末に覚えておく。
   練習の山：問題も記録もない短い山で、操作を1つずつためす。はじめての人には、先に練習をすすめる。 */
// 練習の山：練習するたびに新しく作る。やること（PTASK）をすべてためせるように、岩壁・一枚岩・倒れた木・川（浅い川と深い川）がある形を選ぶ
const PRACTICE={lv:2,tries:40};
function practiceSeed(){let best=null,bs=-1;for(let i=0;i<PRACTICE.tries;i++){const sd='p'+Date.now().toString(36)+i.toString(36)+Math.random().toString(36).slice(2,5),c=genCourse(PRACTICE.lv,sd,{rivers:['ford','deep']});
  const rv=c.rivers||[],sc=(c.legs.some(l=>l.w&&!c.walls.find(w=>w.id===l.w).rope)?1:0)+(c.legs.some(l=>l.w&&c.walls.find(w=>w.id===l.w).rope)?1:0)+(c.plats.some(p=>p.logs&&p.logs.length)?1:0)+(rv.some(r=>r.kind==='ford')?1:0)+(rv.some(r=>r.kind==='deep')?1:0);
  if(sc>bs){bs=sc;best=sd}if(sc>=5)break}return best}
const PACKKEY='trailPack',PRACKEY='trailPracticed';
const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}},lsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
/* ---- 持ち物（engine/inv.js の、体の装備とリュック・チョッキのます目）。前に選んだ形を、その端末に覚えておく ---- */
// p＝{v:2, spec（持ち物の形）, cargo（リュックに入れた物資の数。spec の中の cargo の数と同じ）}。前の形（carry・food）は、大きいリュックとチョッキに入れなおす
function packFit(p){const cg=Math.max(0,Math.min(RIV.cargo.max,(p&&p.cargo)|0));
  if(!p||p.v!==2||!p.spec)invDefault(p&&p.carry||{pole:1},p&&p.food!=null?p.food:2);else invFromSpec(p.spec);
  // 前の形（物資を数だけで持っていた）は、リュックのます目に入れなおす
  let n=cargoCount();while(n<cg&&autoPut(mkIt('cargo')))n++;
  return{v:2,spec:invSpec(),cargo:cargoCount()}}
const cargoCount=()=>allIt().filter(it=>it.k==='cargo').length;
function packW(p){packFit(p);return Math.round(allIt().reduce((a,it)=>a+itKg(it),0)*10)/10}
function packCarry(){const c={};for(const it of allIt())if(!isCont(it.k)&&it.k!=='food'&&it.lost==null)c[it.k]=1;return c}
function packLoad(lv){let p=null;try{p=JSON.parse(lsGet(PACKKEY)||'null')}catch(e){}if(!p)p={carry:{pole:1},food:LEVELS[lv-1].food==null?2:LEVELS[lv-1].food};return packFit(p)}
// 物資：リュックのます目に入れて運ぶ。山小屋のない山では、持っていかない
function packExtra(p,lv){p=packFit(p);if(lv&&!LEVELS[lv-1].huts){for(const it of allIt().filter(o=>o.k==='cargo'))takeOut(it);p={v:2,spec:invSpec(),cargo:0}}
  const w=allIt().reduce((a,it)=>a+itKg(it),0),c=packCarry(),food=allIt().filter(it=>it.k==='food').length,cg=cargoCount();
  return{inv:p.spec,carry:c,food,oxy:c.oxy?100:0,packK:1+PACK.k*(w-contKg())/PACK.cap,packW:Math.round(w*10)/10,cargo:cg,cargoN:cg,delivered:0}}
/* ---- その山の天気と道のようす ---- */
// 道のようす：{i 絵記号, n 数, t 短い名前, d くわしい文}。道具がいる所：{need 道具, w 短いわけ, d くわしい文, must ないと登れない}
function prepInfo(lv,seed){const L=LEVELS[lv-1],c=genCourse(lv,seed),R2=[],N=[];
  const slab=c.walls.filter(w=>w.rope).length,wall=c.walls.filter(w=>!w.rope).length,ice=c.plats.filter(p=>p.ice).length,crev=c.gaps.filter(g=>g.kind==='crev').length,gap=c.gaps.length-crev,rv=c.rivers||[],fo=rv.filter(r=>r.kind==='ford').length,dp=rv.filter(r=>r.kind==='deep').length,ri=L.rain>=1?rv.length:rv.filter(r=>r.rise).length;
  const wx=`${L.blizzard?'雪と強い風で、前が見えにくくなります。':L.rain>=1?'雨で道がぬれて、すべりやすくなります。':L.wind>=.9?'ときどき、体が流されるほどの突風が吹きます。':L.wind>=.45?'風があります。':'おだやかな天気です。'}`;
  const r=(i,n,t,d)=>{if(n)R2.push({i,n,t,d})},q=(need,w,d,must)=>N.push({need,w,d,must});
  r('wall',wall,'岩壁',`岩壁が${wall}か所あります。手と足で登ります（道具はいりません）。`);r('slab',slab,'一枚岩',`手がかりのない一枚岩が${slab}か所あります。ロープがないと登れません。`);r('gap',gap,'岩のすき間',`岩のすき間が${gap}か所あります。手前でジャンプします。`);
  r('river',fo,'浅い川',`浅い川が${fo}か所あります。歩いてわたります。水の中ではスタミナが急に減るので、食料を食べてから入ります。`);r('river',dp,'深い川',`深い川が${dp}か所あります。岸でロープにつかまり、F・J を交互に押してわたります。`);if(ri)R2.push({i:'warn',n:ri,t:'増える川',d:`${L.rain>=1?'雨で、':'上流の雨や雪どけで、'}時間がたつほど水かさが増える川が${ri}か所あります。早いうちにわたります。`});
  r('ice',ice,'凍った斜面',`凍った斜面が${ice}か所あります。アイゼンがないと、すべります。`);r('crev',crev,'雪の割れ目',`雪の割れ目（クレバス）が${crev}か所あります。ピッケルがあると、落ちかけても止まれます。`);r('house',L.huts,'山小屋',`山小屋が${L.huts}軒あります。問題に正しく答えると、食料などを1つもらえます。`);
  if(slab)q('rope','一枚岩を登る',`手がかりのない一枚岩が${slab}か所あります。ロープがないと登れません。`,1);if(L.cold)q('rain',L.blizzard?'吹雪の冷えをふせぐ':L.rain>=1?'雨の冷えをふせぐ':'冷たい風をふせぐ','体が冷えます。雨具がないと、スタミナが減りつづけます。');if(ice)q('cramp','凍った斜面を歩く','アイゼンがないと、凍った斜面ですべります。');
  if(c.snow||crev)q('axe',crev?'雪の割れ目で止まる':'雪ですべっても止まる','ピッケルがあると、雪ですべったり、割れ目に落ちかけたりしても止まれます。');if(c.thinY>-1e9)q('oxy','空気がうすい山頂へ','酸素ボンベがないと息が苦しくなり、めまいが起きます。');
  q('pole','急な坂でつかれにくい','急な坂が続くと、つかれます。ストックがあると、つかれにくくなります。');q('lamp','日ぐれの足もとを照らす','時間がかかると、日がくれます。ヘッドランプがあると、足もとが見えます。');q('food',`スタミナが ${TT.st.food} もどる`,`スタミナの減りやすさは「${(L.stamK||1)>=1.8?'とても大きい':(L.stamK||1)>=1.4?'大きい':'ふつう'}」です。食料1つで、スタミナが${TT.st.food}もどります。`);
  return{wx,road:R2,need:N}}
const iconSrc=k=>{const n=aname('icon_'+k,0);if(!n)return'';const im=IMG[n];if(im)return im.src;const emb=window.__yamaAssets||{},base=window.__yamaBase;return emb[n]||(base?base+'assets/'+n+'.webp':'')};
// 準備の画面（el の中に作る）。左：その山の天気・道のようす・役に立つ道具。右：持ち物（体の装備・リュック・チョッキ）と置き場。onChange(p) で、選んだ物を返す
function prepPanel(el,lv,seed,p,onChange){const F=prepInfo(lv,seed);let msg='';p=packFit(p);
  const save=()=>{p={v:2,spec:invSpec(),cargo:cargoCount()};lsSet(PACKKEY,JSON.stringify(p));onChange&&onChange(p)};
  const canAdd=k=>{const it=mkIt(k);if(autoPut(it)){takeOut(it);INV.ver++;return true}return false};
  const stash=()=>{const has=packCarry(),fc=allIt().filter(it=>it.k==='food').length,cc=cargoCount(),ic=k=>iconSrc(k)?`<img src="${iconSrc(k)}" alt="">`:'';
    // 置き場：絵つきのタイルを横に並べる（入れ物 → 道具 → 食料）。入れた物には「✓」がつく
    const cpic=k=>k==='vest'?'<svg viewBox="0 0 48 48" width="44" height="44"><path d="M14 6l6 6h8l6-6 6 6v30H28V20h-8v22H8V12z" fill="#7a8a5a" stroke="#3a3f46" stroke-width="2"/><rect x="11" y="26" width="8" height="8" fill="#5d6b44"/><rect x="29" y="26" width="8" height="8" fill="#5d6b44"/></svg>'
      :`<svg viewBox="0 0 48 48" width="${k==='pack_l'?46:36}" height="${k==='pack_l'?46:36}"><path d="M16 10c0-8 16-8 16 0" fill="none" stroke="#3a3f46" stroke-width="3"/><rect x="9" y="10" width="30" height="34" rx="8" fill="#b5722e" stroke="#3a3f46" stroke-width="2"/><rect x="14" y="26" width="20" height="13" rx="3" fill="#8e5720"/><rect x="9" y="16" width="30" height="5" fill="#8e5720"/></svg>`;
    return [...['pack_s','pack_l','vest'].map(k=>{const on=allIt().some(it=>it.k===k);return{html:`<button data-sk="${k}" class="tile${on?' on':''}" data-tip="${esc(CONT[k].sub)}">${on?'<i>✓</i>':''}<span class="pic">${cpic(k)}</span><b>${esc(CONT[k].name)}</b><small>${CONT[k].kg}kg<br>${CONT[k].w}×${CONT[k].h}ます</small></button>`}}),
      ...ITEMS.filter(i=>i.k!=='food').map(it=>{const on=!!has[it.k],dis=!on&&!canAdd(it.k);return{html:`<button data-sk="${it.k}" data-gear="${it.k}" class="tile${on?' on':''}" ${dis?'disabled':''} data-tip="${esc(it.desc)}">${on?'<i>✓</i>':''}<span class="pic">${ic(it.k)}</span><b>${it.name}</b><small>${it.kg}kg<br>${ISZ[it.k][0]}×${ISZ[it.k][1]}ます</small></button>`}}),
      {html:`<div class="tile food${fc>0?' on':''}"><span class="pic">${ic('food')}</span><b>食料</b><small>1つ ${ITEMS.find(i=>i.k==='food').kg}kg</small><span class="pm"><button data-sk="food" data-sd="-1" data-food="-1" ${fc<=0?'disabled':''}>－</button><b class="fn">${fc}</b><button data-sk="food" data-sd="1" data-food="1" ${canAdd('food')?'':'disabled'}>＋</button></span></div>`},
      ...(LEVELS[lv-1].huts?[{html:`<div class="tile food cargo${cc>0?' on':''}" data-tip="山小屋に届けると、1つにつき食料が${RIV.cargo.food}つもらえ、届けた数が記録に残ります。転んだり落ちかけたりすると、1つ落とします。"><span class="pic">${CARGOPIC}</span><b>届ける物資</b><small>1つ ${RIV.cargo.kg}kg</small><span class="pm"><button data-sk="cargo" data-sd="-1" data-cargo="-1" ${cc<=0?'disabled':''}>－</button><b class="fn">${cc}</b><button data-sk="cargo" data-sd="1" data-cargo="1" ${cc<RIV.cargo.max&&canAdd('cargo')?'':'disabled'}>＋</button></span></div>`}]:[])]};
  const onStash=(k,d)=>{msg='';
    if(k==='cargo'){if(d>0){if(cargoCount()>=RIV.cargo.max)msg=`物資は${RIV.cargo.max}つまでです。`;else if(!autoPut(mkIt('cargo')))msg='物資を入れる場所が空いていません。'}else{const f=allIt().filter(it=>it.k==='cargo').pop();if(f){takeOut(f);INV.ver++}}}
    else if(k==='food'){if(d>0){if(!autoPut(mkIt('food'),['chest','back']))msg='食料を入れる場所が空いていません。'}else{const f=allIt().filter(it=>it.k==='food').pop();if(f){takeOut(f);INV.ver++}}}
    else if(isCont(k)){const cur=allIt().find(it=>it.k===k);if(cur){const s=whereIt(cur).slot;INV.g[s]=[];takeOut(cur);INV.ver++;msg=`${CONT[k].name}をはずしました。中に入れていた物は、置き場にもどしました。`}
      else{const r=equipTo(CONT[k].slot,mkIt(k));if(r&&r.left&&r.left.length)msg='新しい入れ物に入りきらなかった物は、置き場にもどしました。'}}
    else{const cur=allIt().find(it=>it.k===k);if(cur){takeOut(cur);INV.ver++}else if(!autoPut(mkIt(k)))msg='入れる場所が空いていません。'}
    save();paint()};
  let pn=null;
  const paint=()=>{const c=packCarry();
    const has=k=>k==='food'?allIt().some(it=>it.k==='food'):!!c[k],lack=F.need.filter(f=>f.must&&!has(f.need));
    el.innerHTML=`<div class="prep"><aside class="cond"><p class="wx">${uic(wxIc(lv),34)}<span><b>${esc(LEVELS[lv-1].name)}</b>${esc(F.wx)}</span></p>
      <h3>道のようす</h3><div class="road">${F.road.map(f=>`<span data-tip="${esc(f.d)}" tabindex="-1">${uic(f.i,20)}${f.t}<b>${f.n}</b></span>`).join('')}</div>
      <h3>役に立つ道具</h3><ul class="need">${F.need.map(f=>`<li data-need="${f.need}" data-tip="${esc(f.d)}" class="${has(f.need)?'has':f.must?'warn':''}">${iconSrc(f.need)?`<img src="${iconSrc(f.need)}" alt="">`:''}<span><b>${f.need==='food'?'食料':ITEMS.find(i=>i.k===f.need).name}</b><small>${esc(f.w)}</small></span>${uic(has(f.need)?'check':'x',20)}</li>`).join('')}</ul></aside>
      <div class="invw"><div id="invp"></div><p class="pmsg ${msg||lack.length?'warnp':''}">${msg?esc(msg):lack.length?`${uic('warn',20)}この山には、ロープがないと登れない所があります。`:'道具は、山の上で数字キー 1〜8 を押して使います。チョッキの物はすぐ、リュックの物は少し時間がかかります。'}</p></div></div>`;
    pn=invPanel(el.querySelector('#invp'),{mode:'prep',get stash(){return stash()},onStash,onChange:()=>{save();paint()},
      onMsg:m=>{msg=m},
      onClickIt:it=>{if(isCont(it.k))return;const w=whereIt(it);if(w.slot){takeOut(it);if(!autoPut(it))msg='しまう場所が空いていないので、置き場にもどしました。'}else{const s=slotFor(it.k);if(s){const r=equipTo(s,it);if(typeof r==='string'&&r)msg=r}}},
      onUnstash:it=>{if(isCont(it.k)){const s=whereIt(it).slot;INV.g[s]=[]}takeOut(it);INV.ver++}});
};
  paint();save()}
/* ---- 山のレベル（rules.chooseLevel が true のとき、生徒がえらぶ。はじめは先生が決めた山のレベル） ---- */
function lvNames(){const L=Array.isArray(R.levels)?R.levels:[];return [1,2,3,4,5].map(n=>{const x=L.find(l=>+l.level===n)||{};
  return{n,name:String(x.name||['ハイキング','山歩き','登山','険しい山','吹雪の山'][n-1]),hard:x.mix&&x.mix.hard!=null?+x.mix.hard:null}})}
const lvName=n=>(lvNames()[n-1]||{}).name||'';
function levelRow(cur,rec,can){return `<div class="lvrow">${lvNames().map(l=>`<button data-lv="${l.n}" class="b ${l.n===cur?'on':''}" ${can?'':'disabled'} aria-pressed="${l.n===cur}">${uic(wxIc(l.n),30)}<span><b>レベル${l.n}　${esc(l.name)}</b><small>${l.hard!=null?'むずかしい問題 '+l.hard+'％':esc(LEVELS[l.n-1].name)}</small></span>${l.n===rec?'<em>先生のおすすめ</em>':''}</button>`).join('')}</div>`}
/* ---- 一人で登る：準備 ---- */
function prepSolo(mtn,lv0){vsQuit();const rec=Math.max(1,Math.min(5,Math.round(Number(mtn.level)||3))),seed='t'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);let lv=R.chooseLevel&&lv0||rec,pk=packLoad(lv);
  ui.innerHTML=`<div class="scr pr">${topBar('出発の準備',{back:'bk',backT:'山を選ぶ',sub:`<b>${esc(mtn.name)}</b>　<span id="lvt"></span>`})}<div class="bdy">${R.chooseLevel?'<div id="lvs"></div>':''}<div id="prep"></div></div>
    <footer class="bar2">${keyHint(['← ↑ ↓ →','えらぶ'],['Enter','入れる・出す'])}<span class="sp"></span><button class="b main go" id="pgo" data-af>${uic('mt')}この持ち物で出発する</button></footer></div>`;wireTop();
  const draw=()=>{$('#lvt').textContent=`レベル${lv}　${lvName(lv)}（${LEVELS[lv-1].name}）`;const s=$('#lvs');if(s){s.innerHTML=levelRow(lv,rec,true);s.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{lv=+b.dataset.lv;draw();const n=s.querySelector(`[data-lv="${lv}"]`);if(n)n.focus({preventScroll:true})})}
    prepPanel($('#prep'),lv,seed,pk,p=>{pk=p})};
  draw();$('#bk').onclick=showSelect;$('#pgo').onclick=()=>{$('#pgo').disabled=true;startClimb(Object.assign({},mtn,{level:lv}),seed,pk)}}
/* ---- 練習の山 ---- */
const PTASK=[['walk','← → で歩く'],['jump','スペースでジャンプして、倒れた木をこえる'],['dash','Shift を押しながら歩いて、ダッシュする'],['bag','3 キーでストックを手に持つ（I でリュックを開いてもよい）'],
  ['wall','岩壁を、F・J を交互にリズムよく押して登る'],['rope','1 キーでロープを出して、一枚岩を F・J でたぐって登る'],['eat','8 キーで食料を食べる'],['ford','浅い川を歩いてわたる'],['deep','深い川を、ロープ（F・J を交互に押す）でわたる'],['top','山頂に着く']];
// その山でためせることだけを出す（岩壁や川がない山では、その行を出さない）
function ptasks(){const W=C.legs.filter(l=>l.w).map(l=>WL[l.w]),rv=C.rivers||[],no={wall:!W.some(w=>!w.rope),rope:!W.some(w=>w.rope),jump:!C.plats.some(p=>p.logs&&p.logs.length),ford:!rv.some(r=>r.kind==='ford'),deep:!rv.some(r=>r.kind==='deep')};return PTASK.filter(t=>!no[t[0]])}
async function startPractice(){vsQuit();await (window.__yamaLibs||Promise.resolve());
  const mtn={name:'練習の山',unitId:'',level:PRACTICE.lv};
  if(!beginClimb(mtn,[],[],practiceSeed(),{practice:{done:{},x0:null,dashT:0},limit:900,carry:{rope:1,axe:1,pole:1,cramp:1,lamp:1,rain:1},food:3,oxy:0}))return;
  LV=Object.assign({},LEVELS[0],{n:0,name:'練習の山',huts:0,trip:.15});C.bigs={};C.huts=[];C.boards=[];
  toast('<b>練習の山</b>です。問題は出ません。右上の「つぎにやること」を、順にためします。',4)}
function practiceTick(dt){const s=S,P=s.practice;if(!P||!CH)return;const d=P.done,x=CH.base.position.x;if(P.x0==null)P.x0=x;
  const ok=k=>{if(!d[k]){d[k]=1;const t=PTASK.find(q=>q[0]===k);toast(`できました：${t?t[1]:''}`,1.8)}};
  if(Math.abs(x-P.x0)>80)ok('walk');
  // 倒れた木の手前から向こう側へ移ったら、こえたことにする
  if(!d.jump){P.side=P.side||{};for(const p of C.plats){if(s.plat!==p.id)continue;for(const L of p.logs||[]){const k=p.id+':'+Math.round(L);if(Math.abs(x-L)<90){const sd=Math.sign(x-L);if(P.side[k]&&sd&&P.side[k]!==sd)ok('jump');if(sd)P.side[k]=sd}}}}
  if(s.dashing){P.dashT+=dt;if(P.dashT>.8)ok('dash')}
  if(s.eq&&s.eq.hand==='pole')ok('bag');
  if(s.mode==='mant'&&s.mant&&s.mant.w&&!s.mant.w.rope)ok('wall');
  if(s.mode==='mant'&&s.mant&&s.mant.w&&s.mant.w.rope)ok('rope');
  if(s.eat)ok('eat');
  for(const r of C.rivers||[])if(x>r.b+6&&s.plat!==r.p&&(s.riverSeen=s.riverSeen||{})[r.id]){ok(r.kind==='ford'?'ford':'deep')}
  for(const r of C.rivers||[])if(x>r.a&&x<r.b)(s.riverSeen=s.riverSeen||{})[r.id]=1}
// つぎにやること（右上）。できたものは数だけ、のこりは3つまで見せる。はじめの1つを大きく出す
function drawPractice(){const P=S&&S.practice;if(!P||S.dead||S.state==='done')return;g.setTransform(KS,0,0,KS,0,0);const L=ptasks().filter(t=>!P.done[t[0]]),n=ptasks().length-L.length,w=306,x0=LW-92-w,y0=16,X=L.slice(0,3),wrap=(t,m)=>{const a=[];let l='';for(const c of t){if(g.measureText(l+c).width>m){a.push(l);l=c}else l+=c}if(l)a.push(l);return a};g.textAlign='left';g.font=UIF(17);const A=X.length?wrap(tchTx(X[0][1]),w-36):[],h=48+A.length*24+Math.max(0,X.length-1)*23+(X.length>1?10:0);
  uiPanel(x0,y0,w,h,14);g.fillStyle=UI.yel;g.font=UIF(14);g.fillText('つぎにやること',x0+18,y0+25);for(let i=0;i<ptasks().length;i++){g.fillStyle=i<n?UI.gr:'rgba(243,234,210,.25)';g.beginPath();g.arc(x0+w-18-(ptasks().length-1-i)*14,y0+20,4.6,0,7);g.fill()}
  g.fillStyle='#fff';g.font=UIF(17);A.forEach((t,i)=>g.fillText(t,x0+18,y0+52+i*24));g.fillStyle=UI.sub;g.font=UIF(13,0);X.slice(1).forEach((t,i)=>{let u=tchTx(t[1]);while(g.measureText(u).width>w-50)u=u.slice(0,-2)+'…';g.fillText('・'+u,x0+18,y0+56+A.length*24+i*23)})}
function practiceDone(){const s=S;s.state='done';hidePads();lsSet(PRACKEY,'1');s.practice.done.top=1;const L=ptasks().filter(t=>!s.practice.done[t[0]]),n=ptasks().length-L.length;
  setTimeout(()=>{if(S!==s)return;ui.innerHTML=`<div class="ov"><div class="card md"><h2>練習の山の山頂に着きました</h2><div class="two"><canvas data-fig="cheer" data-h=".68" width="260" height="300" class="fig"></canvas><div>
    <p>やることのうち、<b>${n}つ／${ptasks().length}つ</b>ができました。</p>${L.length?`<p class="small">まだのもの：${L.map(t=>esc(tchTx(t[1]))).join('、')}</p>`:''}
    <p>本番の山では、ミスをすると問題が出ます。正しく答えると命拾いします。</p></div></div>
    <p class="row end"><button class="b" id="again">${uic('again')}もう一度練習する</button><button class="b main" id="bk" data-esc data-af>${uic('mt')}山を選ぶ画面にもどる</button></p></div></div>`;
    $('#bk').onclick=showSelect;$('#again').onclick=startPractice},2000)}
function practiceQuit(){if(!S||!S.practice)return;stopLoop();hidePads();S=null;showSelect()}

/* ===== 画面の大きさ・設定・背景・キーでの操作 =====
   画面は窓いっぱいに出す。絵（#cv）は窓の細かさでかき、文字やボタン（#lay）は高さ 720 の大きさで組んでから窓に合わせて拡大・縮小する。
   だから、どの大きさの画面でも、絵とボタンの位置がずれず、画面の外にはみ出さない */
/* ---- 遊ぶ人の設定（端末に覚える） ---- */
const OPT=Object.assign({q:'auto',shake:1,flash:1,aq:1},(()=>{try{return JSON.parse(localStorage.getItem('tr_opt')||'{}')||{}}catch(e){return{}}})());
try{if(!localStorage.getItem('tr_opt')&&matchMedia('(prefers-reduced-motion:reduce)').matches){OPT.shake=0;OPT.flash=0}}catch(e){}
function optSet(k,v){OPT[k]=v;try{localStorage.setItem('tr_opt',JSON.stringify(OPT))}catch(e){}if(k==='q'){OPT.aq=1;STG.n=STG.acc=0;stageFit()}}
/* ---- 窓に合わせる ---- */
// STG.k＝#lay の拡大率　OPT.aq＝自動で下げた絵の細かさ（1＝窓の細かさ）
const STG={k:1,w:0,h:0,n:0,acc:0,last:0,min:1.5,max:2.4};
function stageFit(){const yg=document.getElementById('yg'),wr=$('#wrap'),ly=$('#lay');if(!yg||!wr)return;const od=wr.style.display;wr.style.display='none';let W=yg.clientWidth||innerWidth,H=yg.clientHeight;wr.style.display=od;
  const top=Math.max(0,yg.getBoundingClientRect().top);if(H<240)H=innerHeight-top;H=Math.max(200,Math.min(H,innerHeight));
  let w=W,h=H;if(w/h<STG.min)h=Math.round(w/STG.min);if(w/h>STG.max)w=Math.round(h*STG.max);
  STG.w=w;STG.h=h;STG.k=h/LH;LW=Math.round(LH*w/h);wr.style.width=w+'px';wr.style.height=h+'px';ly.style.width=LW+'px';ly.classList.toggle('nar',LW<1200);ly.style.transform=`scale(${STG.k})`;
  const d=Math.min(1.5,window.devicePixelRatio||1),q=OPT.q==='high'?d:OPT.q==='low'?.62:d*OPT.aq,ch=Math.max(400,Math.min(1080,Math.round(h*q))),cw=Math.round(ch*LW/LH);
  if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch}KS=ch/LH;if(typeof homeDraw==='function'&&!S)homeDraw()}
// 重い端末では、絵の細かさを自動で下げる（文字とボタンは下げない）
function stageMeasure(now){const d=now-STG.last;STG.last=now;if(OPT.q!=='auto'||!S||S.state!=='run'||d>200||d<=0)return;STG.acc+=d;if(++STG.n<45)return;const a=STG.acc/STG.n;STG.n=STG.acc=0;
  if(a>25&&OPT.aq>.55){OPT.aq=Math.max(.55,OPT.aq*(a>45?.7:.84));optSet('aq',OPT.aq);stageFit()}}
addEventListener('resize',stageFit);document.addEventListener('fullscreenchange',()=>setTimeout(stageFit,60));
try{new ResizeObserver(()=>stageFit()).observe(document.getElementById('yg').parentNode)}catch(e){}
function fullToggle(){const e=document.getElementById('yg');if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else if(e.requestFullscreen)e.requestFullscreen().catch(()=>{})}
/* ---- メニューの背景：朝の山と、道の上に立つ自分の登山者 ---- */
const HOMEC={seed:'home',H:3000,snow:0,lv:1};let HOME={raf:0,mode:'idle',t:0,eq:null};
const homeY=x=>598+Math.sin(x*.006+.6)*16+Math.sin(x*.021)*5;
function homeDraw(){if(S)return;G=g;const c0=C,l0=LV,x0=cam.x,y0=cam.y,z0=Z,t0=T;C=HOMEC;LV=LEVELS[0];cam.x=HOME.t*5+400;cam.y=-260;Z=1;T=HOME.t;try{
  flatBg();G.setTransform(KS,0,0,KS,0,0);G.lineJoin='round';G.lineCap='round';
  const top=[];for(let x=-20;x<=LW+20;x+=16)top.push([x,homeY(x)]);
  for(const [x,h,v] of [[36,190,1],[430,150,3],[LW-300,170,7],[LW-90,240,9],[LW-190,140,12]])flPine(x,homeY(x)+6,h,v);
  const fill=(d,c)=>{G.fillStyle=c;G.beginPath();G.moveTo(-20,LH+20);top.forEach((q,i)=>G.lineTo(q[0],q[1]+d+(d>20?Math.sin(q[0]*.05)*6:0)));G.lineTo(LW+20,LH+20);G.fill()};
  fill(0,'#74a84a');fill(16,'#8a6238');fill(62,'#6b4a2b');G.fillStyle='#5b8636';for(let x=-10;x<LW+20;x+=22){const y=homeY(x)+15;G.beginPath();G.moveTo(x-12,y-1);G.quadraticCurveTo(x,y+11,x+12,y-1);G.fill()}
  for(let i=0;i<34;i++){const x=(i*137.7)%LW,y=homeY(x)+36+(i*53)%70,w=6+(i*7)%12;G.fillStyle=i%2?'#a58252':'#4f3620';G.beginPath();G.ellipse(x,y,w,w*.55,.2,0,7);G.fill()}
  G.strokeStyle=FI;G.lineWidth=2.6;G.beginPath();top.forEach((q,i)=>i?G.lineTo(q[0],q[1]):G.moveTo(q[0],q[1]));G.stroke();
  flFlower(90,homeY(90),26,1);flFlower(520,homeY(520),24,2);flCairn(LW-420,homeY(LW-420)+2,40,3);
  if(ready())bdFigure(g,HOME.x||252,homeY(HOME.x||252)+4,HOME.h||262,HOME.mode,HOME.t,HOME.eq)}catch(e){console.warn(e)}finally{C=c0;LV=l0;cam.x=x0;cam.y=y0;Z=z0;T=t0}}
function homeStart(o){HOME=Object.assign({raf:HOME.raf,mode:'idle',t:HOME.t,eq:{hand:'pole'},x:252,h:262},o||{});cancelAnimationFrame(HOME.raf);let l=0;const f=now=>{if(S){HOME.raf=0;return}HOME.raf=requestAnimationFrame(f);if(now-l<45)return;HOME.t+=Math.min(.1,l?(now-l)/1000:.05);l=now;homeDraw();figTick(now)};homeDraw();HOME.raf=requestAnimationFrame(f)}
function drawBackdrop(){homeStart()}
// 画面の中の登山者の絵（<canvas data-fig="walk">）。動きを少しずつ進める。持ち物の画面の体の絵（data-fig="me"）は、いまの装備を着せる
let figL=0;function figTick(now){if(now-figL<50)return;figL=now;const L=document.querySelectorAll('#lay canvas[data-fig]');if(!L.length)return;for(const c of L){const x=c.getContext('2d'),k=c.width/c.clientWidth||2,m=c.dataset.fig,W1=c.width,H1=c.height;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W1,H1);
  const h=H1*(+c.dataset.h||.86);bdFigure(x,W1/2,H1*(+c.dataset.y||.95),h,m==='me'?'front':m,now/1000+(+c.dataset.o||0),m==='me'?invFigEq():c.dataset.eq?JSON.parse(c.dataset.eq):{})}}
function invFigEq(){const e=INV.eq,has=k=>Object.keys(e).some(s=>e[s]&&e[s].k===k);return{hand:e.hand&&e.hand.k,feet:has('cramp')?'cramp':'',oxy:has('oxy'),lamp:has('lamp'),rain:has('rain')}}
/* ---- 絵記号（線の絵） ---- */
const ICP={back:'M15 5l-7 7 7 7',play:'M8 5l11 7-11 7z',pause:'M8 5v14M16 5v14',gear:'M12 8.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1',help:'M9 9a3 3 0 115 2.2c-1.3 1-2 1.6-2 3.1M12 18.2v.3',
  snd:'M4 9.5v5h3.5L12 19V5L7.5 9.5zM15.5 9a4 4 0 010 6M18 6.5a8 8 0 010 11',mute:'M4 9.5v5h3.5L12 19V5L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5',full:'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',flag:'M6 21V4l12 4-12 4.5',user:'M12 12a4 4 0 100-8 4 4 0 000 8zM4.5 20.5c.6-4 3.6-6 7.5-6s6.900 2 7.500 6',users:'M9 11.500a3.500 3.500 0 100-7 3.500 3.500 0 000 7zM2.500 19.500c.5-3.500 3-5.300 6.500-5.300s6 1.800 6.500 5.300M16 5a3.300 3.300 0 010 6.300M18 14.500c2 .7 3.200 2.300 3.500 4.500',
  clock:'M12 3.500a8.500 8.500 0 100 17 8.500 8.500 0 000-17zM12 7.500V12l3.200 2',check:'M5 12.500l4.500 4.500L19 7.500',x:'M6 6l12 12M18 6L6 18',mt:'M2.500 19.500L9.500 7l4 7 2.500-4 5.500 9.500zM7.300 11l2.200 1.600L11.600 11',wind:'M3 9h10.500a2.700 2.700 0 10-2.600-3.500M3 13h15a2.700 2.700 0 11-2.600 3.500M3 17h7',rain:'M7 14a4 4 0 01.4-8 5 5 0 019.400 1.500A3.300 3.300 0 0117 14zM8 17l-1 3M12.500 17l-1 3M17 17l-1 3',
  snow:'M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9M12 6l-2-2M12 6l2-2M12 18l-2 2M12 18l2 2',sun:'M12 7.500a4.500 4.500 0 100 9 4.500 4.500 0 000-9zM12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300L19 19M19 5l-1.700 1.700M6.700 17.300L5 19',cloud:'M7 18a4.200 4.200 0 01.4-8.400 5.500 5.500 0 0110.600 1.600A3.500 3.500 0 0117.500 18z',
  house:'M3.500 11.500L12 4.500l8.500 7M6 10v9.500h12V10M10 19.500v-5h4v5',river:'M3 8c3-3 6 3 9 0s6 3 9 0M3 13c3-3 6 3 9 0s6 3 9 0M3 18c3-3 6 3 9 0s6 3 9 0',wall:'M6 21L8 3h8l2 18M10 8h1.500M13 12h1.500M9.500 16H11',slab:'M6 21L8 3h8l2 18M12 3v13M12 16a2 2 0 102 2',gap:'M2 9h6l1 12M22 9h-6l-1 12M9.500 5q2.500-3 5 0M14.500 5V2.500M14.500 5H12',ice:'M3 19L21 9M7 13l-1.500-4M12 11l-1-5M17 8l-.5-4M21 9v10H3',crev:'M2 8h5l3 13 2-13M12 8l1 7 3-7h6',log:'M4 10h13a3 4 0 010 8H4a3 4 0 010-8zM17 10a3 4 0 000 8',
  star:'M12 3.500l2.600 5.500 6 .8-4.400 4.200 1.100 6L12 17l-5.300 3 1.100-6L3.400 9.800l6-.8z',box:'M4 7.500h16v12H4zM4 11.500h16M9 7.500v12M15 7.500v12',lost:'M9 4h6v3l1.500 2v11h-9V9L9 7zM7.500 13h9',again:'M19.500 8A8.500 8.500 0 104 14.500M20 3.500V8.500h-5',book:'M12 6.500C10 5 7 4.500 3.500 5v13.500c3.500-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500zM12 6.500V20',down:'M12 4v14M6 12.500l6 6 6-6',pack:'M6 10a6 6 0 0112 0v10H6zM9 14h6v4H9zM9.500 4.500a2.500 2.500 0 015 0',warn:'M12 4L2.500 20h19zM12 10v5M12 17.300v.4',pts:'M12 3.500a8.500 8.500 0 100 17 8.500 8.500 0 000-17zM12 7.500l1.300 2.800 3 .4-2.200 2.100.5 3-2.600-1.500-2.600 1.500.5-3-2.200-2.100 3-.4z',bolt:'M13 2.500L5 13.500h6l-1 8 8-11h-6z'};
const uic=(k,s)=>`<svg class="uic" viewBox="0 0 24 24" ${s?`style="width:${s}px;height:${s}px"`:''} aria-hidden="true"><path d="${ICP[k]||''}"/></svg>`;
const ukey=k=>`<kbd>${k}</kbd>`;
const WXIC=['sun','cloud','rain','wind','snow'],wxIc=lv=>WXIC[Math.max(1,Math.min(5,lv))-1];
/* ---- キーボードだけで、どの画面も動かせるようにする：矢印＝ボタンを選ぶ　Enter＝決める　Esc＝もどる（[data-esc] を押す） ---- */
function navRoot(){const L=[...document.querySelectorAll('#lay .modal,#lay .invov')].filter(e=>e.offsetParent);return L[L.length-1]||(ui.firstElementChild?ui:null)}
const navList=r=>[...r.querySelectorAll('button:not(:disabled):not([hidden]),[tabindex="0"]')].filter(b=>b.offsetParent&&getComputedStyle(b).visibility!=='hidden');
function navMove(dx,dy){const r=navRoot();if(!r)return false;const L=navList(r);if(!L.length)return false;const a=document.activeElement;if(!L.includes(a)){(L.find(b=>b.matches('[data-af],.main,.on'))||L[0]).focus();return true}
  const c=q=>{const b=q.getBoundingClientRect();return[b.left+b.width/2,b.top+b.height/2,b]},[ax,ay,A]=c(a);let best=null,bs=1e9;for(const b of L){if(b===a)continue;const [x,y,B]=c(b);
    const f=dx?(dx>0?B.left-A.right:A.left-B.right):(dy>0?B.top-A.bottom:A.top-B.bottom);if(f<-6)continue;const ov=dx?Math.max(0,Math.max(A.top,B.top)-Math.min(A.bottom,B.bottom)):Math.max(0,Math.max(A.left,B.left)-Math.min(A.right,B.right));
    const sc=Math.max(0,f)+ov*2.4+(dx?Math.abs(y-ay)*.25:Math.abs(x-ax)*.12);if(sc<bs){bs=sc;best=b}}
  if(best){best.focus();best.scrollIntoView({block:'nearest'})}return true}
addEventListener('keydown',e=>{const D={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.code];
  if(e.code==='Escape'){if(S&&S.bag){S.bag=false;e.preventDefault();return}const r=navRoot(),b=r&&r.querySelector('[data-esc]');if(b){e.preventDefault();b.click()}else if(!r&&S&&canControl()){e.preventDefault();pauseOpen()}return}
  if(S&&S.bag&&D)return;const r=navRoot();if(!r)return;
  // 問題のカード：走っていたときのキーで、まちがって答えないようにする（はじめの .5 秒と、スペースは受けつけない）
  if(S&&(S.state==='quiz'||S.state==='hut')){if(e.code==='Space'){e.preventDefault();return}if((D||e.code==='Enter')&&(e.repeat||performance.now()-(navRoot.t||0)<500)){e.preventDefault();return}}
  // まだ何も選んでいないときの Enter は、おすすめのボタン（[data-af]）を押す
  if(e.code==='Enter'&&!e.repeat&&!e.isComposing&&!navList(r).includes(document.activeElement)&&!/INPUT|TEXTAREA|SELECT|SUMMARY/.test((document.activeElement||{}).tagName||'')){const b=r.querySelector('[data-af]:not(:disabled)');if(b&&b.offsetParent){e.preventDefault();b.click()}return}
  if(D&&navMove(D[0],D[1]))e.preventDefault()});
addEventListener('keyup',e=>{if(e.code==='Space'&&S&&S.state==='quiz')e.preventDefault()});
/* ---- 説明の札：data-tip のついた物に、マウスを置く・指でふれる・キーで選ぶと出る ---- */
let TIPE=null;function tipShow(t){if(!TIPE){TIPE=document.createElement('div');TIPE.className='tip2';TIPE.setAttribute('role','tooltip')}const L=$('#lay');L.appendChild(TIPE);TIPE.innerHTML=esc(t.dataset.tip).replace(/\n/g,'<br>');const a=t.getBoundingClientRect(),b=L.getBoundingClientRect(),k=STG.k,w=TIPE.offsetWidth,h=TIPE.offsetHeight,x=(a.left-b.left)/k+a.width/k/2-w/2,up=(a.top-b.top)/k-h-10;
  TIPE.style.left=Math.max(8,Math.min(LW-w-8,x))+'px';TIPE.style.top=(up>4?up:(a.bottom-b.top)/k+10)+'px'}
function tipHide(){if(TIPE)TIPE.remove()}
document.addEventListener('pointerover',e=>{const t=e.target.closest&&e.target.closest('#lay [data-tip]');if(t)tipShow(t);else tipHide()});document.addEventListener('focusin',e=>{const t=e.target.closest&&e.target.closest('#lay [data-tip]');if(t&&t.matches(':focus-visible'))tipShow(t);else tipHide()});document.addEventListener('pointerdown',e=>{if(!(e.target.closest&&e.target.closest('[data-tip]')))tipHide()});
/* ---- 案内の文のキーの名前を、指で遊ぶときは画面のボタンの名前にかえる ---- */
const TCHT=[[/E キーを押すと（画面の「雪をぬぐう」を押しても）/g,'画面の「雪をぬぐう」を押すと'],[/左手（F）と右手（J）/g,'「左手」と「右手」'],[/F・J/g,'「左手」「右手」'],[/そばで F を/g,'そばで「拾う」を'],[/([1-8]) キー/g,'画面の下の $1 '],[/（スペース）/g,'（「ジャンプ」）'],[/スペース(キー)?/g,'「ジャンプ」'],[/Shift( キー)?/g,'「ダッシュ」'],[/↓/g,'「しゃがむ」'],[/← →/g,'◀ ▶'],[/I で/g,'「リュック」で'],[/I キー/g,'「リュック」'],[/をクリック(（タップ）)?/g,'をタップ']];
function tchTx(h){if(INM.touch)for(const [a,b] of TCHT)h=h.replace(a,b);return h}
/* ---- 指で遊ぶときのボタン：いま使えるものだけを出す ---- */
let PADK='';function padTick(){const mb=$('#hbMenu'),mh=!(canControl()||S&&S.paused);if(mb.hidden!==mh)mb.hidden=mh;const on=INM.touch&&canControl()&&!S.bag,hand=on&&(S.mode==='climb'||S.mode==='rope'||S.mode==='trav'),walk=on&&S.mode==='walk',br=walk&&!!(S.gustW||S.burst||Math.abs(WIND.v)>.72&&(PL[S.plat]||{}).exposed),pk=walk&&!!S.lostNear&&!S.pick,wp=on&&LV.blizzard&&SNOWS.cov>SCR.show*.7,k=[on,hand,walk,br,pk,wp].map(Number).join('');
  if(k===PADK)return;PADK=k;$('#padL').hidden=!walk;$('#padR').hidden=!on;const s=(q,v)=>document.querySelectorAll('#padR '+q).forEach(b=>b.hidden=!v);s('.p-walk',walk);s('.p-hand',hand);$('#padR').classList.toggle('hands',hand);s('.p-brace',br);s('.p-pick',hand||pk);s('.p-wipe',wp);const p=$('#padR .p-pick');p.textContent=pk?'拾う':'左手';if(!br)KEY.D=0;if(!walk)KEY.L=KEY.R=KEY.S=0}
function showPads(){PADK='';$('#hbMenu').hidden=false;padTick()}
function hidePads(){PADK='';$('#padL').hidden=$('#padR').hidden=true;$('#hbMenu').hidden=true}
$('#hbMenu').innerHTML=uic('pause',24);$('#hbMenu').onclick=()=>{if(canControl())pauseOpen()};
const fxTick=dt=>physStep(dt,true);   // 登頂・滑落のあと：体は止めて、砂ぼこりやカメラだけを進める
stageFit();

/* ===== 画面：山を選ぶ・出発の準備・問題・まちがい・標識・結果・一時停止・設定・操作のしかた =====
   どの画面も同じ形にする：上の帯（題・もどる・設定）→ 中身 → 下の帯（おもなボタン）。中身は画面に収め、長い表だけが中で動く。
   ボタンの [data-esc] は Esc で、[data-af] は矢印キーを押したときに最初に選ばれる */
const keyHint=(...a)=>`<span class="keys">${a.map(([k,t])=>`<span>${k.split(' ').map(ukey).join('')}${t}</span>`).join('')}</span>`;
// 上の帯。back＝もどるボタンの id と文
function topBar(title,o={}){return `<header class="bar1">${o.back?`<button class="b ic" id="${o.back}" data-esc aria-label="もどる">${uic('back')}<span>${o.backT||'もどる'}</span></button>`:''}<h1>${title}</h1>${o.sub?`<span class="sub">${o.sub}</span>`:''}<span class="sp"></span>${o.right||''}<button class="b ic" data-set aria-label="設定">${uic('gear')}<span>設定</span></button><button class="b ic" data-help aria-label="操作のしかた">${uic('help')}<span>操作</span></button></header>`}
function wireTop(){ui.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>setOpen());ui.querySelectorAll('[data-help]').forEach(b=>b.onclick=()=>helpOpen())}
const pips=n=>`<span class="pips" aria-label="むずかしさ ${n}">${[1,2,3,4,5].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</span>`;
const mmss=t=>`${Math.floor(t/60)}分${String(Math.round(t%60)).padStart(2,'0')}秒`;
// 山の小さな絵（レベルが上がるほど高く、けわしく、雪が多い）。登頂した山には旗が立つ
function mtPic(lv,done){const h=[30,38,46,54,60][lv-1],y=74-h,sn=[0,.18,.3,.36,.6][lv-1],w=[44,42,38,34,33][lv-1],sx=(f,s)=>50+s*w*f;return `<svg class="mtp" viewBox="0 0 100 80" aria-hidden="true"><rect width="100" height="80" rx="10" fill="${['#a9d6ee','#b9d2df','#9db6c4','#c3cfd6','#dfe7ee'][lv-1]}"/><path d="M4 74L24 ${y+h*.55}L38 74z" fill="#8fae9b" stroke="#1d2328" stroke-width="1.6"/><path d="M${50-w} 74L50 ${y}L${50+w} 74z" fill="${lv<3?'#7ea35a':lv<5?'#a08f78':'#8f9aa5'}" stroke="#1d2328" stroke-width="2.4" stroke-linejoin="round"/><path d="M50 ${y}L${50+w} 74H${50+w*.3}L${50+w*.12} ${y+h*.6}z" fill="rgba(20,28,34,.2)"/>${sn?`<path d="M50 ${y}L${sx(sn,1)} ${y+h*sn}L${50+w*sn*.4} ${y+h*sn*.8}L50 ${y+h*sn*1.15}L${50-w*sn*.45} ${y+h*sn*.78}L${sx(sn,-1)} ${y+h*sn}z" fill="#f7fbff" stroke="#1d2328" stroke-width="1.6" stroke-linejoin="round"/>`:''}<path d="M0 74h100v6H0z" fill="#5b8636"/>${done?`<path d="M50 ${y}v-13" stroke="#1d2328" stroke-width="2.4"/><path d="M50 ${y-13}l13 4-13 4.500z" fill="#d4492d" stroke="#1d2328" stroke-width="1.6"/>`:''}</svg>`}
/* ---- 山を選ぶ ---- */
function showSelect(){stopLoop();S=null;hidePads();homeStart();const o=INIT.open||{ok:true},M=INIT.mountains,done=M.filter(m=>m.best&&m.best.summit).length,first=!lsGet(PRACKEY);
  ui.innerHTML=`<div class="scr sel">
    <div class="ttl"><h1>トレイルランナー</h1><p>学んだ単元の山に登り、山頂をめざします</p></div>
    <nav class="side"><button id="prac" class="b ${first?'main':''}">${uic('flag')}<span>練習の山<small>問題なし・2分ほど</small></span></button><button class="b" data-help>${uic('help')}<span>操作のしかた</span></button><button class="b" data-set>${uic('gear')}<span>設定</span></button></nav>
    <section class="sheet"><header><h2>登る山をえらぶ</h2>${M.length?`<span class="cnt">${uic('flag',20)}登頂した山 <b>${done}</b>／${M.length}</span>`:''}</header>
    ${INIT.me.teacher?`<p class="note sm"><b>先生のためしです。</b>記録とポイントは残りません。</p>`:''}${o.ok?'':`<p class="note sm warn"><b>${esc(o.msg)}</b></p>`}
    ${M.length?'':`<div class="note"><b>いま登れる山はありません。</b><br>山になるのは、単元の最後の授業が始まった単元と、自分が登頂した単元です。その単元の問題を先生が確かめ終わると、ここに山が出ます。</div>`}
    <div class="mts">${M.map((m,i)=>{const lv=Math.max(1,Math.min(5,Math.round(+m.level||3))),d=m.best&&m.best.summit;return `<article class="mtc${d?' done':''}">${mtPic(lv,d)}<div class="n"><b>${esc(m.name)}</b><span class="meta">${esc(m.field)}・${esc(m.nen)}年</span><span class="meta">${uic(wxIc(lv),18)}レベル${lv}　${esc((TUNE.level[lv]||{}).name||'')}${pips(lv)}</span><span class="meta st">${d?`${uic('flag',17)}登頂ずみ（${esc(m.best.at)}）`:'まだ登頂していません'}${m.best&&m.best.plays?`　挑んだ回数 ${m.best.plays}回`:''}</span></div>
      <div class="bt"><button class="b main" data-i="${i}" ${i?'':'data-af'} ${o.ok?'':'disabled'}>${uic('user')}一人で登る</button><button class="b" data-v="${i}" ${o.ok&&R.firebase?'':'disabled'} ${R.firebase?'':'data-tip="2〜4人の対戦です。ソーシャルトレイルの設定に、Firebase のアドレスを入れると使えます。"'}>${uic('users')}みんなで登る</button></div></article>`}).join('')}</div>
    ${LIVE?'':`<details class="dev"><summary>試作の切りかえ（ソーシャルトレイルにつながっていないときだけ出ます）</summary><div class="row small">姿：${SAMPLES.map((x,i)=>`<button data-sm="${i}" class="b s ${MOCKOPT.sample===i?'on':''}">${'ABC'[i]}</button>`).join('')}<button data-sm="9" class="b s ${MOCKOPT.sample===9?'on':''}">数字から</button>　血の表現：<button data-bl="1" class="b s ${MOCKOPT.blood?'on':''}">あり</button><button data-bl="0" class="b s ${MOCKOPT.blood?'':'on'}">なし</button>　<button data-cl class="b s">${MOCKOPT.closed?'遊べない時間（ためし中）':'遊べない時間をためす'}</button><button data-te class="b s">${MOCKOPT.teacher?'先生として（ためし中）':'先生として開く'}</button></div></details>`}
    </section><footer class="kf">${keyHint(['← ↑ ↓ →','えらぶ'],['Enter','決める'])}<span class="crd">標識の絵記号：game-icons.net（CC BY 3.0）、Material Design Icons（Apache License 2.0）</span></footer></div>`;
  wireTop();
  ui.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const m=M[+b.dataset.i];askPractice(()=>prepSolo(m))});ui.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{const m=M[+b.dataset.v];askPractice(()=>vsLobby(m))});$('#prac').onclick=startPractice;
  ui.querySelectorAll('[data-sm]').forEach(b=>b.onclick=()=>{MOCKOPT.sample=+b.dataset.sm;boot()});ui.querySelectorAll('[data-bl]').forEach(b=>b.onclick=()=>{MOCKOPT.blood=b.dataset.bl==='1';boot()});
  const cl=ui.querySelector('[data-cl]');if(cl)cl.onclick=()=>{MOCKOPT.closed=!MOCKOPT.closed;boot()};const te=ui.querySelector('[data-te]');if(te)te.onclick=()=>{MOCKOPT.teacher=!MOCKOPT.teacher;boot()}}
// はじめての人には、先に練習の山をすすめる
function askPractice(go){if(lsGet(PRACKEY)){go();return}
  modal(`<h2>はじめての人へ</h2><div class="two"><canvas data-fig="walk" data-eq='{"hand":"pole"}' width="260" height="300" class="fig"></canvas><div><p>歩く・ジャンプ・岩壁を登る・ロープ・道具など、いろいろな動きをします。</p><p>先に「練習の山」で、操作を1つずつためします。問題は出ません。2分ほどで終わります。</p></div></div><p class="row end"><button class="b" id="nopr" data-esc>練習しないで登る</button><button class="b main" id="gopr" data-af>${uic('flag')}練習の山へ</button></p>`,'md');
  $('#gopr').onclick=()=>{modalClose();startPractice()};$('#nopr').onclick=()=>{modalClose();lsSet(PRACKEY,'skip');go()}}
/* ---- 上に重ねる小さな画面 ---- */
function modal(html,cls){const d=document.createElement('div');d.className='modal ov';d.innerHTML=`<div class="card ${cls||''}" role="dialog" aria-modal="true">${html}</div>`;$('#lay').appendChild(d);const f=document.activeElement;d._f=f;figTick(performance.now()+99);const a=d.querySelector('[data-af]');if(a)a.focus({preventScroll:true});return d}
function modalClose(){const L=document.querySelectorAll('#lay .modal'),d=L[L.length-1];if(!d)return;d.remove();tipHide();try{if(d._f&&d._f.isConnected)d._f.focus({preventScroll:true})}catch(e){}}
/* ---- 設定 ---- */
const seg=(k,v,L)=>`<span class="seg" data-seg="${k}">${L.map(([q,t])=>`<button class="b s${String(q)===String(v)?' on':''}" data-v2="${q}" aria-pressed="${String(q)===String(v)}">${t}</button>`).join('')}</span>`;
function setOpen(){const d=modal('','md'),c=d.firstChild;const paint=()=>{c.innerHTML=`<h2>設定</h2><div class="sets">
    <div><b>${uic('snd')}音</b>${seg('snd',SND.on?1:0,[[1,'あり'],[0,'なし']])}<small>${ukey('M')} でも切りかえられます</small></div>
    <div><b>${uic('mt')}山の絵</b>${seg('look',LOOK.v,[['flat','描画'],['photo','写真']])}<small>描画は、線と色でかいた軽い絵です</small></div>
    <div><b>${uic('star')}絵の細かさ</b>${seg('q',OPT.q,[['auto','自動'],['high','細かい'],['low','軽い']])}<small>動きが重いときは「軽い」にします</small></div>
    <div><b>${uic('warn')}画面のゆれ</b>${seg('shake',OPT.shake,[[1,'あり'],[0,'なし']])}</div>
    <div><b>${uic('bolt')}光の点滅</b>${seg('flash',OPT.flash,[[1,'あり'],[0,'なし']])}<small>雷などの、強い光</small></div>
    ${document.fullscreenEnabled?`<div><b>${uic('full')}画面いっぱい</b>${seg('full',document.fullscreenElement?1:0,[[1,'する'],[0,'しない']])}</div>`:''}</div><p class="row end"><button class="b main" data-esc data-af id="setok">閉じる</button></p>`;
    $('#setok').onclick=modalClose;c.querySelectorAll('[data-seg] button').forEach(b=>b.onclick=()=>{const k=b.parentNode.dataset.seg,v=b.dataset.v2;if(k==='snd'){if(SND.on!==(v==='1'))sndToggle()}else if(k==='look')setLook(v);else if(k==='full')fullToggle();else optSet(k,k==='q'?v:+v);
      setTimeout(()=>{if(!c.isConnected)return;paint();const n=c.querySelector(`[data-seg="${k}"] [data-v2="${v}"]`);if(n)n.focus()},k==='full'?150:0)})};paint();$('#setok').focus({preventScroll:true})}
/* ---- 操作のしかた ---- */
const HELPT=[['walk','歩く','← →','走る（ダッシュ）は Shift を押しながら。スタミナが早く減ります'],['jump','とぶ','Space','岩のすき間・倒れた木・石をこえます'],['climb','岩壁を登る','F J','左手と右手を交互に。輪が光ったときに押すと、リズムよく速く登れます'],['climb','ロープ・深い川','F J','一枚岩では、先に 1 キーでロープを出します'],
  ['front','道具を使う','1 〜 8','チョッキの物はすぐ、リュックの物は少し時間がかかります'],['front','リュックを開く','I','入れかえます。長い物は R キーか右上の矢印で横向きにできます'],['brace','突風にたえる','↓','押している間、しゃがんで体が流されにくくなります'],['pick','落とし物を拾う','F','届けると、ソーシャルトレイルのポイントになります'],['front','雪をぬぐう','E','吹雪で、画面に雪がついたとき']];
const HELPX=[['book','問題','足をふみはずす・転ぶ・手がはずれるなどのミスをすると、その単元の問題が出ます。正しく答えると命拾いし、まちがえると滑落します。落石・雪崩・落雷では、かならず出ます。'],['house','山小屋','入り口の前で止まると入れます。正しく答えると、食料・お守りなどを1つもらえます。手前の看板には、山小屋の問題のヒントがあります。'],['star','お守り','道ばたに残る登山者のそばを通ると受け取れます。まちがい1回の身代わりになります。'],
  ['pack','道具','アイゼン＝凍った斜面　酸素＝空気がうすい所　ピッケル＝雪ですべったとき　ストック＝坂道　ライト＝日ぐれ　雨具＝雨や雪の冷え　食料＝スタミナをもどす'],['clock','時間','日がくれるまでに山頂に着きます。問題に答えている間も、時間は進みます。'],['river','川','浅い川は、止まらずに歩いてわたります。雨の日は、時間がたつほど水かさが増えます。']];
function helpOpen(){const d=modal(`<h2>操作のしかた</h2><div class="hgrid">${HELPT.map(([f,t,k,x],i)=>`<div class="hc"><canvas data-fig="${f}" data-o="${i*.7}" data-eq='${JSON.stringify({hand:i===0?'pole':i===4?'axe':i===8?'':'',rain:i===8})}' width="150" height="150"></canvas><div><b>${t}</b><span class="ks">${k.split(' ').map(q=>q==='〜'?'〜':ukey(q)).join('')}</span><small>${x}</small></div></div>`).join('')}</div><div class="hx">${HELPX.map(([i,t,x])=>`<div>${uic(i)}<b>${t}</b><small>${x}</small></div>`).join('')}</div><p class="row end"><button class="b main" data-esc data-af id="hpok">閉じる</button></p>`,'xl');$('#hpok').onclick=modalClose}
/* ---- 一時停止（Esc）。みんなで登るときは、時間は止まらない ---- */
function pauseOpen(){if(!canControl())return;for(const k in KEY)KEY[k]=0;jumpQ=0;S.paused=true;const pr=!!S.practice;
  const d=modal(`<h2>${VS?'メニュー':'一時停止'}</h2><p class="small">${VS?'みんなで登っているので、時間は止まりません。':'登頂までの時計も止まっています。'}</p><div class="menu"><button class="b main" id="pzgo" data-esc data-af>${uic('play')}続ける</button><button class="b" data-help>${uic('help')}操作のしかた</button><button class="b" data-set>${uic('gear')}設定</button><button class="b dan" id="pzq">${uic('down')}${pr?'練習をやめる':'下山する'}</button></div>`,'sm');
  d.querySelector('[data-help]').onclick=helpOpen;d.querySelector('[data-set]').onclick=setOpen;$('#pzgo').onclick=()=>{modalClose();if(S)S.paused=false};
  $('#pzq').onclick=()=>{if(pr){modalClose();practiceQuit();return}modal(`<h2>下山しますか</h2><p>ここまでの登山は、記録とポイントに残りません。</p><p class="row end"><button class="b" data-esc data-af id="dn0">登山を続ける</button><button class="b dan" id="dn1">下山する</button></p>`,'sm');$('#dn0').onclick=modalClose;$('#dn1').onclick=()=>{modalClose();modalClose();if(VS){vsSend('x',0);vsQuit()}showSelect()}}}
/* ---- 問題のカード（ミスの問題・山小屋の問題で同じ形） ---- */
function quizCard(o){const q=o.q;ui.innerHTML=`<div class="ov top"><div class="card qcard${o.hut?' hut':''}"><div class="qh"><span class="tag">${o.tag}</span><b>${o.head}</b>${o.more||''}<span class="sp"></span><span class="qt" id="${o.tid}" aria-label="残り時間">${uic('clock',22)}<b>${R.timeLimit}</b>秒</span></div>
    <div class="bar"><i id="${o.bid}" style="width:100%"></i></div><p class="q">${esc(q.text)}</p><div class="ch">${q.choices.map((c,i)=>`<button ${o.at}="${i}">${ukey(i+1)}<span>${esc(c)}</span></button>`).join('')}</div><p class="small vsq" id="qh"></p></div></div>`;
  navRoot.t=performance.now();ui.querySelectorAll(`[${o.at}]`).forEach((b,i)=>b.onclick=()=>o.pick(i))}
function quizTime(bid,tid,left,max){const f=Math.max(0,left/max),b=$('#'+bid),t=$('#'+tid);if(b){b.style.width=f*100+'%';b.classList.toggle('hot',left<=5)}if(t){const n=Math.max(0,Math.ceil(left)),e=t.querySelector('b');if(e.textContent!==String(n))e.textContent=n;t.classList.toggle('hot',left<=5)}}
function quizMark(at,q,c){ui.querySelectorAll(`[${at}]`).forEach((b,i)=>{b.disabled=true;if(i===q.answer)b.classList.add('ok');else if(i===c)b.classList.add('ng')});const k=ui.querySelector('.qcard');if(k)k.insertAdjacentHTML('beforeend',c===q.answer?'<div class="stamp ok">正解</div>':`<div class="stamp ng">${c<0?'時間切れ':'まちがい'}</div>`)}
let Q=null;
function askQuiz(){const s=S,e=s.ev,E=TUNE.ev[e.type];s.state='quiz';const q=e.q;Q={q,left:R.timeLimit,done:false};
  quizCard({q,tag:esc(E.name),head:esc(E.head),more:(s.charm?`<span class="tag g">${uic('star',16)}お守りあり</span>`:'')+(s.rope?'<span class="tag g rope">命綱あり</span>':''),bid:'qb',tid:'ql',at:'data-c',pick})}
function quizTick(dt){if(!Q||Q.done)return;Q.left-=dt;quizTime('qb','ql',Q.left,Q.max||R.timeLimit);if(Q.left<=0)pick(-1)}
function pick(c){if(!Q||Q.done||S.state!=='quiz')return;if(Q.cut&&Q.cut.includes(c))return;Q.done=true;const s=S,q=Q.q,ok=c===q.answer;
  s.answered++;if(ok)s.correct++;else s.wrong.push(q.id);s.log.push({q,c,ok});if(VS)vsSend('a',s.qi-1,{ok});quizMark('data-c',q,c);
  if(ok){setTimeout(()=>{if(S!==s)return;ui.innerHTML='';Q=null;resolve(true)},650);return}
  const saved=!!s.charm||!!s.rope;setTimeout(()=>{if(S===s)showNote(q,c,saved)},800)}
// まちがえたとき：正しい答えと解説。読む時間（TUNE.noteMin 秒）がたつと、ボタンが押せる
function noteCard(o){let wait=TUNE.noteMin;const {q,c}=o;ui.innerHTML=`<div class="ov"><div class="card nt"><h2 class="ng">${c<0?'時間切れです':'まちがいです'}</h2><p class="q s">${esc(q.text)}</p><div class="ans"><span>正しい答え</span><b>${esc(q.choices[q.answer])}</b>${c>=0?`<small>あなたの答え：${esc(q.choices[c])}</small>`:''}</div><div class="note">${uic('book')}<span>${esc(q.note)}</span></div>${o.msg}<p class="row end"><button class="b main wait" id="${o.id}" disabled style="--w:${wait}s">読みました（${wait}）</button></p></div></div>`;
  const b=$('#'+o.id);const iv=setInterval(()=>{wait--;if(!b.isConnected){clearInterval(iv);return}if(wait>0)b.textContent=`読みました（${wait}）`;else{clearInterval(iv);b.textContent='読みました';b.disabled=false;b.focus({preventScroll:true})}},1000);b.onclick=o.go}
function showNote(q,c,saved){const s=S;s.state='note';const E=TUNE.ev[s.ev.type];noteCard({q,c,id:'nb',msg:saved?`<p class="res good">${uic('star')}<b>${s.rope?'仲間がくれた命綱に助けられました。':'お守りが身代わりになりました。'}</b>このまま登り続けられます。</p>`:`<p class="res bad">${uic('down')}<b>${esc(E.name)}で滑落します。</b></p>`,
  go:()=>{ui.innerHTML='';Q=null;if(saved){if(s.rope)s.rope=false;else{s.charmUsed++;if(s.charm.id)s.charmFrom.push(s.charm.id);s.charm=null}resolve(true)}else{s.qTimeout=c<0;fall('wrong')}}})}
/* ---- 滑落：この地点に標識を立てる ---- */
function askMark(){const s=S;let ic=0,ph=null;const kinds=['応援','無念','注意'];
  ui.innerHTML=`<div class="ov"><div class="card mk"><h2 class="ng">${s.fellBy==='time'?'日がくれて、これ以上登れなくなりました':'滑落しました'}</h2><p>この地点に標識を立てます。あとから同じ山を登る人の画面に出ます（名前は出ません）。</p>
    <h3>しるし</h3><div class="ic">${TUNE.icons.map((n,i)=>`<button class="b" data-ic="${i}" title="${n}" aria-label="${n}">${iconSvg(i)}</button>`).join('')}</div>
    <h3>ことば</h3><div class="phs">${kinds.map(k=>`<div><small>${k}</small>${INIT.phrases.filter(p=>p.kind===k).map(p=>`<button class="b" data-ph="${p.id}">${esc(p.text)}</button>`).join('')}</div>`).join('')}</div>
    <p class="row end"><button class="b main" id="mk" disabled>${uic('flag')}標識を立てる</button></p></div></div>`;
  const on=(a,b)=>ui.querySelectorAll(`[${a}]`).forEach(x=>x.classList.toggle('on',x===b));on('data-ic',ui.querySelector('[data-ic]'));
  ui.querySelectorAll('[data-ic]').forEach(b=>b.onclick=()=>{ic=+b.dataset.ic;on('data-ic',b)});ui.querySelectorAll('[data-ph]').forEach(b=>b.onclick=()=>{ph=b.dataset.ph;on('data-ph',b);$('#mk').disabled=false});
  $('#mk').onclick=()=>finish(false,{x:Math.round(s.fellX),icon:ic,phraseId:ph,hazard:s.fellBy==='time'?'':s.fellHaz})}
function summit(){const s=S;s.cheer=T;KEY.L=KEY.R=KEY.S=0;if(s.practice){toast('登頂しました！',3);practiceDone();return}s.state='done';hidePads();toast('<b class="big">登頂しました！</b>',3);(VS?vsSummit():new Promise(r=>setTimeout(r,2300))).then(()=>finish(true,null))}
/* ---- 結果 ---- */
async function finish(sum,mark){const s=S;s.state='done';if(VS)VS.stage='done';
  const r={unitId:s.mtn.unitId,mode:VS?'versus':'solo',players:VS?VS.n:1,place:sum?(VS?VS.place||1:1):0,summit:sum,fell:!sum,fellBy:sum?null:s.fellBy,
    answered:s.answered,correct:s.correct,helped:s.helped||0,rescuedBy:s.rescued||0,wrong:s.wrong,seconds:Math.round(s.t),roomId:VS?VS.room:null,level:C?C.lv:null,cargo:s.cargoN||0,delivered:s.delivered||0,finds:s.finds||0,findsMax:s.findsN||0,charmUsed:s.charmUsed,mark};
  if(!sum&&!mark)delete r.mark;ui.innerHTML=`<div class="ov"><div class="card sm load"><p>記録しています…</p></div></div>`;
  let res,err='';try{res=await call('gameResult',r)}catch(e){err=String(e&&e.message||e);res={points:0,newAch:[]}}
  window.__last={r,res,err};const wr=s.log.filter(l=>!l.ok),alt=altM(sum?-C.H:s.fellY),rt=Math.round((sum?1:s.fellX/10000)*100),mtn=s.mtn,tst=INIT.me.teacher||res.test;
  const cell=(i,t,v,x)=>`<div class="stt">${uic(i)}<small>${t}</small><b>${v}</b>${x?`<em>${x}</em>`:''}</div>`;
  ui.innerHTML=`<div class="scr rs ${sum?'win':'lose'}"><header class="rsh"><h1>${sum?'登頂しました':s.fellBy==='time'?'時間切れで下山しました':'滑落しました'}</h1><span class="sub">${esc(mtn.name)}　レベル${C.lv}・${esc(LV.name)}</span></header>
    <div class="rsl"><canvas data-fig="${sum?'cheer':'sad'}" data-h=".66" data-y=".93" width="520" height="520" class="fig"></canvas>
      <div class="pt">${err?`<p class="small">記録できませんでした：${esc(err)}</p>`:tst?'<p class="small">先生のためしなので、記録とポイントは残りません。</p>':`<small>入ったポイント</small><b>${res.points}</b>${ptDetail(res.detail)}${res.newAch&&res.newAch.length?`<p class="ach">${uic('star')}新しい実績：${res.newAch.map(esc).join('、')}</p>`:''}${res.dayLeft?`<p class="small">今日、ポイントが入る登山は あと ${res.dayLeft.points} 回です</p>`:''}`}</div></div>
    <div class="rsr"><div class="stg">${cell('check','正しく答えた問題',`${s.correct}<i>／${s.answered}問</i>`)}${cell('clock','かかった時間',mmss(s.t))}${cell('mt','着いた標高',altS(alt)+'<i> m</i>',sum?'山頂':`道のりの ${rt}％`)}${s.cargoN?cell('box','届けた物資',`${s.delivered||0}<i>／${s.cargoN}個</i>`):''}${s.findsN?cell('lost','拾った落とし物',`${s.finds||0}<i>／${s.findsN}個</i>`,s.finds?esc((C.lost||[]).filter(o=>o.got).map(o=>o.name).join('・')):''):''}${s.charmUsed?cell('star','お守りの身代わり',s.charmUsed+'<i>回</i>'):''}${s.helped?cell('users','仲間を助けた',s.helped+'<i>回</i>'):''}${s.rescued?cell('users','仲間に助けられた',s.rescued+'<i>回</i>'):''}</div>
      ${VS?`<h3>この部屋の結果</h3><div id="vsres">${vsResHtml()}</div>`:''}
      ${VS?'':'<canvas class="rmap" width="1400" height="400" role="img" aria-label="登った道のり"></canvas>'}
      <div class="wh"><h3>${s.log.length?'出た問題と正しい知識':'問題は出ませんでした'}</h3>${wr.length?`<button class="b s" id="rv">${uic('again')}まちがえた問題をもう一度解く</button>`:s.log.length?'<b class="small">すべて正しく答えました</b>':''}</div>
      <div class="wr">${s.log.length?s.log.slice().sort((a,b)=>a.ok-b.ok).map(l=>`<div class="${l.ok?'okq':'ngq'}"><p>${esc(l.q.text)}</p><b>${uic('check',18)}${esc(l.q.choices[l.q.answer])}</b><small>${esc(l.q.note)}</small></div>`).join(''):'<p class="small">一度もミスをせずに登りました。</p>'}</div></div>
    <footer class="bar2"><button class="b" id="again" data-esc>${uic('mt')}山を選ぶ画面にもどる</button><span class="sp"></span>${VS?'':`<button class="b main" id="re" data-af>${uic('again')}同じ山にもう一度登る</button>`}</footer></div>`;
  const rm=ui.querySelector('.rmap');if(rm)try{routeMap(rm,sum)}catch(e){console.warn(e)}
  const back=()=>{vsQuit();if(res.best&&res.best.summit){const m=INIT.mountains.find(m=>m.unitId===r.unitId);if(m){m.best=m.best||{};m.best.summit=true;m.best.at=m.best.at||new Date().toISOString().slice(0,10)}}stopLoop();S=null};
  $('#again').onclick=()=>{back();showSelect()};const re=$('#re');if(re)re.onclick=()=>{back();const m=INIT.mountains.find(m=>m.unitId===mtn.unitId)||mtn;homeStart();prepSolo(m,mtn.level)};const rv=$('#rv');if(rv)rv.onclick=()=>reviewOpen(wr.map(l=>l.q))}
// 登った道のりの図：山の形と道。歩いた所はだいだい色、問題が出た所に○（正しく答えた）と×（まちがえた）、滑落した所に印
function routeMap(cv2,sum){const x=cv2.getContext('2d'),W1=cv2.width,H1=cv2.height,s=S,P=[];let x0=1e9,x1=-1e9;for(const l of C.legs){if(l.p){const p=PL[l.p],a=p.pts.filter(q=>(q[0]-l.a)*Math.sign(l.b-l.a)>=0&&(l.b-q[0])*Math.sign(l.b-l.a)>=0);const L=[[l.a,surf(p,l.a)],...(l.b>l.a?a:a.slice().reverse()),[l.b,surf(p,l.b)]];L.forEach(q=>P.push([q[0],q[1],l.s+Math.abs(q[0]-l.a)]))}}
  for(const q of P){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0])}const k=Math.min((W1-120)/(x1-x0),(H1-96)/C.H),ky=(H1-96)/C.H,kx=(W1-150)/(x1-x0),fx=v=>75+(v-x0)*kx,fy=v=>H1-34+v*ky;
  const gr=x.createLinearGradient(0,0,0,H1);gr.addColorStop(0,'#8cc2df');gr.addColorStop(1,'#e3eef0');x.fillStyle=gr;x.fillRect(0,0,W1,H1);x.lineJoin='round';x.lineCap='round';const m=ENV.filter(e=>e[0]>=x0-900&&e[0]<=x1+900);const mg=x.createLinearGradient(0,fy(-C.H),0,H1);(C.snow?[[0,'#eef4f9'],[.4,'#d5e0ea'],[.55,'#b7ab98'],[.8,'#8fa96c'],[1,'#7ea35a']]:[[0,'#cdbfa9'],[.5,'#b3a48c'],[.8,'#8fa96c'],[1,'#7ea35a']]).forEach(q=>mg.addColorStop(q[0],q[1]));x.fillStyle=mg;x.strokeStyle=FI;x.lineWidth=4;x.beginPath();x.moveTo(-9,H1+9);m.forEach(e=>x.lineTo(fx(e[0]),fy(e[1])));x.lineTo(W1+9,H1+9);x.closePath();x.fill();x.stroke();
  const rx=sum?ROUTE_LEN:s.fellX/10000*ROUTE_LEN,line=(f,c,w)=>{x.strokeStyle=c;x.lineWidth=w;x.beginPath();let on=0;for(const q of P){if(!f(q)){continue}on?x.lineTo(fx(q[0]),fy(q[1])):x.moveTo(fx(q[0]),fy(q[1]));on=1}x.stroke()};line(()=>1,'rgba(24,29,34,.55)',7);line(()=>1,'#f6efdc',3.5);line(q=>q[2]<=rx,FI,11);line(q=>q[2]<=rx,'#e8792f',7);
  const T2=(t,X,Y,c,px)=>{x.font=UIF(px||22);x.textAlign='center';x.lineWidth=6;x.strokeStyle='#fff';x.strokeText(t,X,Y);x.fillStyle=c||FI;x.fillText(t,X,Y)};
  for(const h of C.huts||[]){const X=fx(h.x),Y=fy(surf(PL[h.p],h.x))-8;x.fillStyle='#b9824c';x.strokeStyle=FI;x.lineWidth=3;x.beginPath();x.rect(X-13,Y-16,26,18);x.fill();x.stroke();x.fillStyle='#d4492d';x.beginPath();x.moveTo(X-19,Y-15);x.lineTo(X,Y-32);x.lineTo(X+19,Y-15);x.closePath();x.fill();x.stroke()}
  const lg=s.log.filter(l=>!l.hut);(s.evs||[]).forEach((e,i)=>{const l=lg[i];if(!l)return;const X=fx(e.x),Y=fy(e.y)-24;x.fillStyle=l.ok?'#3f7d3a':'#b23a28';x.strokeStyle='#fff';x.lineWidth=4;x.beginPath();x.arc(X,Y,15,0,7);x.fill();x.stroke();x.beginPath();if(l.ok)x.arc(X,Y,7,0,7);else{x.moveTo(X-6,Y-6);x.lineTo(X+6,Y+6);x.moveTo(X+6,Y-6);x.lineTo(X-6,Y+6)}x.stroke()});
  const q=P[P.length-1],tx=fx(C.summit),ty=fy(-C.H);x.strokeStyle=FI;x.lineWidth=4;x.beginPath();x.moveTo(tx,ty);x.lineTo(tx,ty-34);x.stroke();x.fillStyle='#d4492d';x.lineWidth=3;x.beginPath();x.moveTo(tx,ty-34);x.lineTo(tx+26,ty-25);x.lineTo(tx,ty-16);x.closePath();x.fill();x.stroke();T2(altS(altM(-C.H))+' m',tx-62,ty-8);
  if(!sum){const e=P.find(p=>p[2]>=rx)||q;T2('ここまで',fx(e[0])+68,Math.min(H1-12,fy(e[1])+30),'#b23a28')}
  x.textAlign='right';x.font=UIF(20);x.fillStyle=FI;x.fillText('○ 正しく答えた　× まちがえた',W1-20,H1-14)}
// まちがえた問題の解き直し。時間の制限はなく、記録にも残らない。まちがえた問題は、正しく答えるまで後ろに回る
function reviewOpen(L){let q=L.slice(),n=0;const d=modal('','lg'),c=d.firstChild;const ask=()=>{if(!q.length){c.innerHTML=`<h2>解き直しが終わりました</h2><div class="two"><canvas data-fig="cheer" width="240" height="280" data-h=".7" class="fig"></canvas><p>まちがえた ${L.length} 問に、正しく答えました。</p></div><p class="row end"><button class="b main" data-esc id="rvok">結果にもどる</button></p>`;$('#rvok').onclick=modalClose;$('#rvok').focus();return}
    const x=q[0];c.innerHTML=`<div class="qh"><span class="tag">解き直し</span><b>のこり ${q.length} 問</b><span class="sp"></span><button class="b s" data-esc id="rvx">やめる</button></div><p class="q">${esc(x.text)}</p><div class="ch">${x.choices.map((t,i)=>`<button data-r2="${i}">${ukey(i+1)}<span>${esc(t)}</span></button>`).join('')}</div><div id="rvn"></div>`;$('#rvx').onclick=modalClose;
    c.querySelectorAll('[data-r2]').forEach((b,i)=>b.onclick=()=>{const ok=i===x.answer;c.querySelectorAll('[data-r2]').forEach((e,j)=>{e.disabled=true;if(j===x.answer)e.classList.add('ok');else if(j===i)e.classList.add('ng')});q.shift();if(!ok)q.push(x);$('#rvn').innerHTML=`<div class="note">${uic(ok?'check':'book')}<span><b>${ok?'正解です。':'正しい答えは「'+esc(x.choices[x.answer])+'」です。'}</b>${esc(x.note)}</span></div><p class="row end"><button class="b main" id="rvg">${q.length?'次へ':'終わる'}</button></p>`;$('#rvg').onclick=ask;$('#rvg').focus()})};
  d.addEventListener('keydown',e=>{const m=/^(Digit|Numpad)([1-4])$/.exec(e.code);if(m){const b=c.querySelector(`[data-r2="${+m[2]-1}"]:not(:disabled)`);if(b){b.click();e.preventDefault()}}});d.tabIndex=-1;ask();d.focus()}

/* ===== 入力・はじめと終わり ===== */
const KM={ArrowLeft:'L',ArrowRight:'R',ShiftLeft:'S',ShiftRight:'S',ArrowUp:'U',ArrowDown:'D'};
// 音：最初に押したときに鳴らせるようにする。M で、音のあり・なし
addEventListener('pointerdown',()=>sndInit(),true);
addEventListener('keydown',e=>{sndInit();if(e.code==='KeyM'&&!e.repeat&&!(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))){sndToggle();e.preventDefault()}},true);
function bagToggle(){if(S.mode==='walk'){S.bag=!S.bag;KEY.L=KEY.R=KEY.S=KEY.D=0}else toast('リュックは、道に立っているときに開けます。',1.8)}
// 最後に使ったのが指かキーボードかで、画面のボタンを出すかどうかを決める
addEventListener('pointerdown',e=>{if(e.pointerType==='touch')INM.touch=true},true);addEventListener('keydown',e=>{if(e.isTrusted&&/^(Arrow|Key|Space|Shift|Digit)/.test(e.code))INM.touch=false},true);
addEventListener('keydown',e=>{if(!canControl())return;
  if(KM[e.code]){KEY[KM[e.code]]=1;e.preventDefault()}
  if(e.code==='Space'){e.preventDefault();if(!e.repeat&&S.mode==='walk')jumpQ=1}
  if(e.code==='KeyE'&&!e.repeat){e.preventDefault();snowWipe()}
  if(e.code==='KeyI')bagToggle()
  const d=/^(Digit|Numpad)([1-8])$/.exec(e.code);if(d&&!e.repeat){quickUse(ITEMS[+d[2]-1].k);e.preventDefault()}
  const lm={KeyF:'LH',KeyJ:'RH'}[e.code];if(lm&&!e.repeat&&(S.mode==='climb'||S.mode==='rope'||S.mode==='trav'||(S.mode==='walk'&&lm==='LH'&&S.lostNear))){e.preventDefault();handPress(lm)}});
addEventListener('keyup',e=>{if(KM[e.code])KEY[KM[e.code]]=0});addEventListener('blur',()=>{KEY.L=KEY.R=KEY.S=KEY.U=KEY.D=0});
document.querySelectorAll('#pad [data-k],.pad [data-k]').forEach(b=>{const k=b.dataset.k;const on=e=>{e.preventDefault();KEY[k]=1;b.classList.add('on');try{b.setPointerCapture(e.pointerId)}catch(_){}},off=()=>{KEY[k]=0;b.classList.remove('on')};
  b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointercancel',off);b.addEventListener('lostpointercapture',off)});
document.querySelectorAll('[data-t],[data-a]').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();if(!canControl())return;const t=b.dataset.t||{JUMP:'J',BAG:'BAG',WIPE:'WIPE'}[b.dataset.a];
  if(t==='LH'||t==='RH'){handPress(t);return}if(t==='J'&&S.mode==='walk')jumpQ=1;if(t==='BAG')bagToggle();if(t==='WIPE')snowWipe()}));
function toWorld(e){const r=cv.getBoundingClientRect();return{sx:(e.clientX-r.left)*LW/r.width,sy:(e.clientY-r.top)*LH/r.height,x:(e.clientX-r.left)*LW/r.width/Z+cam.x,y:(e.clientY-r.top)*LH/r.height/Z+cam.y}}
cv.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||!S){hover=null;return}hover=toWorld(e)});cv.addEventListener('pointerleave',()=>hover=null);
cv.addEventListener('pointerdown',e=>{if(!canControl())return;const p=toWorld(e);
  {const B=SNOWS.btn;if(B&&p.sx>B.x&&p.sx<B.x+B.w&&p.sy>B.y&&p.sy<B.y+B.h){e.preventDefault();snowWipe();return}}
  {const q=QB.hit(p.sx,p.sy);if(q&&!S.bag){e.preventDefault();if(q==='bag')bagToggle();else quickUse(q);return}}
  if(S.bag)return;
  if(S.mode==='rope'){e.preventDefault();handPress(S.rp.last==='LH'?'RH':'LH');return}
  if(S.mode==='trav'){e.preventDefault();handPress(S.tv.last==='LH'?'RH':'LH');return}
  // 深い川の岸：画面の上半分で吊り橋、下半分でロープ。吊り橋の上：上半分で奥の列、下半分で手前の列
  if(S.mode==='walk'&&S.choose){e.preventDefault();startTrav(S.choose);return}
  if(S.mode==='walk'&&S.brg&&S.plat===S.brg.r.p){e.preventDefault();S.brg.lane=p.sy<LH/2?0:1;return}
  const rad=e.pointerType==='touch'?22:15;let w=S.cl?S.cl.w:null;
  if(!w&&S.mode==='walk'){const pl=PL[S.plat];if(pl.wall&&X1(pl)-CH.base.position.x<70&&!WL[pl.wall].rope)w=WL[pl.wall]}if(!w)return;
  let best=null,bd=rad;for(const h of w.holds){if(h.gone)continue;const d=Math.hypot(h.x-p.x,h.y-p.y);if(d<bd){bd=d;best=h}}if(!best)return;e.preventDefault();
  if(S.mode==='walk'){startWall(w);return}
  if(S.cl.mv){cmd('LH',best);return}const l=pickLimb(best);if(!l){toast(occupied(best)?'その手がかりは、もう使っています。':'そこには届きません。もう片方の手を先に上げます。',2);return}cmd(l,best)});


/* ===== くり返し ===== */
let raf=0,last=0;
function startLoop(){stopLoop();last=performance.now();const f=now=>{const dt=Math.min(.05,(now-last)/1000)*(window.__speed||1);last=now;
  raf=requestAnimationFrame(f);
  try{if(S){let rest=dt;while(rest>1e-6&&S){if(S.d===0&&S.state==='run')S.axe=0;const d=Math.min(rest,1/60);rest-=d;const st=S.state;if(st==='done'){T+=d;fxTick(d)}else if(!S.paused||VS){if(st==='run'||st==='quiz'||st==='event'||st==='hut')step(d)}if(S.state==='quiz')quizTick(d);if(S.state==='fall')fallTick(d)}draw();padTick();figTick(now);renderToast()}stageMeasure(now)}catch(err){showErr(err)}
  };raf=requestAnimationFrame(f)}
function showErr(err){if(window.__errShown)return;window.__errShown=1;console.error(err);const d=document.createElement('div');d.className='toast';d.style.cssText+='top:auto;bottom:4%;background:#fde8e6;border-color:#b3261e;pointer-events:auto';
  d.innerHTML='<b>ゲームの中でエラーが起きました。</b><br><span class="small">'+esc(String(err&&err.stack||err).slice(0,300))+'</span>';$('#lay').appendChild(d)}
function stopLoop(){cancelAnimationFrame(raf);const t=$('#toast');if(t)t.remove()}
window.TR=window.YAMA={get S(){return S},get C(){return C},get CH(){return CH},KEY,step,MOCKOPT,TUNE,TT,LEVELS,get LV(){return LV},get wind(){return WIND.v},cmd,keyTarget,pickLimb,canMove,bestMove,ropePull,useItem,setChar,jump(){jumpQ=1},X0,X1,surf,PL,WL,chooseBridge,startTrav,travPress,waterAt,get DRT(){return DRT},RIV};
boot();
})();
