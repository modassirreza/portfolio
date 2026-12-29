const $=s=>document.querySelector(s);
/* ---- hero figure: pencil-sketch cut-out made from Modassir's photo ---- */
const PHOTO='photo.png';
const S='stroke="#181a22" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
function figure(prop){
 if(PHOTO)return `<image href="${PHOTO}" x="360" y="0" width="180" height="440" preserveAspectRatio="xMidYMax meet"/>`;
 const body=`<path d="M386 340h128v112H386z M392 190q10-40 58-42 48 2 58 42l18 92-30 8-12-45v62h-68v-62l-12 45-30-8z M414 300h72l40 30-8 108h-36l-4-80h-56l-4 80h-36l-8-108z M378 438h44v22h-58q0-18 14-22z M478 438h44q14 4 14 22h-58z"/><circle cx="450" cy="112" r="40"/>`;
 const extra={
  none:'',
  laptop:`<path fill="#d8d8dc" d="M400 232h100v62H400zM386 294h128l-6 12H392z"/><text x="450" y="270" text-anchor="middle" font-size="22" font-family="monospace" stroke="none" fill="#181a22">&lt;/&gt;</text>`,
  cube:`<path fill="#fff" d="M426 240h48v48h-48z"/><path d="M442 240v48M458 240v48M426 256h48M426 272h48"/>`,
  music:`<path fill="none" stroke-width="9" d="M406 116q0-60 44-60t44 60"/><path fill="#6d28d9" d="M400 104h16v32h-16zM484 104h16v32h-16z"/>`,
  book:`<path fill="#6d28d9" d="M404 236l46 12 46-12v54l-46 12-46-12z"/><path d="M450 248v54"/>`}[prop];
 return `<g fill="#fff" stroke="#fff" stroke-width="18" stroke-linejoin="round">${body}</g><g fill="#fff" ${S}>${body}<path fill="#181a22" d="M410 108q-8-42 34-44 20-14 36 4 22 10 10 42-14-28-32-24-24 14-48 22z"/><path fill="none" d="M436 116h4M462 116h4M440 134q10 8 20 0M426 190q24 18 48 0"/>${extra}</g><text x="450" y="476" text-anchor="middle" style="font:22px var(--hand);paint-order:stroke;stroke:#fff;stroke-width:6px" fill="#181a22">stand-in · photo coming</text>`;
}
const slides=[
 ['','','','none',['BCA Student','Developer','Problem Solver','Music Lover']],
 ['front to back','FULL','STACK','laptop',['HTML','CSS','JavaScript','SQL']],
 ['every bug has a way out','PROBLEM','SOLVER','cube',['C','C++','Python','Java']],
 ['headphones on','MUSIC','LOVER','music',['Good Beats','Late Nights','Deep Focus']],
 ['always mid-chapter','ALWAYS','LEARNING','book',['Dart','Flutter','Java','MongoDB']]];
let cur=-1,timer;
/* PORTFOLIO as in the video: PORT on top, FOLIO below, sharing one tall O */
function portfolio(){
 const t=(c,x,y,w)=>`<text x="${x}" y="${y}" textLength="${w}" lengthAdjust="spacingAndGlyphs">${c}</text>`;
 const all=t('P',170,210,105)+t('F',170,368,100)+t('R',585,210,105)+t('T',710,210,105)+t('L',575,368,85)+t('I',649,368,45)+t('O',737,368,110)
  +`<g transform="translate(295 368) scale(1 2.35)">${t('O',0,0,115)}</g>`;
 const st='style="font-family:var(--blob);font-size:165px" text-anchor="middle"';
 return `<g fill="currentColor" mask="url(#m)" ${st}>${all}</g><g fill="none" stroke="currentColor" stroke-width="2" ${st}>${all}</g>`;
}
function paint(i){
 const [k,a,b,p,t]=slides[i];
 $('#kicker').textContent=k;
 for(const [ids,w] of [[['#l1','#o1'],a],[['#l2','#o2'],b]])ids.forEach(id=>{const e=$(id);e.textContent=w;if(w.length>5){e.setAttribute('textLength',740);e.setAttribute('lengthAdjust','spacingAndGlyphs')}else{e.setAttribute('textLength',w.length*135);e.setAttribute('lengthAdjust','spacingAndGlyphs')}});
 $('#pf').innerHTML=i?'':portfolio();
 $('#fig').innerHTML=figure(p);
 $('#tags').innerHTML=t.map(x=>`<span>${x}</span>`).join('');
 $('#stage').classList.toggle('inv',i%2==1);
}
function show(i){
 if(i===cur)return;const first=cur<0;cur=i;
 if(first)return paint(i);
 clearTimeout(timer);$('#stage').classList.add('swap');
 timer=setTimeout(()=>{paint(cur);$('#stage').classList.remove('swap')},220);
}
/* ---- timeline ---- */
const labels=['2022','2024','2025','2026','2027'];
$('#pills').innerHTML=labels.map((l,i)=>`<button data-i="${i}">0${i+1} · ${l}</button>`).join('');
const prog=el=>{const r=el.getBoundingClientRect();return Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)))};
const line=$('#line'),len=line.getTotalLength();line.style.strokeDasharray=len;
function onScroll(){
 show(Math.min(slides.length-1,Math.floor(prog($('#hero'))*slides.length)));
 const p=prog($('#journey')),w=innerWidth,from=Math.min(0,w/2-200),to=Math.min(0,w-1620);
 const x=from+(to-from)*p;
 $('#track').style.transform=`translateX(${w>1600?(w-1600)/2:x}px)`;
 line.style.strokeDashoffset=len*Math.max(0,.78-p*1.1);
 const on=Math.round(p*4);document.querySelectorAll('#pills button').forEach((b,i)=>b.classList.toggle('on',i===on));
}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
$('#pills').onclick=e=>{const i=e.target.dataset.i;if(i===undefined)return;const j=$('#journey');scrollTo({top:j.offsetTop+(j.offsetHeight-innerHeight)*i/4,behavior:'smooth'})};
/* ---- floating skill cards ---- */
[['C','#3949ab',7,10],['C++','#00599c',80,12],['Python','#2f6f9f',14,72],['SQL','#444',70,76],['HTML','#7c3aed',24,9],['CSS','#1572b6',66,8],['JavaScript','#b58900',3,42],['Flutter','#0aa6d6',84,45],['MongoDB','#2e7d32',43,82],['Java','#c0392b',46,5]].forEach(([n,c,x,y],i)=>{
 const d=document.createElement('span');d.className='chip';d.textContent=n;d.style.cssText=`left:${x}%;top:${y}%;background:${c};rotate:${(i%5-2)*4}deg;animation-delay:-${i*.6}s`;$('#built').append(d)});
/* ---- bookshelf ---- */
/* real books: hand-made spine, and a photo of the cover when opened */
const mine={
 python:{title:'Core Python Programming',info:'Core Python Programming · Dr. R. Nageswara Rao · Dreamtech Press',
  spine:'<small>2nd Ed.</small><b>Core Python Programming</b><span>N. Rao</span><em>dreamtech</em>'},
 sql:{title:'SQL, PL/SQL',info:'SQL, PL/SQL: The Programming Language of Oracle · Ivan Bayross · BPB Publications',
  spine:'<small>4th Ed.</small><b>SQL, PL/SQL</b><span>Ivan Bayross</span><em>bpb</em>'},
 ikigai:{title:'Ikigai',info:'Ikigai · Héctor García and Francesc Miralles · Cornerstone Press',
  spine:'<small></small><b>IKIGAI <i>生き甲斐</i></b><span>García</span><em>Cornerstone</em>'}};
mine.java={title:'Programming with Java',info:'Programming with Java: A Primer · E. Balagurusamy · Fourth Edition',
  spine:'<small>Balagurusamy</small><b>Programming with <i>Java</i></b><span>A Primer</span><em>4th Ed.</em>'};
const books=[['C','Skill','#23252e'],['C++','Skill','#1d4e89'],'python','sql',['HTML','Skill','#7a1f2b'],'ikigai',['Dart','Exploring','#0f766e'],['Flutter','Exploring','#2563a8'],'java',['MongoDB','Exploring','#2f6b35']];
books.forEach((x,i)=>{const real=typeof x==='string',m=real&&mine[x],b=document.createElement('button');
 b.className='book'+(real?' real '+x:'');
 if(real){b.innerHTML=`<span class="spine">${m.spine}</span><img src="cover-${x}.jpg" alt="Cover of ${m.title}">`;b.setAttribute('aria-label',m.title)}
 else{b.textContent=x[0];b.style.background=x[2];b.style.height=180+(i*23%40)+'px'}
 b.onclick=()=>{document.querySelectorAll('.book').forEach(y=>y!==b&&y.classList.remove('open'));const o=b.classList.toggle('open');
  $('#binfo').textContent=o?(real?m.info:`${x[1]} · ${x[0]}`):'Tap any spine to flip it open.'};
 $('#books').append(b)});
/* ---- turntable ---- */
/* [name, disc colour] in playing order */
const songs=[['Safar','#6d28d9'],['Ilahi','#3949ab'],['Kar Har Maidaan Fateh','#2e7d32'],['Qaafirana','#b58900'],['Zaalima','#8e24aa'],['O Sanam','#00838f'],['Kyon','#5b21b6'],['Tum Todo Na','#ad1457'],['Heat Waves','#8b5cf6'],['I Wanna Be Yours','#455a64']];
const num=i=>'TRACK '+String(i+1).padStart(2,'0');
/* original cover art, drawn per song */
const art=i=>{const [n,c]=songs[i];
 const shape=[`<circle cx="150" cy="60" r="38" fill="#ffd66b"/><path d="M0 150L60 80l40 45 35-35 65 70v40H0z" fill="#181a22" opacity=".7"/>`,
 `<g fill="none" stroke="#fff" stroke-width="7" opacity=".7"><circle cx="100" cy="85" r="25"/><circle cx="100" cy="85" r="50"/><circle cx="100" cy="85" r="75"/></g>`,
 `<g fill="#fff" opacity=".75"><path d="M25 130V90h18v40zm30 0V50h18v80zm30 0V75h18v55zm30 0V35h18v95zm30 0V85h18v45z"/></g>`][i%3];
 return 'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${c}"/><stop offset="1" stop-color="#1b1035"/></linearGradient></defs><path fill="url(#g)" d="M0 0h200v200H0z"/>${shape}<text x="100" y="178" text-anchor="middle" fill="#fff" font-family="sans-serif" font-weight="800" font-size="${n.length>14?13:21}">${n.toUpperCase()}</text></svg>`)};
const audio=new Audio(),files=[];let t=0;audio.volume=.8;
const spin=on=>{$('#player').classList.toggle('playing',on);$('#pp').textContent=on?'❚❚':'▶\uFE0E';$('#pp').setAttribute('aria-label',on?'Pause':'Play')};
audio.onplay=()=>spin(true);audio.onpause=()=>spin(false);
const clock=s=>isFinite(s)?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'0:00';
const times=()=>{$('#at').textContent=clock(audio.currentTime);$('#dur').textContent=clock(audio.duration);$('#seek').value=audio.duration?audio.currentTime/audio.duration*1000:0};
audio.ontimeupdate=audio.onloadedmetadata=audio.onemptied=times;
$('#seek').oninput=e=>{if(audio.duration)audio.currentTime=e.target.value/1000*audio.duration};
const sound=()=>{const off=audio.muted||!audio.volume;$('#mute').textContent=off?'🔇':'🔊';$('#mute').setAttribute('aria-label',off?'Unmute':'Mute');$('#vn').textContent=off?'0%':Math.round(audio.volume*100)+'%'};
$('#vol').oninput=e=>{audio.volume=e.target.value/100;audio.muted=false;sound()};
$('#mute').onclick=()=>{audio.muted=!audio.muted;sound()};
const cover=i=>$('#label').src=$('#thumb').src=art(i);
function pick(i){t=i;audio.pause();spin(false);
 $('#tt').textContent=songs[i][0];$('#tn').textContent=num(i);cover(i);
 if(files[i])audio.src=files[i];else audio.removeAttribute('src');audio.load();$('#file').value='';
 document.querySelectorAll('.cd').forEach((x,j)=>x.classList.toggle('on',j===i))}
function start(i){pick(i);if(files[i])audio.play().catch(()=>{});else status('Add your "'+songs[i][0]+'" file first.')}
songs.forEach(([n],i)=>{const d=document.createElement('button');d.className='cd'+(i?'':' on');d.innerHTML=`<i><img src="${art(i)}" alt=""></i>${n}`;d.onclick=()=>start(i);$('#cds').append(d)});
cover(0);
$('#pp').onclick=()=>!files[t]?start(t):audio.paused?audio.play().catch(()=>{}):audio.pause();
$('#prev-song').onclick=()=>start((t+songs.length-1)%songs.length);
$('#next-song').onclick=()=>start((t+1)%songs.length);
audio.onended=()=>start((t+1)%songs.length);
/* ---- song database (IndexedDB): audio files you add stay in this browser ---- */
let db=null;
const mark=i=>document.querySelectorAll('.cd')[i].classList.add('saved');
function load(i,blob){files[i]=URL.createObjectURL(blob);mark(i);if(i===t)audio.src=files[i]}
const status=m=>$('#saved').textContent=m;
try{const open=indexedDB.open('modassirMusic',1);
 open.onupgradeneeded=()=>open.result.createObjectStore('songs',{keyPath:'name'});
 open.onsuccess=()=>{db=open.result;db.transaction('songs').objectStore('songs').getAll().onsuccess=e=>{
  e.target.result.forEach(r=>{const i=songs.findIndex(x=>x[0]===r.name);if(i>=0)load(i,r.data?new Blob([r.data],{type:r.type}):r.file)});count()}};
 open.onerror=()=>status('This browser cannot save songs.')}catch(e){status('This browser cannot save songs.')}
const count=()=>status('');
const key=x=>x.toLowerCase().replace(/[^a-z0-9]/g,'');
async function save(i,f){load(i,f);count();
 if(!db)return status('Ready to play, but this browser cannot save it.');
 try{const data=await f.arrayBuffer();navigator.storage?.persist?.().catch(()=>{});
  const tx=db.transaction('songs','readwrite');tx.objectStore('songs').put({name:songs[i][0],data,type:f.type});
  tx.oncomplete=()=>status('Saved: '+songs[i][0]);tx.onabort=tx.onerror=()=>status('Could not save: storage may be full.')}catch(e){status('Could not save this file.')}}
$('#file').onchange=e=>{const list=[...e.target.files];let missed=0;
 list.forEach(f=>{let i=songs.findIndex(x=>key(f.name).includes(key(x[0])));
  if(i<0&&list.length===1)i=t;
  i<0?missed++:save(i,f)});
 if(missed)status(missed+' file(s) not matched: name each file after its song.');
 e.target.value=''};
/* ---- album ---- */
const ch=[['Matriculation','2022 · Passed with 81%.'],['Intermediate','2024 · I.Sc, passed with 78.2%.'],['College begins','2025 · Joined as a BCA student.'],['First year','2026 · Passed with an 8.86 CGPA.'],['Exploring','2027 · 4th semester, trying out new languages and tools.']];
let pg=0;
const sheets=['marksheet-matric.jpg','marksheet-inter.jpg','college.jpg','firstyear.jpg','exploring.jpg'];
function leaf(){const [h,x]=ch[pg];$('#left').innerHTML=`<small>CHAPTER 0${pg+1}</small><h3>${h}</h3><p>${x}</p>`;$('#right').innerHTML=sheets[pg]?`<button class="sheet" aria-label="Enlarge ${h} picture"><img src="${sheets[pg]}" alt="${h}"></button>`:`<div class="frame">photo for<br>“${h}”</div>`;$('#count').textContent=`${pg+1} / ${ch.length}`}
function turn(d){$('#right').classList.add('flip');setTimeout(()=>{pg=(pg+d+ch.length)%ch.length;leaf();$('#right').classList.remove('flip')},340)}
$('#next').onclick=()=>turn(1);$('#prev').onclick=()=>turn(-1);leaf();
$('#right').onclick=e=>{const b=e.target.closest('.sheet');if(!b)return;const z=document.createElement('button');z.id='zoom';z.setAttribute('aria-label','Close picture');z.innerHTML=b.innerHTML;z.onclick=()=>z.remove();document.body.append(z);z.focus()};
/* ---- contact ---- */
let live=false;
const screen=()=>$('#screen').innerHTML=live?'<div class="top"><b>● ONLINE</b><span>CONTACT CARD</span></div><div class="who">Md Modassir Reza</div><a class="row" href="mailto:modassirraza158@gmail.com"><small>MAIL ID · TAP TO EMAIL</small>modassirraza158@gmail.com</a><a class="row" href="tel:8252933199"><small>PHONE NUMBER · TAP TO CALL</small>8252933199</a>':'';
$('#plug').onclick=()=>{live=!live;$('#contact').classList.toggle('live',live);$('#plug').textContent=live?'unplug cable':'plug in cable';screen()};
/* device tilts towards the pointer */
const g=$('#gadget'),tilt=(y,x)=>{g.style.setProperty('--ry',y);g.style.setProperty('--rx',x)};
$('#contact').onpointermove=e=>{const b=g.getBoundingClientRect();tilt((e.clientX-b.left-b.width/2)/22+'deg',(b.top+b.height/2-e.clientY)/30+'deg')};
$('#contact').onpointerleave=()=>tilt('-12deg','4deg');
/* start the intro dot only once the page is actually on screen */
requestAnimationFrame(()=>setTimeout(()=>$('#loader')?.classList.add('go'),300));
