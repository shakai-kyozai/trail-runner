# 使い方：python3 tools/sounds.py 音源のフォルダ assets/snd
# 音源（Firefly で作った wav。ファイル名は「Firefly_audio_名前_variationN.wav」）を、ゲームで使う形（つなぎ目なくくり返せる環境音・切り出した短い音）にして mp3 で書き出す
import sys,os,glob,subprocess,numpy as np
SRC,DST=sys.argv[1],sys.argv[2];os.makedirs(DST,exist_ok=True);SR=44100
def load(idp,ch=2):
    f=[g for g in glob.glob(os.path.join(SRC,'*.wav')) if g.endswith(idp+'.wav')][0]
    raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac',str(ch),'-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(raw,np.float32).reshape(-1,ch).copy()
def save(x,name,kbps):
    ch=x.shape[1];p=subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac',str(ch),'-i','-','-c:a','libmp3lame','-b:a',f'{kbps}k',os.path.join(DST,name+'.mp3')],input=x.astype(np.float32).tobytes());assert p.returncode==0
    print(name,round(len(x)/SR,2),'s',os.path.getsize(os.path.join(DST,name+'.mp3'))//1024,'KB')
def norm(x,db):  # 平均の大きさをそろえる
    r=np.sqrt(np.mean(x**2))+1e-9;x=x*(10**(db/20)/r);pk=np.max(np.abs(x));return x/pk*.95 if pk>.95 else x
def loopable(x,f):  # 終わりの f 秒を、はじめにまぜる（つなぎ目なくくり返せる）
    n=int(f*SR);y=x[:len(x)-n].copy();w=np.linspace(0,1,n)[:,None];y[:n]=x[:n]*w+x[len(x)-n:]*(1-w);return y
def fades(x,a=.01,b=.3):
    x=x.copy();na,nb=int(a*SR),int(b*SR);x[:na]*=np.linspace(0,1,na)[:,None];x[-nb:]*=np.linspace(1,0,nb)[:,None];return x
def trim(x,th=-42):  # はじめと終わりの無音を切る
    e=np.sqrt(np.convolve(np.mean(x**2,1),np.ones(441)/441,'same'));th=10**(th/20)*np.max(e);i=np.argmax(e>th);j=len(e)-np.argmax(e[::-1]>th)
    return x[max(0,i-441):min(len(x),j+4410)]
def hits(x,n,dur,pre=.03,gap=.25):  # 強い音の出だしを n 個切り出す
    m=np.mean(np.abs(x),1);h=int(.01*SR);e=np.array([m[i:i+h].mean() for i in range(0,len(m)-h,h)]);d=np.diff(e,prepend=0)
    idx=np.argsort(-d);out=[];
    for k in idx:
        t=k*h/SR
        if all(abs(t-u)>gap for u in out) and t+dur<len(x)/SR:out.append(t)
        if len(out)>=n:break
    return [fades(x[int((t-pre)*SR) if t>pre else 0:int((t+dur)*SR)],.005,min(.2,dur*.4)) for t in sorted(out)]
# 環境音（くり返す）
for i,idp in enumerate(['山間で吹く強風_variation1','山間で吹く強風_variation2','山間で吹く強風_variation3','山間で吹く強風_variation4']):save(norm(loopable(load(idp),1.2),-20),f'wind_{i+1}',80)
save(norm(loopable(load('雨の音_variation3'),1.2),-20),'rain_1',80)
save(norm(loopable(load('吹雪_variation3'),1.2),-20),'blizzard_1',80)
for i,idp in enumerate(['酸素マスクをつけた呼吸音_variation1','酸素マスクをつけた呼吸音_variation4']):save(norm(loopable(load(idp,1),.8),-22),f'breath_{i+1}',48)
save(norm(loopable(load('山道を登る足音_variation2',1),.25),-22),'step_1',48)
save(norm(loopable(load('アイゼンをつけた足音_variation4',1),.3),-22),'cramp_1',48)
# 短い音
for i,c in enumerate(hits(load('ロッククライミング_variation1',1),4,.55)):save(norm(c,-18),f'climb_{i+1}',48)
for i,c in enumerate(hits(load('ロープが引っ張られる音_variation1',1),3,1.1,gap=.9)):save(norm(c,-20),f'rope_{i+1}',48)
save(norm(hits(load('ピッケルを突き刺す音_variation2',1),1,1.3)[0],-16),'axe_1',48)
save(norm(fades(trim(load('落石_variation3')),.01,.8),-16),'rockfall_1',64)
save(norm(fades(trim(load('雪崩_variation2')),.01,.8),-16),'avalanche_1',64)
save(norm(fades(trim(load('人が山肌を滑落する音_variation2',1)),.01,.6),-17),'slide_1',48)
save(norm(fades(trim(load('叫びながら岩面を滑落する音_variation3',1)),.01,.5),-17),'scream_1',48)
