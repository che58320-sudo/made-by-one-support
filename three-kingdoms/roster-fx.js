(()=>{'use strict';
const root=document.documentElement, portrait=document.querySelector('.portrait');
const a=document.getElementById('spirit-back'),b=document.getElementById('spirit-front');
if(!a||!b||!portrait)return;
const back=a.getContext('2d'),front=b.getContext('2d');
const PI=Math.PI,TAU=2*PI,reduce=false,clamp=x=>Math.max(0,Math.min(1,x));
const rune=['乾','坎','艮','震','巽','離','坤','兌'];
// Drawing primitives from the original V0.58 character Stage.
function word(g,text,x,y,font,c,edge='#150f0c',w=3){
 g.save();g.font=font;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=w;g.strokeStyle=edge;g.fillStyle=c;if(w)g.strokeText(text,x,y);g.fillText(text,x,y);g.restore()
}
function ellipse(g,x,y,rx,ry,c,w=1,a=0,e=TAU,rot=0){g.beginPath();g.ellipse(x,y,rx,ry,rot,a,e);g.lineWidth=w;g.strokeStyle=c;g.stroke()}
function line(g,points,c,w){g.beginPath();for(const [x,y] of points)g.lineTo(x,y);g.lineWidth=w;g.strokeStyle=c;g.stroke()}
function light(g,x,y,r,c,a=1,ys=1){
 if(a<=0)return;g.save();g.globalAlpha*=clamp(a);g.globalCompositeOperation='lighter';g.translate(x,y);g.scale(1,ys);
 let l=g.createRadialGradient(0,0,0,0,0,r);l.addColorStop(0,'#fffce4');l.addColorStop(.12,c+'cb');l.addColorStop(.42,c+'50');l.addColorStop(1,c+'00');g.fillStyle=l;g.fillRect(-r,-r,2*r,2*r);g.restore()
}
function slash(g,x,y,len,rot,tone,a=1,w=10){
 if(a<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.globalAlpha*=clamp(a);g.globalCompositeOperation='lighter';
 const grad=g.createLinearGradient(-len,0,len,0);grad.addColorStop(0,tone+'00');grad.addColorStop(.43,tone+'bf');grad.addColorStop(.5,'#fffbdc');grad.addColorStop(.62,tone);grad.addColorStop(1,tone+'00');g.fillStyle=grad;
 g.beginPath();g.moveTo(-len,0);g.lineTo(0,-w/2);g.lineTo(len,0);g.lineTo(0,w/2);g.fill();g.restore()
}
function brush(g,x,y,w,h,c){
 g.save();g.translate(x,y);g.fillStyle=c;g.beginPath();
 for(let j=0;j<=22;j++)g.lineTo(-w/2+j*w/22,-h*.43+Math.sin(293*j)*h*.045);
 g.lineTo(w*.47,h*.1);g.lineTo(w*.515,h*.29);
 for(let j=22;j>=0;j--)g.lineTo(-w/2+j*w/22,h*.39+Math.cos(111*j)*h*.044);
 g.closePath();g.fill();
 for(let i=0;i<13;i++){let o=(i%2?1:-1)*h*(.31+(i*31%14)/83);line(g,[[-w*(.45+.06*Math.sin(i)),o],[w*(.47+.08*Math.cos(i)),o-1]],c,1+i%3)}
 g.restore()
}
function seal(g,x,y,r,c,t,a,scale=.27){
 if(a<.01)return;g.save();g.translate(x,y);g.scale(1,scale);g.globalAlpha*=clamp(a);g.globalCompositeOperation='lighter';g.rotate(t);
 for(let f of [.62,.8,.96,1])ellipse(g,0,0,r*f,r*f,c,f===1?2.6:1.25);
 for(let j=0;j<8;j++){
  g.rotate(PI/4);let f=r*.81;
  for(let k=0;k<3;k++){let l=f+(k+1)*r*.035;line(g,[[-r*.12,l],[r*.12,l]],'#fae5ad',1.8)}
  line(g,[[0,-r*.8],[r*.57,r*.57],[-r*.8,0]],c,1.1);
  if(r>95)word(g,rune[j],0,-r*.71,`${r*.125}px RosterTC`,'#f7e0ab','#000',0)
 }
 g.restore()
}
function glints(g,x,y,r,t,c,a,n=22){
 if(reduce||a<=0)return;
 for(let j=0;j<n;j++){let p=(j*.618+t*.00069)%1,al=Math.sin(PI*p)*a,X=x+r*(Math.cos(j*4.101+p*1.5))*(.43+j%7/11),Y=y-r*(p*1.87);
  slash(g,X,Y,5+j%7,-1.16,c,al,1+j%2);if(j%6===0)light(g,X,Y,8,c,al)}
}

const cast={guanyu:{tone:'#31e5ce',spirit:0},zhaoyun:{tone:'#79bfff',spirit:2},diaochan:{tone:'#ff99cf',spirit:3},lubu:{tone:'#fa4d36',spirit:null}};
const atlas=new Image(),demon=new Image(),motion=matchMedia('(prefers-reduced-motion: reduce)');
atlas.src='art/spirits.webp';demon.src='art/spirit18.webp';
const frames=new Map();
const paint=key=>{
 if(frames.has(key))return frames.get(key);
 const cv=document.createElement('canvas');cv.width=cv.height=720;
 const g=cv.getContext('2d'),s=cast[key].spirit;
 const pic=s==null?demon:atlas;
 if(!pic.naturalWidth||!pic.complete)return null;
 if(s!=null){
  g.fillStyle=({0:'#083033',2:'#132851',3:'#42152e'})[s];g.fillRect(0,0,720,720);
  const w=Math.floor(pic.naturalWidth/2),h=Math.floor(pic.naturalHeight/2);
  g.save();g.translate(360,365);g.scale(-1,1);g.globalCompositeOperation='screen';
  g.drawImage(pic,s%2*w,Math.floor(s/2)*h,w,h,-326.5,-326.5,653,653);g.restore();
 }else g.drawImage(pic,0,0,720,720);
 const fade=g.createRadialGradient(360,360,0,360,360,360);
 fade.addColorStop(0,'#000');fade.addColorStop(.59,'#000');fade.addColorStop(.85,'#0005');fade.addColorStop(1,'#0000');
 g.globalCompositeOperation='destination-in';g.fillStyle=fade;g.fillRect(0,0,720,720);
 frames.set(key,cv);return cv;
};
let raf=0,last=-1000,onScreen=false;
const W=578,H=551,cx=289,foot=494,rad=199,cy=foot-rad*1.14,l=rad*2.73;
function frame(t,still=false){
 const key=Object.hasOwn(cast,portrait.dataset.aura)?portrait.dataset.aura:'guanyu';
 const {tone}=cast[key],ts=still?973:t,s=ts*.001,phase=Math.sin(s*1.72),spirit=paint(key);
 back.clearRect(0,0,W,H);front.clearRect(0,0,W,H);
 if(spirit){back.save();back.globalAlpha=.78+.06*phase;back.drawImage(spirit,cx-l*.5+5,cy-l*.5+8*phase,l,l);back.restore();}
 if(still)return;
 glints(back,cx,foot,rad,ts*.5,tone,.99,57);
 seal(back,cx,foot,119,tone,s*.55,.85,.183);
 for(let j=0;j<3;j++){
  const dir=j===1?-1:1,r=rad*(.85+.12*j),ang=dir*s*(1+j*.135)+j*2.14;
  for(let k=0;k<44;k++){
   const p=ang-dir*k*.041,fall=(1-k/44)**2;
   const X=cx+Math.cos(p)*r,Y=foot-rad*(.32+j*.14)+Math.sin(p)*r*.22-Math.cos(p)*r*.21;
   const g=Math.sin(p)<0?back:front;
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=fall*.76;
   g.beginPath();g.ellipse(cx,foot-rad*(.32+j*.14),r*1.023,r*.215,-.207,p-.024,p+.024);
   g.lineWidth=.55+fall*2.1;g.strokeStyle=j===2?'#ffcd6d':tone;g.stroke();g.restore();
   if(!k){light(g,X,Y,26,tone,.94);slash(g,X,Y,26,-.28,'#ffe6a0',.96,3);}
  }
 }
 glints(front,cx,foot+8,rad*.78,ts*.51,'#ffd468',.89,18);
 if(key==='guanyu'){
  const u=(s*.33+.38)%1,U=Math.min(1,u*1.78),f=Math.sin(PI*U);
  const X=222+U**2.2*81,Y=125-U*80;
  light(front,X,Y,35,tone,.98*f);slash(front,X,Y,55,-.31,tone,f,4);slash(front,X,Y,26,1.3,'#fff9cc',f,2.9);
 }
}
const paused=()=>motion.matches||root.classList.contains('motion-off')||document.hidden;
function loop(t){
 raf=0;if(paused()||!onScreen)return;
 if(t-last>=31){frame(t);last=t;}raf=requestAnimationFrame(loop);
}
function sync(){
 if(paused()||!onScreen){if(raf)cancelAnimationFrame(raf);raf=0;if(onScreen&&paused())frame(973,true);return;}
 if(!raf)raf=requestAnimationFrame(loop);
}
if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{onScreen=e.isIntersecting;sync()},{rootMargin:'120px'}).observe(portrait);
else{onScreen=true;sync();}
new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['class']});
new MutationObserver(()=>{if(paused())frame(973,true);}).observe(portrait,{attributes:true,attributeFilter:['data-aura']});
document.addEventListener('visibilitychange',sync);
motion.addEventListener('change',sync);
atlas.onload=sync;demon.onload=sync;
})();
