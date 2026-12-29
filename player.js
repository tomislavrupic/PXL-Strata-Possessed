'use strict';
const $=q=>document.querySelector(q);
const theme=$('#theme'), root=document.documentElement;
const video=$('#demo'), play=$('#play'), seek=$('#seek'), repeat=$('#repeat');
function reflectTheme(){
  const light=root.dataset.theme==='light';
  theme.setAttribute('aria-pressed',String(light));
  $('meta[name=theme-color]').content=light?'#f6f5f2':'#09090c';
}
reflectTheme();
theme.onclick=()=>{
  root.dataset.theme=root.dataset.theme==='light'?'dark':'light';
  try{localStorage.strataTheme=root.dataset.theme}catch{}
  reflectTheme();
};

let requestedTime=null;
function position(){
  const t=requestedTime ?? video.currentTime,total=video.duration || 10.5;
  seek.max=total;
  seek.value=t;
  seek.parentElement.style.setProperty('--progress',Math.min(100,t/total*100)+'%');
  $('#elapsed').textContent='0:'+String(Math.floor(t)).padStart(2,'0');
  seek.setAttribute('aria-valuetext',t.toFixed(1)+' seconds');
}
function filmUI(){
  play.querySelector('use').setAttribute('href',video.paused?'#start':'#pause');
  play.querySelector('span').textContent=video.paused?(video.ended?'Replay demo':'Play demo'):'Pause demo';
}
function filmError(){ $('#filmError').hidden=false; }
function watch(){
  const r=video.getBoundingClientRect();
  if(r.top<0 || r.bottom>innerHeight)video.scrollIntoView({block:'center'});
  $('#filmError').hidden=true;
  video.play().catch(e=>{if(e.name!=='AbortError')filmError();});
}
function toggle(){if(video.paused)watch();else video.pause()}
play.onclick=toggle;
video.onclick=()=>{if(!video.controls)toggle()};
video.onplay=video.onpause=video.onended=filmUI;
video.ontimeupdate=video.onseeked=position;
video.onloadedmetadata=()=>{
  if(requestedTime!==null){
    video.currentTime=requestedTime;
    requestedTime=null;
  }
  position();
};
video.onerror=filmError;
video.querySelector('source').onerror=filmError;
seek.oninput=()=>{
  if(video.readyState===0){
    requestedTime=Number(seek.value);
    if(video.preload==='none'){
      video.preload='auto';
      video.load();
    }
  }else video.currentTime=Number(seek.value);
  position();
};
repeat.onclick=()=>{
  video.loop=!video.loop;
  repeat.setAttribute('aria-pressed',String(video.loop));
};
video.controls=false;
const full=$('#full');
full.onclick=async()=>{
  if(video.paused)watch();
  try{
    if(video.requestFullscreen)await video.requestFullscreen();
    else if(video.webkitEnterFullscreen)video.webkitEnterFullscreen();
    else video.controls=true;
  }catch{video.controls=true}
};
document.addEventListener('fullscreenchange',()=>video.controls=!!document.fullscreenElement);
video.addEventListener('webkitendfullscreen',()=>video.controls=false);
window.addEventListener('pagehide',()=>video.pause());

const details=[...document.querySelectorAll('[data-detail]')], crop=$('.detailCrop img');
const map=[
  ['Optical',crop.alt,$('#detail').textContent],
  ['Discrete','The right meter and controls of the discrete compressor','Set Threshold to catch the loudest hits, then adjust Attack. A longer attack lets more of the transient through. Shorten Release to bring the level back before the next beat.'],
  ['TX-02','The winding and the glass valve in the centre of Strata','Select Nickel, Iron or Steel and drag the glass upwards in the plug-in. The winding glows as the transformer saturates. Hold Shift to fine-tune Drive.']
];
details.forEach((button,index)=>button.onclick=()=>{
  details.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  crop.dataset.detail=index;
  crop.alt=map[index][1];
  $('#part').textContent='0'+(index+1)+' / '+map[index][0];
  $('#detail').textContent=map[index][2];
});
