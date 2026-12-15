'use strict';
const heroes={
 guanyu:{name:'關羽',trait:'蜀 · 水 · 前排破陣',move:'水淹七軍',description:'刀引樊城江潮，席捲敵軍並擊破前排護甲。'},
 zhaoyun:{name:'趙雲',trait:'蜀 · 雷 · 後排突擊',move:'長坂・蒼龍破霄',description:'槍化雷龍，直取後排。敵方前排或目標破防時，再追加一槍。'},
 diaochan:{name:'貂蟬',trait:'群 · 月 · 全隊鼓舞',move:'閉月天舞・萬軍同鳴',description:'紫月與金綢籠罩己方，回復隊友怒氣，強化全隊下一擊。'},
 lubu:{name:'呂布',trait:'群 · 魔 · 範圍強攻',move:'無雙・天魔裂穹',description:'方天戟劃開天幕，震傷敵方全隊，並重創前排。'}
};
const tabs=[...document.querySelectorAll('[data-hero]')], panel=document.querySelector('#hero-panel'), portrait=document.querySelector('#portrait');
function select(tab){
 const key=tab.dataset.hero; if(!Object.hasOwn(heroes,key))return;
 const h=heroes[key];
 for(const b of tabs){b.setAttribute('aria-selected',String(b===tab));b.tabIndex=b===tab?0:-1;}
 panel.setAttribute('aria-labelledby',tab.id);
 for(const f of ['name','trait','move','description'])document.getElementById('hero-'+f).textContent=h[f];
 portrait.alt=h.name+'遊戲原版立繪';
 portrait.src='art/'+key+'.webp';
 portrait.parentElement.dataset.aura=key;
}
portrait.addEventListener('load',()=>{portrait.classList.remove('swap');void portrait.offsetWidth;portrait.classList.add('swap')});
for(const [i,b] of tabs.entries()){
 b.addEventListener('click',()=>select(b));
 b.addEventListener('keydown',e=>{
   const j=e.key==='ArrowLeft'?(i-1+tabs.length)%tabs.length:e.key==='ArrowRight'?(i+1)%tabs.length:e.key==='Home'?0:e.key==='End'?tabs.length-1:-1;
   if(j<0)return;e.preventDefault();select(tabs[j]);tabs[j].focus();
 });
}
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>{for(const it of entries)if(it.isIntersecting){it.target.classList.add('show');observer.unobserve(it.target)}},{threshold:.17});
 document.querySelectorAll('[data-reveal]').forEach(el=>observer.observe(el));
}

const motionToggle=document.getElementById('motion-toggle');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const showMotionControl=()=>{motionToggle.hidden=reduced.matches;};
showMotionControl();
reduced.addEventListener('change',showMotionControl);
motionToggle.addEventListener('click',()=>{
 const paused=document.documentElement.classList.toggle('motion-off');
 motionToggle.setAttribute('aria-pressed',String(paused));
 motionToggle.textContent=paused?'播放特效':'暫停特效';
});
