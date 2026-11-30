const ICONS={clock:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',user:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',pin:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',down:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nav=document.getElementById('daynav');
DAYS.forEach(d=>nav.insertAdjacentHTML('beforeend',`<a href="#d-${d.id}">${esc(d.short)}</a>`));
nav.insertAdjacentHTML('beforeend','<a href="#cierre">Reflexión</a>');
const tabs=document.getElementById('progTabs'), list=document.getElementById('progList');
const tabDefs=[{id:'all',short:'Todos'},...DAYS];
tabs.innerHTML=tabDefs.map((t,i)=>`<button data-day="${t.id}" class="${i===0?'on':''}">${esc(t.short)}</button>`).join('');
function renderProgram(filter='all'){
 const rows=ACTIVITIES.filter(e=>filter==='all'||e.day===filter);
 list.innerHTML=rows.map((e,i)=>{const d=DAYS.find(x=>x.id===e.day);return `<div class="prog-item" style="animation-delay:${i*20}ms"><div><div class="t">${esc(e.time)}</div><div style="font-size:12px;color:var(--dim)">${esc(d.short)}</div></div><div><div class="ti">${esc(e.title)}</div><div class="sp">${esc(e.speaker)} · ${esc(e.place)}</div></div><div class="right"><span class="pill ${e.type}">${e.type==='taller'?'Taller':'Conferencia magistral'}</span></div></div>`}).join('');
}
renderProgram();
tabs.addEventListener('click',e=>{const b=e.target.closest('button[data-day]');if(!b)return;tabs.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));renderProgram(b.dataset.day)});
const tl=document.getElementById('tl');
DAYS.forEach(day=>{const events=ACTIVITIES.filter(e=>e.day===day.id);if(!events.length)return;
 tl.insertAdjacentHTML('beforeend',`<div class="day-mark" id="d-${day.id}"><span>${esc(day.label)} de noviembre</span><small>${esc(day.theme)}</small></div>`);
 events.forEach((e,i)=>{const fallback=(e.initials||[]).map(x=>`<div class="avatar"><div class="ini">${esc(x)}</div></div>`).join('');const avatar=e.photo?`<div class="avatar" data-zoom="${esc(e.photo)}" data-cap="${esc(e.speaker)}"><img src="${esc(e.photo)}" alt="Foto de ${esc(e.speaker)}"></div>`:e.initials?.length>1?`<div class="avatars" aria-label="Iniciales de los ponentes">${fallback}</div>`:`<div class="avatar initials" aria-label="Iniciales de ${esc(e.speaker)}"><span>${esc((e.initials||[]).join(''))}</span></div>`;
 const notes=e.idea||e.learn.length||e.tags.length;
 tl.insertAdjacentHTML('beforeend',`<article class="ev ${i%2?'right':''} ${e.type}"><span class="node"></span><div class="card"><div class="c-top"><span class="time">${ICONS.clock}${esc(e.time)} h</span><span class="pill ${e.type}">${e.type==='taller'?'Taller':'Conferencia magistral'}</span></div><div class="c-head">${avatar}<div><h3 class="c-title">${esc(e.title)}</h3><div class="c-meta"><div>${ICONS.user}<span>${esc(e.speaker)}</span></div><div>${ICONS.pin}<span>${esc(e.place)}</span></div></div></div></div>${e.idea?`<div class="quote">“${esc(e.idea)}”</div>`:''}${notes?`<button class="toggle" data-more="${e.id}">Lo que aprendí ${ICONS.down}</button><div class="more" id="m-${e.id}"><div>${e.learn.length?`<ul class="learn">${e.learn.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${e.tags.length?`<div class="chips">${e.tags.map(x=>`<span class="chip">#${esc(x)}</span>`).join('')}</div>`:''}</div></div>`:''}</div></article>`)
 });
});
document.addEventListener('click',e=>{const b=e.target.closest('.toggle');if(!b)return;b.classList.toggle('open');document.getElementById(`m-${b.dataset.more}`).classList.toggle('open')});
document.getElementById('expandAll').addEventListener('click',function(){const open=this.dataset.open!=='1';document.querySelectorAll('.more').forEach(x=>x.classList.toggle('open',open));document.querySelectorAll('.toggle').forEach(x=>x.classList.toggle('open',open));this.dataset.open=open?'1':'0';this.textContent=open?'Cerrar todas las notas':'Abrir todas las notas'});
document.getElementById('ints').innerHTML=INTERESTS.map(([label,value])=>`<div><div class="int-row"><span>${esc(label)}</span><span style="color:var(--cyan);font-family:var(--display);font-weight:700">${value}%</span></div><div class="bar"><i data-w="${value}"></i></div></div>`).join('');
document.getElementById('conclusions').innerHTML=CONCLUSIONS.map(p=>`<p>${esc(p)}</p>`).join('');
document.getElementById('goal').textContent=PERSONAL_GOAL.goal;
document.getElementById('steps').innerHTML=PERSONAL_GOAL.steps.map(x=>`<li>${esc(x)}</li>`).join('');
document.getElementById('signature').textContent=PERSONAL_GOAL.signature;
const lb=document.getElementById('lb'),lbImg=document.getElementById('lbImg'),lbCap=document.getElementById('lbCap');
document.addEventListener('click',e=>{const a=e.target.closest('.avatar[data-zoom]');if(!a)return;lbImg.src=a.dataset.zoom;lbImg.alt=a.dataset.cap;lbCap.textContent=a.dataset.cap;lb.classList.add('on');document.body.style.overflow='hidden'});
function closeLightbox(){lb.classList.remove('on');document.body.style.overflow=''}lb.addEventListener('click',closeLightbox);document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox()});
const phrases=['5 días de conferencias y talleres.','Inteligencia artificial, seguridad y Machine Learning.','Lo que aprendí, en una línea de tiempo.'];let pi=0,ci=0,deleting=false;const typer=document.getElementById('typer');
(function type(){const p=phrases[pi];typer.textContent=p.slice(0,ci);if(!deleting&&ci<p.length){ci++;setTimeout(type,45)}else if(!deleting){deleting=true;setTimeout(type,1800)}else if(ci>0){ci--;setTimeout(type,22)}else{deleting=false;pi=(pi+1)%phrases.length;setTimeout(type,300)}})();
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;const el=entry.target;if(el.classList.contains('ev'))el.classList.add('in');if(el.dataset.count){const end=Number(el.dataset.count),start=performance.now(),duration=850;function count(now){const t=Math.min((now-start)/duration,1);el.textContent=Math.round(end*t);if(t<1)requestAnimationFrame(count)}requestAnimationFrame(count)}if(el.dataset.w)el.style.width=`${el.dataset.w}%`;observer.unobserve(el)}),{threshold:.15});
document.querySelectorAll('.ev,[data-count],.bar i').forEach(el=>observer.observe(el));
const progress=document.getElementById('progress'),fill=document.getElementById('tlFill');
function onScroll(){const root=document.documentElement,range=root.scrollHeight-root.clientHeight;progress.style.width=`${range?root.scrollTop/range*100:0}%`;const rect=tl.getBoundingClientRect();fill.style.height=`${Math.max(0,Math.min(rect.height,innerHeight*.6-rect.top))}px`;let current='';if(document.getElementById('programa').getBoundingClientRect().top<140)current='programa';document.querySelectorAll('.day-mark').forEach(m=>{if(m.getBoundingClientRect().top<160)current=m.id});if(document.getElementById('cierre').getBoundingClientRect().top<160)current='cierre';nav.querySelectorAll('a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')===`#${current}`))}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
