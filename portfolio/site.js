const el=id=>document.getElementById(id), v=el('video'),en=document.documentElement.lang==='en';
const seek=s=>{if(v.readyState)v.currentTime=s;else v.addEventListener('loadedmetadata',()=>v.currentTime=s,{once:true})};
const chapters=[...document.querySelectorAll('[data-time]')];
chapters.forEach(b=>b.onclick=()=>{seek(+b.dataset.time);v.scrollIntoView({block:'center'});v.play().catch(()=>{})});
v.ontimeupdate=()=>{let a=chapters.filter(x=>x.closest('.chapters'));a.forEach((b,i)=>b.classList.toggle('active',v.currentTime>=+b.dataset.time&&(!a[i+1]||v.currentTime<+a[i+1].dataset.time)))};
const slider=el('slider');slider.oninput=()=>{el('surface').style.clipPath='inset(0 0 0 '+slider.value+'%)';el('model').style.setProperty('--pos',slider.value+'%')};slider.oninput();
const tabs=[...document.querySelectorAll('.tab')];
function select(i){tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));let b=tabs[i];el('shot').src=b.dataset.img;el('shot').alt=el('caption').textContent=b.dataset.caption}
tabs.forEach((b,i)=>b.onclick=()=>select(i));
document.querySelectorAll('.lang a').forEach(a=>a.onclick=ev=>{if(ev.ctrlKey||ev.metaKey||ev.shiftKey)return;ev.preventDefault();let id=[...document.querySelectorAll('main>div,section')].filter(s=>s.getBoundingClientRect().top<innerHeight*.45).at(-1)?.id||'work';try{localStorage.setItem('ks.lang',a.hreflang);sessionStorage.setItem('ks.switch',JSON.stringify({time:v.currentTime,tab:tabs.findIndex(b=>b.getAttribute('aria-pressed')==='true'),slider:slider.value}))}catch{}location.assign(a.href+(id==='work'?'':'#'+id))});
try{let state=JSON.parse(sessionStorage.getItem('ks.switch'));if(state){sessionStorage.removeItem('ks.switch');seek(state.time);select(state.tab);slider.value=state.slider;slider.oninput()}}catch{}
