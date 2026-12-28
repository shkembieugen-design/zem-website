const S=[["Prerje flokësh", "30 min", 600], ["Prerje + mjekër", "50 min", 900], ["Rruajtje klasike me brisk", "30 min", 500], ["Rregullim mjekre", "20 min", 400], ["Fëmijë (deri 12 vjeç)", "25 min", 450], ["Paketa Plus: prerje, mjekër, maskë", "75 min", 1400]]
document.getElementById('pl').innerHTML=S.map(s=>`<div><span>${s[0]}<small>${s[1]}</small></span><b>${s[2]} L</b></div>`).join('');
const D=[];const dn=['Die','Hën','Mar','Mër','Enj','Pre','Sht'];for(let i=0;i<6;i++){const d=new Date();d.setDate(d.getDate()+i);if(d.getDay()!=0)D.push(d)}
const H=['10:00','10:45','11:30','12:15','14:00','14:45','15:30','16:15','17:00','17:45'];let sel={s:0,d:0,t:null};
function chips(id,arr,key,fn){const el=document.getElementById(id);el.innerHTML=arr.map((a,i)=>`<button data-i="${i}" aria-pressed="${sel[key]===i||sel[key]===a.v}" ${a.x?'disabled':''}>${a.l}</button>`).join('');el.onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled){sel[key]=fn(+b.dataset.i);r()}}}
function r(){chips('cs',S.map(s=>({l:s[0]})),'s',i=>i);chips('cd',D.map(d=>({l:dn[d.getDay()]+' '+d.getDate()})),'d',i=>i);
const seed=sel.d*3+sel.s;chips('ct',H.map((h,i)=>({l:h,v:i,x:(i*7+seed)%5==0})),'t',i=>i)}
r();
document.getElementById('go').onclick=()=>{const n=document.getElementById('n').value.trim(),p=document.getElementById('p').value,o=document.getElementById('ok');
if(sel.t===null||!n||p.replace(/\D/g,'').length<7){o.textContent='Zgjidh orën dhe shto emrin e telefonin.';return}
o.textContent=`${n}, termini yt: ${S[sel.s][0]}, ${dn[D[sel.d].getDay()]} ${D[sel.d].getDate()} në ${H[sel.t]} (${S[sel.s][2]} L). Demo, nuk dërgohet.`};
