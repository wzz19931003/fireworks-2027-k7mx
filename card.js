'use strict'
const $=s=>document.getElementById(s), scene=$('scene'),canvas=$('fx'), g=canvas.getContext('2d'),song=$('score'),ink=$('pad').getContext('2d')
const PI=Math.PI,rand=Math.random,range=(a,b)=>a+(b-a)*rand(),sat=x=>Math.max(0,Math.min(1,x)),smooth=x=>(x=sat(x),x*x*(3-2*x))
const make=(w,h)=>{let a=document.createElement('canvas');a.width=w;a.height=h;return a}
const img=src=>{let a=new Image;a.src=src;return a}, six=img('y6.png'),seven=img('y7.png'),qr=img('scan.png'),pic=$('family')
const w=480,center=240,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
let H=854,dpr=2,mode='intro',now=0,epoch=0,run=0,next=0,muted=false,custom=null,cardPhoto=null,extra=null,held=null,shoots=[],heat=[],flock=[],years=[],stars=[],swirls=[],currentWish=-1
const colors=['#ffb15d','#ffe3a1','#ff6658','#76ebd8','#a6bcff','#fe88b9','#fff4cc']
const gold=[0,1,6],red=[2,0,1],ice=[3,4,6],pink=[5,2,6]
let halos=colors.map(col=>{let a=make(64,64),c=a.getContext('2d'),r=c.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#ffffff');r.addColorStop(.085,col);r.addColorStop(.22,col+'8c');r.addColorStop(.55,col+'24');r.addColorStop(1,col+'00');c.fillStyle=r;c.fillRect(0,0,64,64);return a})
let art=make(1,1)
function resize(){
 const r=scene.getBoundingClientRect()
 H=Math.round(480*r.height/r.width);dpr=Math.min(2.6,r.width/480*(devicePixelRatio||1.5))
 canvas.width=Math.round(480*dpr);canvas.height=Math.round(H*dpr);g.setTransform(dpr,0,0,dpr,0,0)
 if(pic.naturalWidth){
 let p=pic.naturalHeight,s=pic.naturalWidth,top=Math.round(.58*H-157),bt=top+307
 art=make(canvas.width,canvas.height);let v=art.getContext('2d')
 v.setTransform(dpr,0,0,dpr,0,0)
 v.drawImage(pic,0,0,s,p*.396,0,0,w,top+1)
 v.drawImage(pic,0,p*.396,s,p*.36,0,top,w,307)
 v.drawImage(pic,0,p*.756,s,p*.244,0,bt-1,w,H-bt+1)
 let grad=v.createLinearGradient(0,H*.69,0,H);grad.addColorStop(0,'#01123400');grad.addColorStop(.38,'#02143399');grad.addColorStop(1,'#00102cdd');v.fillStyle=grad;v.fillRect(0,.69*H,w,.31*H)
 }
}
function txt(str,y,size,f='ink',color='#ffefc6',space=0,alpha=1,x=240){
 g.save();g.globalAlpha=sat(alpha);g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';g.font=size+'px '+f+', KaiTi, STKaiti, serif';g.shadowColor='#031238';g.shadowBlur=6*dpr
 let parts=Array.from(str),step=Math.min(size+space,444/parts.length)
 parts.forEach((t,i)=>g.fillText(t,x+(i-(parts.length-1)/2)*step,y));g.restore()
}
function line(x,y,b,e,col,m,a){g.globalAlpha=sat(a);g.strokeStyle=col;g.lineWidth=m;g.beginPath();g.moveTo(x,y);g.lineTo(b,e);g.stroke()}
function pin(x,y,r,c=1,a=1){if(a<=0||r<=0)return;g.globalAlpha=sat(a);g.drawImage(halos[c],x-r,y-r,r*2,r*2)}
function shine(x,y,r,c=1,a=1){
 pin(x,y,r*.93,c,a);let col=colors[c];line(x-r,y,x+r,y,col,.78,a*.75);line(x,y-r,x,y+r,col,.88,a)
}
function ornament(y,dist,a=1){for(let sign of [-1,1]){let x=240+sign*dist;line(x,y,x+sign*40,y,'#ffd991',.68,.8*a);shine(x+sign*43,y,4.5,1,a)}}
function sample(canvas,count,thresh=95){
 let ctx=canvas.getContext('2d',{willReadFrequently:true}),d=ctx.getImageData(0,0,canvas.width,canvas.height).data,v=[]
 for(let i=0;i<d.length;i+=4){if(d[i+3]>thresh)v.push([i/4%canvas.width,Math.floor(i/4/canvas.width)])}
 if(!v.length)return []
 let ret=[],step=v.length/count;for(let i=0;i<count;i++)ret.push(v[Math.floor((i+rand())*step)]);return ret
}
function track(){
 if(!six.naturalWidth||!seven.naturalWidth)return
 const points=a=>{let m=make(440,186);m.getContext('2d').drawImage(a,0,0,440,186);return sample(m,reduce?320:1550,154)}
 let p=points(six).sort((a,b)=>a[0]-b[0]),q=points(seven).sort((a,b)=>a[0]-b[0])
 years=p.map(([x,y],i)=>({x:240+(x-220)*.8,y:(y-93)*.48,a:q[i][0]-220,b:q[i][1]-93,s:range(-1,1),t:rand(),d:x/650+rand()*.45,k:Math.floor(rand()*3)}))
}
const wishes=['身体健康','一起暴富','诸事顺遂']
const sentences=['平安喜乐','笑口常开','身体健康','诸事顺遂','一起暴富','岁岁安康']
const friends=[[.127,.478],[.274,.51],[.411,.49],[.54,.515],[.699,.497],[.855,.48]]
const timeline=[[.65,72,.235,94,gold],[1.1,390,.195,106,red],[2.03,239,.23,142,gold],[3.4,92,.21,118,ice],[3.64,389,.175,97,ice],[4.58,268,.1,78,gold],[5.54,150,.21,114,gold],[5.75,381,.23,135,red],[6.45,256,.145,130,gold],[6.88,64,.09,122,gold],[7.64,110,.195,115,pink],[7.84,404,.17,139,red],[8.45,220,.205,153,gold],[9.4,60,.185,125,gold],[9.85,420,.145,125,pink],[10.1,321,.29,62,gold]]
const seq=[[3.28,5.4],[5.46,7.54],[7.6,9.75]]
let audioCtx=null,noise=null
function unlock(){
 if(muted)return
 try{
  if(!audioCtx){audioCtx=new(window.AudioContext||window.webkitAudioContext)();noise=audioCtx.createBuffer(1,audioCtx.sampleRate*1.25,audioCtx.sampleRate);let ar=noise.getChannelData(0);for(let i=0;i<ar.length;i++)ar[i]=rand()*2-1}
  if(audioCtx.state==='suspended')audioCtx.resume()
 }catch(e){}
}
function boom(power=.65){
 if(!audioCtx||muted||!noise)return
 let a=audioCtx,t=a.currentTime;
 for(let [freq,level,duration]of [[140,.81,1.18],[1450,.055,.62],[5100,.024,.18]]){
 let node=a.createBufferSource(),f=a.createBiquadFilter(),amp=a.createGain();node.buffer=noise;f.type='lowpass';f.frequency.setValueAtTime(freq*2,t);f.frequency.exponentialRampToValueAtTime(freq*.42,t+duration);amp.gain.setValueAtTime(.001,t);amp.gain.exponentialRampToValueAtTime(level*power,t+.013);amp.gain.exponentialRampToValueAtTime(.0001,t+duration);node.connect(f).connect(amp).connect(a.destination);node.start(t);node.stop(t+duration+.01)
 }
}
function launch(x,y,r,pal=gold,delay=.48,sfx=true,style=0){
 if(shoots.length>14)shoots.shift()
 let s={x,y,r,pal,when:now+delay,life:range(1.87,2.42),dur:Math.max(.28,delay),tail:[],sx:x+range(-36,36),heard:!sfx,style}
 let n=Math.floor((reduce?26:76)*Math.min(1.52,r/78))
 for(let j=0;j<n;j++){
 let phi=j*2.39996+range(-.03,.03),z=range(-1,1),len=Math.sqrt(1-z*z)*r*range(.73,1.14)/(1+z*.14),vx=len*Math.cos(phi),vy=len*Math.sin(phi)
 if(style===1){vx=16*Math.sin(phi)**3*r/17;vy=-(13*Math.cos(phi)-5*Math.cos(2*phi)-2*Math.cos(3*phi)-Math.cos(4*phi))*r/17}
 if(style===2){len=r*(.7+.3*Math.cos(5*phi))*range(.97,1.03);vx=len*Math.sin(phi);vy=-len*Math.cos(phi)}
 s.tail.push([vx,vy,range(1.1,2.2),range(15,37),range(.58,1.15),pal[j%pal.length],range(.5,1.42),rand()*12])
 }
 shoots.push(s)
}
function fireworks(){
 g.save();g.globalCompositeOperation='lighter';g.lineCap='round';g.beginPath();g.rect(0,0,w,Math.min(H*.415,H*.58-161));g.clip()
 shoots=shoots.filter(s=>now-s.when<s.life*1.22)
 for(let s of shoots){
 let dt=now-s.when
 if(dt<0){
 let t=sat(1+dt/s.dur),px=s.sx+(s.x-s.sx)*t,y=s.y+(.416*H-s.y)*(1-t)*(1-.45*t)
 if(!t)continue
 for(let i=0;i<16;i++){let q=t-i*.011;if(q<0)break;pin(s.sx+(s.x-s.sx)*q+Math.sin(i*34)*i*.068,s.y+(.416*H-s.y)*(1-q)*(1-.45*q),3-i*.11,0,(1-i/16)*.78)}
 pin(px,y,13,1,.8);pin(px,y,4,6,1);continue
 }
 if(!s.heard){s.heard=true;if(dt<.3)boom(.5)}
 let flash=Math.exp(-dt*6);pin(s.x,s.y,s.r*.95,s.pal[0],flash*.65);pin(s.x,s.y,s.r*.26,s.pal[1],flash)
 for(let [dx,dy,drag,grav,l,col,b,seed]of s.tail){
 let alive=sat(1-dt/(s.life*l));if(!alive)continue
 let alpha=(1-(1-alive)**2)*(.72+.26*Math.sin(dt*17+seed)),q=1-Math.exp(-drag*dt),drop=dt-q/drag
 let x=s.x+q*dx-5*drop,y=s.y+q*dy+grav*drop
 let lag=Math.max(0,dt-.185),q1=1-Math.exp(-drag*lag),dy1=lag-q1/drag
 line(x,y,s.x+q1*dx-5*dy1,s.y+q1*dy+grav*dy1,colors[col],b*.8,alpha*.75)
 if(dt>.17){let back=Math.max(0,dt-.31-.06*Math.sin(seed+dt*30)),q2=1-Math.exp(-drag*back);pin(s.x+q2*dx-6*(back-q2/drag),s.y+q2*dy+grav*(back-q2/drag),1.9*b,col,alpha*.79)}
 pin(x,y,b*3.3,col,alpha);if(b>1.1)pin(x,y,1.9,6,alpha)
 }
 }
 g.restore()
}
function ambient(){
 g.save();g.globalCompositeOperation='lighter'
 for(let [x,y,phase,sz] of stars){
 let v=.5+.5*Math.sin(now*1.8+phase)
 if(sz>2.26)shine(x,y*H,sz*1.68,1,v*.7)
 else pin(x,y*H,sz,6,.21+v*.64)
 }
 for(let [x,y,phase,wid] of swirls){
 let v=.5+.5*Math.sin(now*(1.8+y*2)+phase),xx=x+6*Math.cos(now*1.3+phase),yy=H*(.765+y*.21)+2*Math.sin(now+phase)
 line(xx,yy,xx+wid*v,yy,phase>3?'#ffb662':'#f9d492',.42+v*.53,v*v*.46)
 }
 for(let s of shoots){let t=now-s.when;if(t<0||t>1.9)continue;let a=sat(1-t/1.9)
 for(let i=0;i<34;i++){
 let y=i*3,x=s.x+Math.cos(i*64+t*3)*(.8*i+2)
 line(x,.765*H+y,x+12,.765*H+y,colors[s.pal[0]],1.25,a*.45*(1-i/38))
 }}
 g.restore()
}
function oldYear(a){
 if(!six.naturalWidth)return
 g.save();g.globalCompositeOperation='lighter'
 for(let j=0;j<186;j+=3){
 let ratio=.48;g.globalAlpha=a*(.82+.16*Math.sin(j*5+now*3));let shift=Math.sin(j*.21+now*3)*1.35+1.18*Math.sin(j*1.66-now*2)
 g.drawImage(six,0,j*3,1320,9,64+shift,H*.818+(j-93)*ratio,352,ratio*3+.27)
 }g.restore()
}
function lift(t){
 g.save();g.globalCompositeOperation='lighter'
 for(let p of years){
 let v=sat((t-p.d*.80)/1.65),q=smooth(v),middle=4*q*(1-q),xx=240+p.a*.93,yy=H*.151+p.b*.85
 let x=p.x+(xx-p.x)*q+middle*(p.s*104+40*Math.cos(q*6+p.t*3)),y=p.y+H*.818+(yy-p.y-H*.818)*q+middle*p.s*112
 if(v>0&&v<1)pin(x,y,1.5+p.t*2.6,gold[p.k],(.55+p.t*.4)*(.7+.3*Math.cos(t*18+p.s*17))*(1-.77*middle))
 }
 g.restore()
}
function title(y,opacity=1,zoom=1){
 if(!seven.naturalWidth||opacity<=0)return
 g.save();g.globalAlpha=sat(opacity);g.translate(240,y);g.rotate(-.049);g.scale(zoom,zoom);g.drawImage(seven,-206,-80,412,160);g.restore()
}
function hello(a=1){
 if(a<=0)return
 ornament(H*.137,65,a);txt('祝大家',H*.137,24,'song','#ffdead',8,a)
 txt('新年快乐',H*.239,85,'ink','#fff0c9',6,a)
}
function closing(a=1){
 title(.164*H,a);txt('祝大家新年快乐',H*.303,43,'ink','#fff0cd',3,a)
}
function start(){
 if(mode!=='intro')return
 now=performance.now()/1000;epoch=now;mode='show';scene.className='';$('start').hidden=true;shoots=[];next=0
 unlock();song.currentTime=0;song.muted=muted;song.play().catch(()=>{});$('sound').classList.toggle('on',!muted)
}
function sequence(t){
 while(next<timeline.length&&t>=timeline[next][0]-.46){
 let [when,x,y,r,p]=timeline[next++];if(when>t-.15)launch(x,y*H,r,p,when-t,false)
 }
 let f=1-smooth(t/.87);hello(f);oldYear(f)
 if(t<2.6)lift(t)
 title(.151*H,smooth((t-1.47)/1.04))
 if(t<3.4)txt('祝大家新年快乐',H*.304,42,'ink','#ffedbf',3,smooth((t-1.83)/.43)*smooth((3.4-t)/.44))
 if(t>2.24&&t<10.2)txt('愿我和家人',H*.84,28,'song','#ffdeae',5,smooth((t-2.24)/.74)*smooth((10.2-t)/.47))
 for(let i=0;i<3;i++){
 let [s,e]=seq[i];if(t<s||t>e)continue
 let a=smooth((t-s)/.27)*smooth((e-t)/.32)
 if(currentWish!==i){$('voice').textContent='愿我和家人'+wishes[i];currentWish=i}
 txt(wishes[i],.299*H+9*(1-a),68,'ink',['#e5fff9','#ffe09a','#ffe1df'][i],6,a)
 for(let j=0;j<3;j++){pin(221+j*19,.896*H,j===i?8:4,j===i?1:4,a*(j===i?1:.66))}
 }
 if(t>9.78)txt('祝大家新年快乐',H*.303,43,'ink','#fff0cd',3,smooth((t-9.78)/.64))
 if(t>10.4){mode='end';$('ending').hidden=$('save').hidden=false;$('voice').textContent='愿我和家人身体健康、一起暴富、诸事顺遂。点照片里的人收祝福，或者画一朵烟花。';lastTouch=now;nextIdle=now+1.0}
}
let lastTouch=0,nextIdle=0,lastFrame=0,hiddenAt=0,edit='art',active=false,painted=false,choice=-1,showing=null,before=0,modeStart=performance.now()/1000
function getPos(ev,el=canvas){let r=el.getBoundingClientRect();return [(ev.clientX-r.left)/r.width*(el===canvas?w:el.width),(ev.clientY-r.top)/r.height*(el===canvas?H:el.height)]}
function wordArt(s,user){
 let a=make(880,316),v=a.getContext('2d'),units=Array.from(s),lines=units.length>7?[units.slice(0,Math.ceil(units.length/2)),units.slice(Math.ceil(units.length/2))]:[units]
 v.textAlign='center';v.textBaseline='middle';v.fillStyle='#fff0bd';let size=Math.min(lines.length>1?127:174,825/lines[0].length)
 v.font=(user?'600 ':'')+size+'px '+(user?'"KaiTi","STKaiti","Songti SC","Microsoft YaHei",serif':'ink,"KaiTi",serif')
 lines.forEach((l,i)=>v.fillText(l.join(''),440,158+(i-(lines.length-1)*.5)*144,843));return a
}
function send(a,person=-1){
 let points=sample(a,reduce?550:1840,80)
 if(!points.length)return false
 let size=Math.min(403/a.width,.222*H/a.height)
 now=performance.now()/1000;lastTouch=now;nextIdle=now+4;choice=person
 const pod={map:a,when:now+.62,points:points.map(([x,y],i)=>[(x-a.width/2)*size,(y-a.height/2)*size,range(-1.3,1.3),rand(),range(.5,1.5)]),size}
 custom=pod;showing=pod;unlock()
 let col=person===4?gold:[gold,ice,pink,red][Math.floor(rand()*4)]
 launch(240,H*.194,176,col,.62,true,person===4?2:0)
 launch(37,H*.223,74,gold,1.02,false);launch(433,H*.14,79,col,1.24,false,1)
 return true
}
function special(t,a){
 let q=1-smooth((t-5.8)/.84)
 if(t<0){
 let p=smooth((t+.62)/.62),x=choice<0?240:friends[choice][0]*480,y=choice<0?H*.815:H*.48
 for(let i=0;i<27;i++){let l=Math.max(0,p-i*.009),xx=x+(240-x)*l+60*Math.sin(l*PI),yy=y+(.208*H-y)*l;pin(xx,yy,9-i*.25,1,(1-i/30)*.9)}
 return
 }
 if(t>6.64){custom=null;choice=-1;return}
 let pop=smooth(t/.82),fall=smooth((t-4.48)/1.77)
 g.save();g.globalCompositeOperation='lighter'
 for(let [x,y,r,b,z]of a.points){
 let p=1-(1-sat((t-.18*b)/.83))**3,shine=(.75+.25*Math.sin(now*6+b*31))
 let dx=x*p+Math.sin(p*PI)*r*62+fall*46*r,dy=y*p-.56*H*(1-p)*p*b+fall*(y*.18+60*b+55)+.57*Math.cos(t*2+z*31)
 pin(240+dx,.199*H+dy,z*(2.9+.5*b),gold[Math.floor(b*3)],(.88-.42*pop)*shine*q)
 }
 g.restore()
 g.save();g.globalAlpha=.95*smooth((t-.52)/.39)*(1-smooth((t-4.35)/.86));g.shadowColor='#ff901e';g.shadowBlur=8
 g.drawImage(a.map,240-a.map.width*a.size/2,.199*H-a.map.height*a.size/2,a.map.width*a.size,a.map.height*a.size);g.restore()
 txt('2027 · 新年快乐',.352*H,21,'song','#ffdda5',1.8,smooth((t-.66)/.25)*q)
}
function draw(ms){
 requestAnimationFrame(draw)
 if(document.hidden||!$('share').hidden||ms-lastFrame<1000/(reduce?26:60)-1)return
 lastFrame=ms;now=ms/1000;let t=now-epoch
 g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,w,H);if(art.width>1)g.drawImage(art,0,0,w,H)
 ambient()
 if(mode!=='show'&&now>nextIdle&&!reduce){
 nextIdle=now+range(1.47,2.3);let left=rand()<.5
 launch(left?range(6,93):range(390,471),range(.07,.313)*H,range(45,96),[gold,gold,red,pink,ice][Math.floor(rand()*5)],.5,false)
 }
 fireworks()
 if(mode==='intro'){
 hello();oldYear(.98)
 ornament(H*.331,113);txt('送给你一场烟花',.331*H,21,'song','#ffe6b2',3)
 }else if(mode==='show')sequence(t)
 else{
 if(!custom)closing()
 else{let age=now-custom.when;closing(1-smooth((age+.62)/.34)+smooth((age-5.78)/.86));special(age,custom)}
 if(!custom&&now-lastTouch<6.4)txt('点一点合照里的我们',.365*H,18,'song','#fff2d0',2,smooth((now-lastTouch)/.3)*smooth((6.4-now+lastTouch)/.43))
 }
 for(let v of heat){let t=now-v[2];if(t>=.47)continue;pin(v[0]+v[3]*t,v[1]-t*55,6*(1-t/.47),1,.65-t)}
 heat=heat.filter(s=>now-s[2]<.47)
}
canvas.onpointerdown=e=>{
 let [x,y]=getPos(e);held=[x,y,e.pointerId];canvas.setPointerCapture(e.pointerId);unlock()
 if(mode==='intro')return
 if(mode==='end'&&y/H>.408&&y/H<.744){
 let idx=friends.reduce((best,v,i)=>Math.abs(v[0]*480-x)<Math.abs(friends[best][0]*480-x)?i:best,0)
 $('voice').textContent=sentences[idx];send(wordArt(sentences[idx],false),idx);return
 }
 launch(x,Math.min(y,.333*H),range(66,126),[gold,red,pink,ice][Math.floor(rand()*4)],.39,true,Math.floor(rand()*3))
}
canvas.onpointermove=e=>{if(!held||held[2]!==e.pointerId)return;let [x,y]=getPos(e);heat.push([x,y,now,range(-31,31)]);if(held[1]-y>21&&mode==='intro')start()}
canvas.onpointerup=e=>{if(mode==='intro')start();else if(mode==='show'&&now-epoch<1&&song.paused&&!muted)song.play().catch(()=>{});held=null}
canvas.onpointercancel=()=>held=null
$('start').onclick=start
$('again').onclick=()=>{custom=null;showing=null;currentWish=-1;mode='intro';$('save').hidden=$('ending').hidden=true;start()}
$('sound').onclick=()=>{muted=!muted;song.muted=muted;$('sound').classList.toggle('mute',muted);$('sound').classList.toggle('on',!muted&&!song.paused);$('sound').setAttribute('aria-label',muted?'开启声音':'关闭声音');if(!muted){unlock();if(mode==='show'&&song.paused){song.currentTime=Math.min(10.9,now-epoch);song.play().catch(()=>{})}else if(mode!=='show'){launch(360,.26*H,86,red)}}}
song.onended=()=>$('sound').classList.remove('on')
function erase(){
 ink.clearRect(0,0,720,434);painted=false;active=false;$('drawGuide').hidden=false;$('words').value='';$('notice').textContent=''
}
function modal(x){
 edit=x;erase();$('pop').hidden=false;$('art').hidden=x!=='art';$('type').hidden=x==='art';$('question').textContent=x==='art'?'画一朵烟花':'写个愿望'
 if(x==='type')$('words').focus()
}
$('openDraw').onclick=()=>modal('art');$('openWord').onclick=()=>modal('type')
$('erase').onclick=erase;$('exit').onclick=()=>{$('pop').hidden=true;$('words').blur()}
$('pop').onclick=e=>{if(e.target===$('pop'))$('exit').click()}
$('pad').onpointerdown=e=>{
 $('drawGuide').hidden=true;active=true;painted=true;$('notice').textContent=''
 let [x,y]=getPos(e,$('pad'));$('pad').setPointerCapture(e.pointerId)
 ink.strokeStyle='#ffecb6';ink.lineCap='round';ink.lineJoin='round';ink.lineWidth=10;ink.shadowColor='#ff8b1f';ink.shadowBlur=9
 ink.beginPath();ink.moveTo(x,y);ink.lineTo(x+.5,y);ink.stroke()
}
$('pad').onpointermove=e=>{if(!active)return;let [x,y]=getPos(e,$('pad'));ink.lineTo(x,y);ink.stroke();ink.beginPath();ink.moveTo(x,y)}
$('pad').onpointerup=$('pad').onpointercancel=()=>active=false
$('words').onkeydown=e=>{if(!e.isComposing&&e.key==='Enter')$('launch').click()}
$('launch').onclick=()=>{
 let value=$('words').value.trim()
 if(edit==='type'&&!value||edit==='art'&&!painted){$('notice').textContent=edit==='art'?'先画个图案吧':'先写下你的愿望吧';return}
 let a=make(720,434);a.getContext('2d').drawImage($('pad'),0,0)
 if(send(edit==='type'?wordArt(value,true):a)){$('exit').click();$('voice').textContent=edit==='type'?value:'你的烟花已升空'}else $('notice').textContent='换个图案试试吧'
}
$('save').onclick=()=>{
 let link='cover.jpg',name='2027·新年快乐.jpg'
 if(showing&&pic.naturalWidth&&qr.naturalWidth){
 let b=make(1440,2560),v=b.getContext('2d')
 v.scale(3,3);v.drawImage(pic,0,0,480,854)
 let grd=v.createLinearGradient(0,568,0,853);grd.addColorStop(0,'#04132e00');grd.addColorStop(.45,'#03132edb');grd.addColorStop(1,'#04112f');v.fillStyle=grd;v.fillRect(0,568,480,286)
 v.globalCompositeOperation='lighter'
 for(let [cx,cy,m]of [[45,63,113],[410,277,69],[451,57,83],[82,285,46]]){
 for(let i=0;i<81;i++){let a=i*2.39996,z=range(.44,1.1)*m
 for(let k=.12;k<1;k+=.016){
 let x=cx+Math.cos(a)*k*z,y=cy+Math.sin(a)*k*z+.24*m*k*k*k
 v.globalAlpha=range(.14,.72);v.drawImage(halos[i%3],x-1.65,y-1.65,3.3,3.3)
 }}}
 v.globalAlpha=1;v.globalCompositeOperation='source-over';v.textBaseline='middle';v.textAlign='center'
 v.fillStyle='#ffdeb0';v.font='24px song, serif';v.fillText('我的 2027',240,56)
 let a=showing.map,q=Math.min(412/a.width,177/a.height)
 v.shadowColor='#ff9622';v.shadowBlur=12;v.drawImage(a,240-q*a.width/2,175-q*a.height/2,q*a.width,q*a.height);v.shadowBlur=0
 for(let [u,p,z,f]of [['祝大家新年快乐',303,40,'ink'],['愿我和家人',638,20,'song'],['身体健康  ·  一起暴富  ·  诸事顺遂',672,26,'ink'],['长按识别，亲手放一场烟花',820,16,'song']]){v.fillStyle='#ffebc5';v.font=z+'px '+f+',serif';v.fillText(u,240,p)}
 v.imageSmoothingEnabled=false;v.drawImage(qr,195,702,90,90);link=b.toDataURL('image/png');name='我的2027.png'
 }
 $('post').src=link;$('down').href=link;$('down').download=name;$('share').hidden=false
}
$('back').onclick=()=>{$('share').hidden=true}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('back').click();$('exit').click()}})
window.addEventListener('resize',resize)
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){hiddenAt=performance.now()/1000;song.pause()}
 else if(mode==='show'){epoch+=performance.now()/1000-hiddenAt;song.play().catch(()=>{})}
})
for(let i=0;i<167;i++)stars.push([rand()*480,rand()*.396,rand()*12,range(.72,2.35)])
for(let i=0;i<110;i++)swirls.push([rand()*480,rand(),rand()*6.3,range(2,14)])
scene.className='intro';pic.onload=resize;six.onload=seven.onload=track;resize();track()
now=performance.now()/1000;nextIdle=now+1.1
launch(24,H*.08,127,gold,-.9,false);launch(448,H*.11,109,red,-.45,false);launch(68,H*.31,57,ice,-.15,false)
Promise.allSettled([document.fonts.load('40px ink'),document.fonts.load('20px song')])
requestAnimationFrame(draw)
