// Large viewer shared by Pau 5 and Lee 5. Any element with data-open="<work id>" opens it; next and previous stay inside data-set when given.
document.body.insertAdjacentHTML('beforeend','<dialog id="vw" aria-labelledby="vt"><div class="vm"></div><div class="vb"><div><h3 id="vt"></h3><p></p></div><div class="vn"><button data-n="-1">Previous</button><button data-n="1">Next</button><button data-n="0">Close</button></div></div></dialog>');
const vw=document.getElementById('vw');let vs=WORKS,vi=0;
function vshow(){const w=vs[vi];vw.querySelector('.vm').innerHTML=media(w,1);vw.querySelector('h3').textContent=w.t;vw.querySelector('p').textContent=w.d;if(!vw.open)vw.showModal();autoplay(vw)}
document.addEventListener('click',e=>{const o=e.target.closest('[data-open]');if(o){vs=o.dataset.set?WORKS.filter(w=>w.area==o.dataset.set):WORKS;vi=vs.findIndex(w=>w.id==o.dataset.open);return vshow()}
const n=e.target.closest('.vn button');if(n){if(n.dataset.n==0)return vw.close();vi=(vi+ +n.dataset.n+vs.length)%vs.length;vshow()}else if(e.target==vw)vw.close()});
vw.addEventListener('keydown',e=>{if(e.target.tagName=='VIDEO')return;const k={ArrowLeft:-1,ArrowRight:1}[e.key];if(k){vi=(vi+k+vs.length)%vs.length;vshow()}});
vw.onclose=()=>vw.querySelector('.vm').innerHTML='';
// Silent looping clip, optionally starting at a chosen second
const clip=(id,at=0)=>`<video src="assets/${id}.mp4#t=${at}" ${at?'':`poster="assets/${id}.webp"`} muted loop playsinline preload="auto" data-auto aria-label="${by(id).t} in use"></video>`;
