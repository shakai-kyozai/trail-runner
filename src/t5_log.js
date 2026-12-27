/* ===== 登山の記録帳（この端末だけに残る。個人の情報は入れない） =====
   LOGB＝{v,n 挑んだ回数, m:{山:{t 挑んだ回数, top 登頂の回数, rt:{道:{n 登頂の回数, s いちばん短い時間（秒）, lv}}, mo 登頂した月のしるし（1〜12月を2進数で）, st:{課題:1}}}} */
const LOGK='tr_log';
let LOGB=(()=>{try{const v=JSON.parse(localStorage.getItem(LOGK)||'null');if(v&&v.v===1&&v.m)return v}catch(e){}return{v:1,n:0,m:{}}})();
const logOf=k=>LOGB.m[k]||null;
function logSave(){lsSet(LOGK,JSON.stringify(LOGB))}
