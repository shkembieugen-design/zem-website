const HOME="/"; // faqja kryesore
const EMAIL=""; // vendos email-in e ZEM këtu
const WA="355693578755"; // numri i WhatsApp · porositë dërgohen aty kur nuk ka email
const PV={solo:'/demos/previews/solo.jpg',studio:'/demos/previews/studio.jpg',boutique:'/demos/previews/boutique.jpg',table:'/demos/previews/table.jpg',atelier:'/demos/previews/atelier.jpg',barber:'/demos/previews/barber.jpg',clinic:'/demos/previews/clinic.jpg',estate:'/demos/previews/estate.jpg',haven:'/demos/previews/haven.jpg'}; // fotot e faqeve demo (screenshot)
document.getElementById('h1l').href=HOME;document.getElementById('h2l').href=HOME;document.getElementById('h3l').href=HOME+"#contact";
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches,R=document.documentElement;let li=0;
const LG=[["en","EN","English"],["sq","SQ","Shqip"],["it","IT","Italiano"]];
const I={home:["Home","Kryefaqja","Home"],k:["Ready-made websites","Faqe të gatshme","Siti web pronti"],h1a:["Pick a design.","Zgjidh një dizajn.","Scegli un design."],h1b:["Launch your business.","Nise biznesin.","Lancia la tua attività."],
sub:["Professionally designed websites at one fixed price. We tailor each one with your logo, colours and content.","Faqe të dizajnuara profesionalisht me një çmim të fiksuar. Ne e përshtatim secilën me logon, ngjyrat dhe përmbajtjen tënde.","Siti web progettati professionalmente a prezzo fisso. Personalizziamo ognuno con il tuo logo, i tuoi colori e i tuoi contenuti."],
nohid:["No hidden costs","Pa kosto të fshehura","Nessun costo nascosto"],search:["Search designs…","Kërko dizajne…","Cerca design…"],s0:["Featured","Të zgjedhura","In evidenza"],s1:["Price: low to high","Çmimi: nga i ulëti","Prezzo: dal più basso"],s2:["Price: high to low","Çmimi: nga i larti","Prezzo: dal più alto"],none:["No designs match your search.","Asnjë dizajn nuk përputhet.","Nessun design corrisponde alla ricerca."],
hk:["How it works","Si funksionon","Come funziona"],hh:["Three steps to your website.","Tri hapa deri te faqja jote.","Tre passi per il tuo sito."],s1h:["Choose","Zgjidh","Scegli"],s1p:["Browse the designs and open the live demos.","Shfleto dizajnet dhe hap demot live.","Sfoglia i design e apri le demo live."],s2h:["We tailor it","E përshtatim","Lo personalizziamo"],s2p:["Your logo, colours, texts and photos.","Logoja, ngjyrat, tekstet dhe fotot e tua.","Il tuo logo, i tuoi colori, testi e foto."],s3h:["Launch","Lançohet","Lancio"],s3p:["We publish it on your domain and you're live.","E publikojmë në domenin tënd dhe je live.","Lo pubblichiamo sul tuo dominio e sei online."],
ch:["Can't find what you need?","Nuk e gjen atë që të duhet?","Non trovi quello che cerchi?"],cb:["Tell us about your project","Na trego projektin","Raccontaci il tuo progetto"],inc:["Includes","Përfshin","Include"],demo:["Live demo ↗","Demo live ↗","Demo live ↗"],choose:["Choose","Zgjidh","Scegli"],
fsub:["Leave your details and we'll get in touch to tailor it to your business.","Lini të dhënat dhe do t'ju kontaktojmë për ta përshtatur me biznesin tuaj.","Lascia i tuoi dati e ti contatteremo per personalizzarlo per la tua attività."],name:["Name","Emri","Nome"],msgl:["Message (optional)","Mesazh (opsional)","Messaggio (facoltativo)"],back:["Back","Kthehu","Indietro"],send:["Send","Dërgo","Invia"],
e1:["Add your name and a valid email.","Shto emrin dhe një email të vlefshëm.","Inserisci il tuo nome e un'email valida."],e2:["The form will be live soon.","Formulari do të aktivizohet së shpejti.","Il modulo sarà presto attivo."],
designs:["designs","dizajne","design"],from:["from","nga","da"],all:["All","Të gjitha","Tutti"],choosef:["Choose","Zgjidh","Scegli"],det:["Details","Detaje","Dettagli"]};
const CAT={Landing:["Landing","Landing","Landing"],Business:["Business","Biznes","Business"],Store:["Online store","Dyqan online","Negozio online"],Restaurant:["Restaurant","Restorant","Ristorante"],Portfolio:["Portfolio","Portfolio","Portfolio"],Beauty:["Beauty & barber","Bukuri","Bellezza"],Health:["Health","Shëndet","Salute"],Estate:["Real estate","Pasuri","Immobiliare"],Hotel:["Hotel & stays","Hotel","Hotel"]};

const S=[
["Solo","Landing",149,"center","#f5f1ea","#9b2c2c","rgba(10,10,10,.55)","/demos/solo",["One-page landing website","Landing me një faqe","Sito landing di una pagina"],[["1 page, mobile-first","1 faqe, për celular","1 pagina, mobile-first"],["Contact form","Formular kontakti","Modulo di contatto"],["Basic SEO","SEO bazë","SEO di base"]]],
["Studio","Business",299,"grid","#14181f","#e8e2d6","rgba(255,255,255,.4)","/demos/studio",["5-page business website","Faqe biznesi me 5 faqe","Sito aziendale di 5 pagine"],[["Up to 5 pages","Deri në 5 faqe","Fino a 5 pagine"],["Albanian & English","Shqip dhe anglisht","Albanese e inglese"],["SEO setup & gallery","SEO dhe galeri","SEO e galleria"]]],
["Boutique","Store",549,"grid","#0a0a0a","#c9a45c","rgba(255,255,255,.35)","https://maisonnoore.com",["Online store","Dyqan online","Negozio online"],[["Catalogue up to 100 products","Katalog deri në 100 produkte","Catalogo fino a 100 prodotti"],["Search & orders","Kërkim dhe porosi","Ricerca e ordini"],["Admin panel","Panel administrimi","Pannello di amministrazione"]]],
["Table","Restaurant",349,"split","#1d2b24","#e9d8a6","rgba(233,216,166,.35)","/demos/table",["Restaurant & café","Restorant dhe kafe","Ristorante e caffè"],[["Menu & gallery","Menu dhe galeri","Menu e galleria"],["Table reservations","Rezervime tavolinash","Prenotazioni tavoli"],["Map & opening hours","Harta dhe orari","Mappa e orari"]]],
["Atelier","Portfolio",249,"grid","#101010","#f5f1ea","rgba(255,255,255,.3)","/demos/atelier",["Portfolio for creatives","Portfolio për kreativë","Portfolio per creativi"],[["Project gallery","Galeri projektesh","Galleria progetti"],["Case-study pop-ups","Studime rasti","Casi studio"],["About & contact","Rreth meje dhe kontakt","Chi sono e contatti"]]],
["Barber","Beauty",299,"split","#141414","#e4572e","rgba(255,255,255,.3)","/demos/barber",["Barbershop & beauty salon","Berber dhe sallon bukurie","Barbiere e salone di bellezza"],[["Services & prices","Shërbimet dhe çmimet","Servizi e prezzi"],["Online booking picker","Rezervim online","Prenotazione online"],["Team section","Ekipi","Il team"]]],
["Clinic","Health",349,"split","#eef3f6","#2b6f8a","rgba(30,60,80,.3)","/demos/clinic",["Clinic & dental practice","Klinikë dhe dentist","Clinica e studio dentistico"],[["Doctors & services","Mjekët dhe shërbimet","Medici e servizi"],["Appointment requests","Kërkesa për vizitë","Richieste di appuntamento"],["FAQ section","Pyetje të shpeshta","Domande frequenti"]]],
["Estate","Estate",399,"grid","#f3efe8","#1c2a3a","rgba(28,42,58,.3)","/demos/estate",["Real estate agency","Agjenci pronash","Agenzia immobiliare"],[["Listings with filters","Prona me filtra","Annunci con filtri"],["Enquiry per listing","Pyetje për çdo pronë","Richiesta per ogni immobile"],["Sale & rent","Shitje dhe qira","Vendita e affitto"]]],
["Haven","Hotel",449,"center","#2a2118","#d9b88f","rgba(217,184,143,.35)","/demos/haven",["Hotel, villa & guesthouse","Hotel, vilë dhe bujtinë","Hotel, villa e B&B"],[["Rooms & gallery","Dhomat dhe galeria","Camere e galleria"],["Booking with price calculator","Rezervim me llogaritje çmimi","Prenotazione con calcolo del prezzo"],["Amenities & location","Shërbimet dhe vendndodhja","Servizi e posizione"]]]];
const t=k=>I[k][li],T=a=>a[li];
function pv(s){return `<div class="pv pi"><img src="${PV[s[0].toLowerCase()]}" alt="${s[0]} website" loading="lazy"></div>`}
let cat="all",q="",so=0,cur=null;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
function splitAll(){let n=0;document.querySelectorAll('[data-split]').forEach(el=>{el.innerHTML=T(I[el.dataset.split]).split(' ').map(w=>`<span class="w"><i style="--n:${n++}">${w}</i></span>`).join(' ')})}
function statics(){document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));document.querySelectorAll('[data-tp]').forEach(e=>e.placeholder=t(e.dataset.tp));
document.getElementById('f1').textContent=S.length+' '+t('designs');document.getElementById('f2').textContent=t('from')+' €'+Math.min(...S.map(s=>s[2]))}
function render(){
const cats=['all',...new Set(S.map(s=>s[1]))],cn=k=>k=='all'?S.length:S.filter(s=>s[1]==k).length;
document.getElementById('chips').innerHTML=cats.map(k=>`<button class="f" data-c="${k}" aria-pressed="${k==cat}">${k=='all'?t('all'):T(CAT[k])}<small>${cn(k)}</small></button>`).join('');
let a=S.map((s,i)=>({s,i})).filter(o=>(cat=='all'||o.s[1]==cat)&&(!q||(o.s[0]+' '+T(o.s[8])+' '+T(CAT[o.s[1]])+' '+o.s[9].map(T).join(' ')).toLowerCase().includes(q)));
if(so==1)a.sort((m,n)=>m.s[2]-n.s[2]);if(so==2)a.sort((m,n)=>n.s[2]-m.s[2]);
document.getElementById('cnt').textContent=a.length+' '+t('designs');document.getElementById('none').style.display=a.length?'none':'block';
const g=document.getElementById('grid');
g.innerHTML=a.map(o=>{const s=o.s;return `<article class="card" style="transition-delay:0ms"><span class="price">€${s[2]}</span><button class="pvb" data-i="${o.i}" aria-label="${t('det')}: ${s[0]}">${pv(s)}</button><h3>${s[0]}</h3><p class="kind">${T(s[8])}</p><div class="ft">${s[9].map(f=>`<span>${T(f)}</span>`).join('')}</div><div class="acts"><a class="btn gh" href="${s[7]}"${/^https?:/.test(s[7])?' target="_blank" rel="noopener"':''}>${t('demo')}</a><button class="btn" data-o="${o.i}">${t('choosef')}</button></div></article>`}).join('');
g.querySelectorAll('.card').forEach((c,i)=>{c.style.transitionDelay=(i%3*90)+'ms';io.observe(c)})}
document.getElementById('chips').onclick=e=>{const b=e.target.closest('[data-c]');if(b){cat=b.dataset.c;render()}};
document.getElementById('q').oninput=e=>{q=e.target.value.trim().toLowerCase();render()};
document.getElementById('so').onchange=e=>{so=+e.target.value;render()};
/* dialog */
const dlg=document.getElementById('dlg'),dv=document.getElementById('dv'),of=document.getElementById('of'),msg=document.getElementById('msg');
function fill(){if(!cur)return;document.getElementById('dpv').innerHTML=pv(cur);document.getElementById('dk').textContent=T(CAT[cur[1]]);document.getElementById('dn').textContent=cur[0];document.getElementById('dp').textContent='€'+cur[2];document.getElementById('df').innerHTML=cur[9].map(f=>`<li>${T(f)}</li>`).join('');document.getElementById('dd').href=cur[7];{const dd=document.getElementById('dd');if(/^https?:/.test(cur[7])){dd.target='_blank';dd.rel='noopener'}else{dd.removeAttribute('target');dd.removeAttribute('rel')}};document.getElementById('ft').textContent=t('choose')+' '+cur[0]+' · €'+cur[2]}
function openD(i,form){cur=S[i];fill();dv.classList.toggle('hid',!!form);of.classList.toggle('hid',!form);msg.textContent='';if(!dlg.open)dlg.showModal()}
document.getElementById('grid').onclick=e=>{const p=e.target.closest('[data-i]'),o=e.target.closest('[data-o]');if(p)openD(+p.dataset.i,false);else if(o)openD(+o.dataset.o,true)};
document.getElementById('dc').onclick=()=>{dv.classList.add('hid');of.classList.remove('hid')};document.getElementById('bk').onclick=()=>{of.classList.add('hid');dv.classList.remove('hid')};
document.getElementById('dx').onclick=()=>dlg.close();dlg.addEventListener('click',e=>{if(e.target==dlg)dlg.close()});
of.onsubmit=ev=>{ev.preventDefault();const n=document.getElementById('n').value.trim(),e=document.getElementById('e').value.trim(),m=document.getElementById('m').value.trim();
if(!n||!/^\S+@\S+\.\S+$/.test(e)){msg.textContent=t('e1');return}
const bd="Order: "+cur[0]+" (€"+cur[2]+")\n\n"+m+"\n\n"+n+" · "+e;if(EMAIL)location.href="mailto:"+EMAIL+"?subject="+encodeURIComponent("ZEM ready site — "+cur[0]+" (€"+cur[2]+")")+"&body="+encodeURIComponent(bd);else window.open("https://wa.me/"+WA+"?text="+encodeURIComponent("Hello ZEM, I would like to order a ready-made website.\n\n"+bd),"_blank");dlg.close()};
/* language */
const L=document.getElementById('lang'),LM=document.getElementById('lm');
function setLang(l){li=LG.findIndex(g=>g[0]==l);R.lang=l;L.textContent=LG[li][1];statics();splitAll();render();fill();LM.querySelectorAll('button').forEach(b=>b.setAttribute('aria-current',b.dataset.l==l));LM.classList.remove('open');L.setAttribute('aria-expanded','false')}
LM.innerHTML=LG.map(g=>`<button type="button" role="menuitem" data-l="${g[0]}" aria-current="${g[0]=='en'}">${g[2]}</button>`).join('');
L.onclick=e=>{e.stopPropagation();const o=LM.classList.toggle('open');L.setAttribute('aria-expanded',o)};
addEventListener('click',()=>{LM.classList.remove('open');L.setAttribute('aria-expanded','false')});addEventListener('keydown',e=>{if(e.key=='Escape')LM.classList.remove('open')});
LM.onclick=e=>{const b=e.target.closest('[data-l]');if(b)setLang(b.dataset.l)};
/* mouse-only effects */
const ring=document.getElementById('ring'),FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;let mouse=false;
addEventListener('pointermove',e=>{if(!FINE||e.pointerType!=='mouse'){if(mouse){mouse=false;ring.classList.remove('on')}return}mouse=true;ring.classList.add('on');ring.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;ring.classList.toggle('big',!!e.target.closest('a,button,input,select,textarea,label'));
const c=e.target.closest('.card');document.querySelectorAll('.card').forEach(k=>{if(k===c){const r=k.getBoundingClientRect();k.style.transform=`perspective(900px) rotateY(${((e.clientX-r.left)/r.width-.5)*7}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*7}deg) translateY(-4px)`}else if(k.style.transform.includes('perspective'))k.style.transform=''})},{passive:true});
addEventListener('pointerleave',()=>ring.classList.remove('on'));
/* canvas */
const cv=document.getElementById('cv'),c=cv.getContext('2d'),hero=document.getElementById('hero');let W,H,vis=true,tm=0;
function rs(){W=cv.width=Math.ceil(cv.clientWidth/3);H=cv.height=Math.ceil(cv.clientHeight/3)}rs();addEventListener('resize',rs);
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis&&!RM)dr()}).observe(hero);
const B=[[.2,.3,.5,'194,56,58',.7,.3],[.8,.2,.45,'110,28,40',.5,.34],[.6,.8,.55,'255,122,107',.4,.16],[.1,.9,.4,'140,36,50',.6,.3]];
function dr(){if(!vis)return;tm+=.005;c.globalCompositeOperation='source-over';c.fillStyle='#1c070b';c.fillRect(0,0,W,H);c.globalCompositeOperation='lighter';B.forEach((b,i)=>{const x=(b[0]+.12*Math.sin(tm*b[4]+i))*W,y=(b[1]+.1*Math.cos(tm*b[4]*1.3+i))*H,r=b[2]*Math.max(W,H),g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${b[3]},${b[5]})`);g.addColorStop(1,`rgba(${b[3]},0)`);c.fillStyle=g;c.fillRect(0,0,W,H)});if(!RM)requestAnimationFrame(dr)}dr();
setLang('en');
