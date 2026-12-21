const R=document.documentElement,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.getElementById('theme').onclick=()=>{const cur=R.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'),next=cur==='dark'?'light':'dark';R.dataset.theme=next;R.style.colorScheme=next};
if('IntersectionObserver' in window){R.classList.add('js');const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}),{threshold:.1});document.querySelectorAll('.rv').forEach(e=>o.observe(e))}
document.querySelectorAll('.card').forEach(c=>c.onpointermove=e=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')});
if(!still){const w=['Java backend developer','Spring Boot API builder','Microservices learner'],t=document.getElementById('type');let i=0,n=w[0].length,s=-1;
(function tick(){n+=s;t.textContent=w[i].slice(0,n)||'\u00a0';let ms=s<0?40:80;if(n===0){s=1;i=(i+1)%w.length}else if(n===w[i].length){s=-1;ms=1800}setTimeout(tick,ms)})()}
