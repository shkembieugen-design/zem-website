const a=document.getElementById('a'),b=document.getElementById('b'),t=new Date().toISOString().slice(0,10);a.min=t;b.min=t;a.onchange=()=>{b.min=a.value||t};
document.getElementById('f').onsubmit=e=>{e.preventDefault();const o=document.getElementById('ok');if(!a.value||!b.value||b.value<=a.value){o.textContent='Zgjidh datat e mbërritjes dhe largimit.';return}
const n=Math.round((new Date(b.value)-new Date(a.value))/864e5),p=+document.getElementById('r').value,nm=document.getElementById('r').selectedOptions[0].text;
o.textContent=`${nm} · ${n} ${n==1?'natë':'netë'} · ${n*p} € gjithsej. Dhoma është e lirë. (Demo, rezervimi nuk dërgohet.)`};
