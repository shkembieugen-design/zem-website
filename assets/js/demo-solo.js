document.querySelectorAll('[data-p]').forEach(a=>a.addEventListener('click',()=>{document.getElementById('p').value=a.dataset.p}));
document.getElementById('f').onsubmit=e=>{e.preventDefault();const n=document.getElementById('n').value.trim(),t=document.getElementById('t').value.trim(),o=document.getElementById('ok');
o.textContent=(!n||t.replace(/\D/g,'').length<7)?'Shto emrin dhe një numër telefoni të vlefshëm.':'Faleminderit, '+n+'! Ky është një demo, porosia nuk dërgohet.'};
