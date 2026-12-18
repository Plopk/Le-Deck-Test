/* Separate music gain and effects bus; direct gesture starts event audio. */
(()=>{
'use strict';
let musicGain,fxGain,compressor,duckFactor=1,release=0;const cueGains=new WeakMap(),routed=new WeakSet(),counts={forge:0,reward:0,burn:0},failed={forge:0,reward:0,burn:0};
const cues=Object.fromEntries(['forge','reward','burn'].map(k=>{const a=new Audio('./cue-'+k+'39.wav');a.preload='auto';return [k,a]}));
const decoded={},raw={};for(const k of Object.keys(cues))fetch('./cue-'+k+'39.wav').then(r=>r.arrayBuffer()).then(b=>{raw[k]=b;if(ac)decode(k)}).catch(()=>{});
function decode(k){if(!ac||!raw[k]||decoded[k])return;decoded[k]=true;ac.decodeAudioData(raw[k].slice(0)).then(b=>decoded[k]=b).catch(()=>delete decoded[k])}
const limit=x=>Math.max(0,Math.min(1,Number(x)||0));
function graph(){
 if(!ac)return false;if(musicGain)return true;
 try{
  musicGain=ac.createGain();fxGain=ac.createGain();compressor=ac.createDynamicsCompressor();
  compressor.threshold.value=-16;compressor.knee.value=12;compressor.ratio.value=5;compressor.attack.value=.003;compressor.release.value=.15;
  fxGain.gain.value=Math.pow(10,4/20);fxGain.connect(compressor).connect(ac.destination);musicGain.connect(ac.destination);
  ac.createMediaElementSource(soundtrack).connect(musicGain);routed.add(soundtrack);soundtrack.volume=1;applyMusic();
  for(const a of Object.values(cues))route(a);for(const k of Object.keys(raw))decode(k);return true;
 }catch(e){console.warn('Deck mixage : repli média',e);return false}
}
function route(a){if(routed.has(a)||!fxGain)return;try{const g=ac.createGain();g.gain.value=limit(s.settings.ev/100);ac.createMediaElementSource(a).connect(g).connect(fxGain);cueGains.set(a,g);routed.add(a)}catch{}}
function applyMusic(ramp=.08){
 const gain=limit(s.settings.mv/100)*duckFactor*(s.settings.music?1:0);
 if(routed.has(soundtrack)&&musicGain){const t=ac.currentTime;musicGain.gain.cancelScheduledValues(t);musicGain.gain.setTargetAtTime(gain,t,Math.max(.005,ramp));soundtrack.volume=1;}
 else soundtrack.volume=gain;
}
const oldAudio=audio;audio=function(){const p=oldAudio();graph();return p};
function unlock(){if(!s.settings.music&&!s.settings.effects)return;try{audio().catch(()=>{});if(s.settings.music&&soundtrack.paused&&!document.hidden)music()}catch{}}
for(const ev of ['pointerdown','touchend','click','keydown'])document.addEventListener(ev,e=>{if(e.isTrusted)unlock()},{capture:true,passive:true});
music=function(){applyMusic();if(s.settings.music&&!document.hidden)soundtrack.play().catch(()=>{});else soundtrack.pause()};
duck=function(){clearTimeout(release);duckFactor=.15;applyMusic(.025);release=setTimeout(()=>{duckFactor=1;applyMusic(.22)},1800)};
function cue(kind){
 const a=cues[kind];if(!a||!s.settings.effects||!s.settings.ev||document.hidden)return false;
 try{audio().catch(()=>{});route(a);duck();a.pause();const b=decoded[kind];if(b&&b!==true&&fxGain&&ac.state==='running'){const src=ac.createBufferSource(),g=ac.createGain();src.buffer=b;g.gain.value=limit(s.settings.ev/100);src.connect(g).connect(fxGain);src.start(ac.currentTime,kind==='reward'?.05:0);counts[kind]++;return true}a.currentTime=kind==='reward'?.05:0;if(cueGains.has(a)){cueGains.get(a).gain.value=limit(s.settings.ev/100);a.volume=1}else a.volume=limit(s.settings.ev/100*1.35);counts[kind]++;
 // play() called synchronously, while user activation still exists.
 a.play().catch(()=>{failed[kind]++});return true;
 }catch{failed[kind]++;return false}
}
function fxInput(){if(!fxGain)graph();return fxGain}
const oldSettings=settings;settings=function(){oldSettings();for(const k of ['mv','ev']){const el=$(k);if(!el)continue;el.addEventListener('input',()=>{s.settings[k]=Math.max(0,Math.min(100,Number(el.value)||0));if(k==='mv')applyMusic()});el.addEventListener('change',()=>{save();if(k==='mv')applyMusic()})}};
window.DeckAudio39={cue,applyMusic,fxInput,counts,failed,get musicValue(){return musicGain?.gain.value??soundtrack.volume},get musicRouted(){return routed.has(soundtrack)}};
})();
