let sq=true;const P=[...document.querySelectorAll('.pg')],A=[...document.querySelectorAll('nav a')];
document.querySelectorAll('[data-sq]').forEach(e=>e.dataset.en=e.innerHTML);
function route(){const h=(location.hash||'#home').slice(1);const id=P.some(p=>p.id==h)?h:'home';P.forEach(p=>p.classList.toggle('on',p.id==id));A.forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#'+id));scrollTo(0,0)}
addEventListener('hashchange',route);route();
const lb=document.getElementById('lb');lb.textContent='EN';
function lang(){document.documentElement.lang=sq?'sq':'en';lb.textContent=sq?'EN':'SQ';document.querySelectorAll('[data-sq]').forEach(e=>e.innerHTML=sq?e.dataset.sq:e.dataset.en)}
lb.onclick=()=>{sq=!sq;lang()};lang();
document.getElementById('f').onsubmit=e=>{e.preventDefault();const o=document.getElementById('ok'),n=document.getElementById('n').value.trim(),m=document.getElementById('e').value;o.textContent=(!n||!/^\S+@\S+\.\S+$/.test(m))?(sq?'Shto emrin dhe një email të vlefshëm.':'Add your name and a valid email.'):(sq?'Faleminderit, '+n+'! Ky është një demo, mesazhi nuk dërgohet.':'Thank you, '+n+'! This is a demo, nothing is sent.')};
