{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const shuf=a=>{a=[...a];for(let i=a.length;i-->1;){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(a,n)=>shuf(a).slice(0,n);
const today=()=>{const d=new Date;return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5};
const GOAL=20,STEP=[0,1,3,7,14,30];

// Kelimeler: {en,tr,s(aşama),id}
const W=STAGES.flatMap((S,s)=>S.w.split('|').map(x=>{const [en,tr]=x.split('=');return{en,tr,s,id:en.replace(/\W/g,'_')}}));
const byId=Object.fromEntries(W.map(w=>[w.id,w]));

/* ---------- çizimler ---------- */
let uid=0;
const bun=(m='happy',cls='')=>{const c='c'+uid++;
 const eye={happy:'<g fill="#4a0d2c"><ellipse cx="74" cy="132" rx="8" ry="10"/><ellipse cx="126" cy="132" rx="8" ry="10"/></g><g fill="#fff"><circle cx="71" cy="128" r="3.4"/><circle cx="123" cy="128" r="3.4"/></g>',
 yay:'<path d="M64 135q10-15 20 0M116 135q10-15 20 0" fill="none" stroke="#4a0d2c" stroke-width="6" stroke-linecap="round"/>',
 sad:'<g fill="#4a0d2c"><ellipse cx="74" cy="135" rx="7" ry="8"/><ellipse cx="126" cy="135" rx="7" ry="8"/></g><path d="M62 120l17-6M138 120l-17-6" stroke="#4a0d2c" stroke-width="5" stroke-linecap="round"/>'}[m];
 const mouth={happy:'<path d="M88 150q6 8 12 0q6 8 12 0" fill="none" stroke="#4a0d2c" stroke-width="4.5" stroke-linecap="round"/>',
 yay:'<path d="M87 149h26q-2 19-13 19t-13-19z" fill="#96082a"/><path d="M93 162q7-6 14 0q-3 6-7 6t-7-6z" fill="#ff8aa0"/>',
 sad:'<path d="M91 157q9-9 18 0" fill="none" stroke="#4a0d2c" stroke-width="4.5" stroke-linecap="round"/>'}[m];
 return `<svg class="bun ${cls}" viewBox="0 0 200 215" aria-hidden="true"><defs><clipPath id="${c}"><path d="M100 72c50 0 82 26 82 66 0 26-12 40-22 50 6 8 8 18 8 27H32c0-9 2-19 8-27-10-10-22-24-22-50 0-40 32-66 82-66z"/></clipPath></defs>
 <path d="M66 88C44 66 36 22 54 10s42 26 42 70z" fill="#fff"/><path d="M70 78C56 60 50 32 58 25s25 20 27 50z" fill="#ffafc6"/>
 <path d="M108 82c-2-40 14-72 38-70 20 2 40 20 40 44 0 14-14 14-18 2-4-14-12-18-20-12-10 8-10 26-14 44z" fill="#ffeaf1"/><path d="M118 78c0-28 10-50 26-52-6 14-10 34-12 54z" fill="#ff9dba"/>
 <g clip-path="url(#${c})"><path d="M0 60h200v160H0z" fill="#fff"/><path d="M200 60v160H70c60-8 104-44 92-130z" fill="#ffe3ec"/><path d="M36 192q64 26 128 0v30H36z" fill="#ffd3e0"/></g>
 <ellipse cx="50" cy="151" rx="14" ry="9" fill="#ff9dba"/><ellipse cx="150" cy="151" rx="14" ry="9" fill="#ff8dae"/>${eye}<path d="M94 142h12l-6 7z" fill="#d91a3c"/>${mouth}
 <path d="M100 66c-6 14-22 22-38 18 6-4 10-8 11-13-10 1-18-2-23-9 14-1 24-6 36-6-1-7 1-14 6-19 7 4 10 11 10 18 12-3 24 0 38 4-6 7-15 10-24 9 1 5 5 9 11 12-14 4-22-4-27-14z" fill="#2f9e4f"/><path d="M100 58c8-3 24-1 40 3-6 7-15 9-24 8 1 5 5 9 11 12-14 4-22-4-27-14z" fill="#1f7a3a"/></svg>`};
const berry=(n,st)=>{const c='c'+uid++,off=st==='off';
 return `<svg class="berry" viewBox="0 0 100 108" aria-hidden="true"><defs><clipPath id="${c}"><path d="M50 26c26-12 46 2 44 26-2 26-26 54-44 54S8 78 6 52C4 28 24 14 50 26z"/></clipPath></defs><ellipse cx="54" cy="102" rx="30" ry="6" fill="#0002"/><g clip-path="url(#${c})"><path d="M0 0h100v108H0z" fill="${off?'#e6f2c4':'#e8203f'}"/><path d="M100 10v98H40c34-14 50-46 44-88z" fill="${off?'#cbdf9c':'#b90f30'}"/><path d="M14 44q2-14 14-16" stroke="${off?'#fff':'#ff8aa0'}" stroke-width="6" stroke-linecap="round" fill="none"/></g>
 <g fill="${off?'#a5bf6c':'#ffd66b'}"><ellipse cx="24" cy="60" rx="2" ry="3.4"/><ellipse cx="77" cy="58" rx="2" ry="3.4"/><ellipse cx="34" cy="82" rx="2" ry="3.4"/><ellipse cx="66" cy="82" rx="2" ry="3.4"/><ellipse cx="50" cy="94" rx="2" ry="3.4"/></g>
 <path d="M50 30C40 38 26 36 18 28c10 0 14-4 17-9 5-2 9-2 12 0 0-8 2-13 6-17l5 3c-3 4-4 9-4 14 4-2 8-2 12 0 3 5 8 9 17 9-9 8-23 10-33 2z" fill="#1f7a3a"/>
 <text x="50" y="74" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="38" fill="${off?'#4f6a22':'#fff'}">${n}</text></svg>`};
const mini=on=>`<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 5c5-2 9 0 9 5s-5 9-9 9-9-4-9-9 4-7 9-5z" fill="${on?'#e8203f':'#fff'}" ${on?'':'stroke="#7da35c" stroke-width="1.4"'}/><path d="M10 7C8 8 5 7 4 5c2 0 4-1 5-2V0h2v3c1 1 3 2 5 2-1 2-4 3-6 2z" fill="${on?'#1f7a3a':'#7da35c'}"/></svg>`;
const dots=n=>`<span class="dots" role="img" aria-label="3 çilekten ${n}">${[1,2,3].map(i=>mini(i<=n)).join('')}</span>`;
const SPK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/></svg>';
const X='<svg viewBox="0 0 18 18" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M3 3l12 12M15 3L3 15"/></svg>';

/* ---------- ses ---------- */
let T=null,sayN=0;
const synth=window.speechSynthesis;
const canHear=()=>!!(T||synth);
const local=(t,r)=>{if(!synth)return;synth.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=r;const v=synth.getVoices().filter(v=>/^en/i.test(v.lang));if(v.length)u.voice=v.find(v=>/natural|google|samantha|aria/i.test(v.name))||v[0];synth.speak(u)};
const say=async(t,r=.9)=>{const n=++sayN;if(!T)return local(t,r);
 try{await T.speak(t,{rate:Math.max(.7,r),language:'en'})}catch(e){if(n===sayN&&!/stop/.test(e?.code||''))local(t,r)}};
const spk=(t,cls='',r='')=>canHear()?`<button class="say ${cls}" data-a="say" data-t="${esc(t)}" data-r="${r}" aria-label="${r?'Yavaş dinle':'Dinle'}">${SPK}</button>`:'';

/* ---------- ilerleme ---------- */
const KEY='punnik1';
const blank=(era=0)=>({era,stars:{},words:{},days:{},best:{}});
const isO=o=>o&&typeof o==='object';
// Birleştirme tek yönlü: iki cihazdan gelen ilerleme hiç kaybolmaz
const merge=(a,b)=>{if(!isO(b))return a;const ea=+a.era||0,eb=+b.era||0;if(ea!==eb)return ea>eb?a:{...blank(),...JSON.parse(JSON.stringify(b))};
 const o=JSON.parse(JSON.stringify(a));
 for(const k in b.stars||{})o.stars[k]=Math.max(o.stars[k]||0,+b.stars[k]||0);
 for(const k in b.days||{})o.days[k]=Math.max(o.days[k]||0,+b.days[k]||0);
 for(const k in b.words||{}){const w=b.words[k];if(Array.isArray(w)&&(!o.words[k]||w[2]>o.words[k][2]))o.words[k]=[...w]}
 const x=b.best||{};if(x.fast)o.best.fast=Math.max(o.best.fast||0,+x.fast||0);if(x.pair)o.best.pair=Math.min(o.best.pair||1e9,+x.pair||1e9);
 return o};
let P=blank();
try{P=merge(P,JSON.parse(localStorage.getItem(KEY)))}catch{}
let ref=null,busy=false,again=false,timer=0;
const canon=o=>isO(o)&&!Array.isArray(o)?'{'+Object.keys(o).sort().map(k=>k+':'+canon(o[k])).join()+'}':JSON.stringify(o);
const push=async()=>{if(!ref)return;if(busy){again=true;return}busy=true;try{await ref.set(JSON.parse(JSON.stringify(P)))}catch{}busy=false;if(again){again=false;push()}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}clearTimeout(timer);timer=setTimeout(push,700)};
const connect=async()=>{const use=window.claude?.use;if(!use)return;
 use('tts').then(t=>{if(t){const had=canHear();T=t;if(!had&&!run)home()}}).catch(()=>{});
 try{const [db,user]=await Promise.all([use('db'),use('user')]);const id=db&&user&&await user.id();if(!id)return;
 const r=db.doc('data/users/'+id+'/progress');
 r.onSnapshot(s=>{const d=s.exists?s.data():null;if(d){P=merge(P,d);try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}}
  if(!s.metadata?.fromCache&&!ref){ref=r;$('#saved').textContent='İlerlemen hesabında saklanır.';if((d||Object.keys(P.stars).length||Object.keys(P.days).length)&&canon(d)!==canon(P))push()}
  if(!run)home()},()=>{})}catch{}};

const stars=i=>P.stars[i]||0;
const open=i=>i===0||stars(i-1)>0;
const level=()=>{let i=0;while(i<STAGES.length-1&&stars(i))i++;return i};
const pool=()=>W.filter(w=>open(w.s));
const due=()=>W.filter(w=>P.words[w.id]&&P.words[w.id][1]<=today());
const point=()=>{const d=today();P.days[d]=(P.days[d]||0)+1};
const learn=(id,ok)=>{const w=P.words[id],d=today(),b=w?w[0]:0;
 // Doğru bilinen kelime her seferinde daha geç sorulur; yanlış bilinen bugün geri gelir
 if(ok&&w&&w[1]>d)return;const n=ok?Math.min(5,b+1):0;P.words[id]=[n,d+STEP[n],Date.now()]};
const streak=()=>{let d=today(),n=0;if(!P.days[d])d--;while(P.days[d]){n++;d--}return n};

/* ---------- ana sayfa ---------- */
const GAMES=[
['chat','Sohbet','Karşındaki konuşur, sen en uygun cevabı seçersin.','#c41436','<rect x="10" y="8" width="130" height="50" rx="22" fill="#fff"/><path d="M34 50l-8 24 26-18z" fill="#fff"/><g fill="#c41436"><circle cx="52" cy="33" r="7"/><circle cx="76" cy="33" r="7"/><circle cx="100" cy="33" r="7"/></g><rect x="110" y="58" width="140" height="50" rx="22" fill="#ffe07a"/><path d="M222 98l10 20-30-14z" fill="#ffe07a"/><text x="180" y="92" text-anchor="middle" font-size="27" fill="#4a0d2c" font-family="Modak,sans-serif">Hello!</text>'],
['pair','Eşleştir','İngilizce kelimeyi Türkçesiyle buluştur.','#1f7a3a','<g transform="rotate(-7 80 60)"><rect x="24" y="22" width="104" height="74" rx="16" fill="#0003"/><rect x="24" y="16" width="104" height="74" rx="16" fill="#fff"/><text x="76" y="63" text-anchor="middle" font-size="30" fill="#1f7a3a" font-family="Modak,sans-serif">milk</text></g><g transform="rotate(6 190 64)"><rect x="134" y="36" width="104" height="74" rx="16" fill="#0003"/><rect x="134" y="30" width="104" height="74" rx="16" fill="#ffc2d6"/><text x="186" y="77" text-anchor="middle" font-size="30" fill="#96082a" font-family="Modak,sans-serif">süt</text></g>'],
['fast','Hızlı 60','60 saniyede kaç doğru yapabilirsin?','#8a2a5c','<circle cx="130" cy="66" r="50" fill="#0003"/><rect x="118" y="0" width="24" height="16" rx="5" fill="#ffe07a"/><circle cx="130" cy="62" r="50" fill="#ffe07a"/><circle cx="130" cy="62" r="39" fill="#fff"/><path d="M130 62V23a39 39 0 0 1 34 58z" fill="#ffc2d6"/><path d="M130 62l24-24" stroke="#d91a3c" stroke-width="7" stroke-linecap="round"/><circle cx="130" cy="62" r="7" fill="#4a0d2c"/>'],
['spell','Harf çorbası','Karışık harflerden kelimeyi kur.','#b3440e','<ellipse cx="130" cy="102" rx="84" ry="12" fill="#0003"/><path d="M36 48h188c0 38-34 58-94 58S36 86 36 48z" fill="#fff"/><path d="M224 48c0 38-34 58-94 58 50-8 72-30 72-58z" fill="#ffd9c4"/><ellipse cx="130" cy="48" rx="94" ry="20" fill="#ffe07a"/><g font-family="Modak,sans-serif" font-size="32" fill="#c41436"><text x="66" y="54" transform="rotate(-14 66 54)">k</text><text x="104" y="60">i</text><text x="140" y="48" transform="rotate(12 140 48)">m</text><text x="168" y="58">l</text></g>'],
['dict','Dinle ve yaz','Duyduğun kelimeyi yaz.','#0f6a72','<path d="M44 74a86 62 0 0 1 172 0" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/><rect x="26" y="60" width="38" height="54" rx="17" fill="#ffc2d6"/><rect x="196" y="60" width="38" height="54" rx="17" fill="#ff9dba"/><g stroke="#ffe07a" stroke-width="10" stroke-linecap="round"><path d="M92 78v18M111 64v46M130 74v26M149 58v58M168 78v18"/></g>']];
const home=()=>{
 const l=level(),all=STAGES.every((_,i)=>stars(i)),d=P.days[today()]||0,s=streak();
 $('#heroBun').innerHTML=bun(d>=GOAL?'yay':'happy');
 $('#go').textContent=all?'Karışık tekrar yap':`${l+1}. aşamaya ${l?'geç':'başla'}`;
 $('#stats').innerHTML=`<span>Bugün <b>${d} / ${GOAL}</b> doğru</span><span>Seri <b>${s} gün</b></span><span>Çilek <b>${STAGES.reduce((a,_,i)=>a+stars(i),0)} / 36</b></span>`;
 $('#tiles').innerHTML=GAMES.map(([k,t,p,c,g])=>{const b=k==='pair'&&P.best.pair?`En iyi: ${P.best.pair} saniye`:k==='fast'&&P.best.fast?`Rekor: ${P.best.fast} doğru`:'';
  return `<button data-a="game" data-k="${k}" style="background:${c}"><svg viewBox="0 0 260 120" aria-hidden="true">${g}</svg><span><h3>${t}</h3><small>${p}</small>${b?`<em>${b}</em>`:''}</span></button>`}).join('');
 const n=due().length;
 $('#due').innerHTML=`<b>${n}</b><div>${n?'<h3>kelime bugün tekrar bekliyor</h3>Bildiğin kelime seyrek, zorlandığın kelime sık sorulur.':'<h3>Bugünlük tekrar yok</h3>Aşama bitirdikçe kelimeler buraya düşer ve unutmadan önce sana yeniden sorulur.'}</div><button class="btn" data-a="review" ${n?'':'disabled'}>Tekrar et</button>`;
 words();map()};
const words=()=>{const q=$('#q').value.trim().toLocaleLowerCase('tr'),L=pool().filter(w=>!q||w.en.includes(q)||w.tr.toLocaleLowerCase('tr').includes(q));
 $('#words').innerHTML=L.map(w=>{const b=P.words[w.id]?.[0]||0;return `<div class="word">${spk(w.en)}<div><b lang="en">${w.en}</b><span>${w.tr}</span></div><span class="grow" role="img" aria-label="5 üzerinden ${b} öğrenildi">${[1,2,3,4,5].map(i=>`<i class="${i<=b?'on':''}"></i>`).join('')}</span></div>`}).join('')||'<p>Bu kelime açtığın aşamalarda yok.</p>'};
let cols=0;
const map=()=>{const m=$('#map'),w=m.clientWidth;if(!w)return;cols=w<560?3:w<940?4:6;const now=level();
 m.style.gridTemplateColumns=`repeat(${cols},minmax(0,1fr))`;
 m.innerHTML='<svg aria-hidden="true"></svg>'+STAGES.map((S,i)=>{const r=i/cols|0,c=r%2?cols-1-i%cols:i%cols,st=stars(i)?'done':open(i)?'now':'off';
  return `<button class="${st}" data-a="stage" data-i="${i}" style="grid-area:${r+1}/${c+1};margin-top:${(i%cols)%2?30:0}px" aria-label="${i+1}. aşama, ${S.t}, ${S.d}${st==='off'?', kilitli':''}">${i===now&&!stars(i)?bun('happy','mini hop'):''}${berry(i+1,st)}<strong>${S.t}</strong>${stars(i)?dots(stars(i)):`<small>${S.d}</small>`}</button>`}).join('');
 const o=m.getBoundingClientRect(),p=[...m.querySelectorAll('.berry')].map(b=>{const r=b.getBoundingClientRect();return[r.left-o.left+r.width/2,r.top-o.top+r.height*.6]});
 const seg=p.slice(1).map((b,i)=>{const a=p[i];if((i/cols|0)===((i+1)/cols|0)){const h=(b[0]-a[0])/2;return`C${a[0]+h} ${a[1]} ${b[0]-h} ${b[1]} ${b[0]} ${b[1]}`}const k=(i/cols|0)%2?-1:1,x=k*Math.min(w/cols*.62,90);return`C${a[0]+x} ${a[1]+20} ${b[0]+x} ${b[1]-20} ${b[0]} ${b[1]}`});
 m.firstChild.innerHTML=`<path d="M${p[0]}${seg.join('')}" fill="none" stroke="var(--path)" stroke-width="24" stroke-linecap="round"/>`+(now?`<path d="M${p[0]}${seg.slice(0,now).join('')}" fill="none" stroke="#e8203f" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 15"/>`:'')};

/* ---------- ekranlar ---------- */
let run=null,tick=0,scrollY0=0;
const play=$('#play');
const show=html=>{if(play.hidden){scrollY0=scrollY;$('#home').hidden=true;play.hidden=false}play.innerHTML=html;window.scrollTo({top:0,behavior:'instant'})};
const close=()=>{clearInterval(tick);run=null;++sayN;synth?.cancel();T?.stop?.();play.hidden=true;play.innerHTML='';$('#home').hidden=false;home();window.scrollTo({top:scrollY0,behavior:'instant'})};
const top_=(f,t='')=>`<div class="top"><button class="x" data-a="close" aria-label="Kapat ve bahçeye dön">${X}</button><div class="bar"><i style="width:${Math.round(f*100)}%"></i></div>${t?`<b>${t}</b>`:''}</div>`;
let tt=0;const toast=t=>{const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,2600)};

const intro=i=>{const S=STAGES[i];run={mode:'intro',stage:i};
 show(top_(0,`${i+1}. aşama`)+`<div class="body"><div class="ask">${bun()}<div class="bub"><small>${S.d}</small><h2>${S.t}</h2></div></div>
 <div class="panel"><h3>Kısaca</h3><p>${S.tip}</p>${S.e.map(([e,t])=>`<div class="ex">${spk(e)}<div><b lang="en">${e}</b><span>${t}</span></div></div>`).join('')}</div>
 <h3>Bu aşamanın kelimeleri</h3><div class="words" style="margin:0">${W.filter(w=>w.s===i).map(w=>`<div class="word">${spk(w.en)}<div><b lang="en">${w.en}</b><span>${w.tr}</span></div></div>`).join('')}</div></div>
 <div class="fb"><div><p>12 soru. Geçmek için yüzde 70 yeter.</p><button class="btn" data-a="start" data-i="${i}">Teste başla</button></div></div>`)};

/* sorular: k türü, a cevap, o şıklar, w kelime kimliği */
const near=(w,f)=>{const L=pool().concat(W.filter(x=>x.s===w.s)).filter(x=>x.id!==w.id&&x[f]!==w[f]);const same=[...new Set(L.filter(x=>x.s===w.s))];return pick(same,3).map(x=>x[f])};
const qWord=(w,k)=>k==='type'||k==='dict'?{k,p:k==='type'?w.tr:'',a:w.en,say:w.en,tr:w.tr,w:w.id}
 :k==='w2t'?{k,p:w.en,a:w.tr,o:shuf([w.tr,...near(w,'tr')]),say:w.en,w:w.id}
 :{k,p:w.tr,a:w.en,o:shuf([w.en,...near(w,'en')]),say:w.en,tr:w.tr,w:w.id};
const qGap=([p,o,x])=>{const L=o.split('|');return{k:'gap',p,a:L[0],o:shuf(L),x,say:p.replace('___',L[0])}};
const qBuild=([e,t,x])=>({k:'build',p:t,a:e,o:shuf([...e.split(' '),x]),say:e});
const test=i=>{const S=STAGES[i],w=pick(W.filter(w=>w.s===i),6),h=canHear()?'listen':'t2w';
 const typ=w.find(x=>!x.en.includes(' '));const r=w.filter(x=>x!==typ);
 const g=pick(S.g,5).map(qGap),b=pick(S.b,2).map(qBuild);
 return[qWord(r[0],'w2t'),g[0],qWord(r[1],'t2w'),g[1],qWord(r[2],h),b[0],g[2],qWord(r[3],'w2t'),g[3],qWord(typ,'type'),g[4],b[1]]};
const begin=(mode,qs,stage=-1)=>{run={mode,stage,qs,n:qs.length,i:0,ok:0,miss:[],ans:null,sel:[],txt:''};draw()};

const norm=s=>s.trim().replace(/İ/g,'i').toLowerCase().replace(/ı/g,'i').replace(/[’‘`]/g,"'").replace(/[.!?,]/g,'').replace(/\s+/g,' ');
const lev=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return p[b.length]};
const TITLE={w2t:'Bu kelime ne demek?',t2w:'İngilizcesi hangisi?',listen:'Dinle, hangisini duydun?',gap:'Boşluğa hangisi gelir?',build:'Kelimeleri sıraya diz',type:'İngilizcesini yaz',dict:'Duyduğun kelimeyi yaz'};
const draw=()=>{const R=run,q=R.qs[R.i],A=R.ans,m=A?A.ok?'yay':'sad':'happy';
 let big=q.k==='gap'?esc(q.p).replace('___',`<span class="gap">${A?esc(q.a):'&nbsp;'}</span>`):esc(q.p),mid='';
 if(q.k==='listen'||q.k==='dict')big=A?esc(q.a)+(q.tr?` = ${esc(q.tr)}`:''):'';
 if(q.k==='listen'||q.k==='dict')mid+=`<div class="listen">${spk(q.say)}${spk(q.say,'slow','.6').replace('class="say slow"','class="say slow" style="width:64px;height:64px;font-size:0"')}<span>Büyük düğme normal, küçük düğme yavaş okur.</span></div>`;
 if(q.k==='build'){mid+=`<div class="tray" aria-label="Cümlen">${R.sel.map((t,j)=>`<button class="tile" lang="en" data-a="untile" data-i="${j}" ${A?'disabled':''}>${esc(q.o[t])}</button>`).join('')}</div>${A?'':`<div class="tilesrow">${q.o.map((w,j)=>`<button class="tile ${R.sel.includes(j)?'used':''}" lang="en" data-a="tile" data-i="${j}">${esc(w)}</button>`).join('')}</div>`}`}
 else if(q.k==='type'||q.k==='dict')mid+=`<input class="type" id="ans" lang="en" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" aria-label="Cevabın" placeholder="${q.k==='type'?`${q.a[0]} ile başlar, ${q.a.length} harf`:'Buraya yaz'}" value="${esc(R.txt)}" ${A?'disabled':''}>`;
 else mid+=`<div class="opts ${q.o.some(x=>x.length>17)?'one':''}">${q.o.map((o,j)=>`<button class="opt ${A?o===q.a?'ok':o===A.v?'no':'':''}" ${q.k==='w2t'?'':'lang="en"'} data-a="opt" data-i="${j}" ${A?'disabled':''}>${esc(o)}</button>`).join('')}</div>`;
 const need=!A&&['build','type','dict'].includes(q.k),lis=!A&&['listen','dict'].includes(q.k);
 const msg=A&&(A.ok?`<b>${A.near?'Neredeyse! Bir harfe dikkat':['Harika!','Doğru!','Aynen böyle!','Süper!'][R.i%4]}</b>${A.near?`Doğru yazılışı: <strong lang="en">${esc(q.a)}</strong>`:q.x||(q.k==='build'?esc(q.a):q.tr?`${esc(q.a)}: ${esc(q.tr)}`:`${esc(q.p)}: ${esc(q.a)}`)}`:`<b>Doğrusu: ${esc(q.k==='gap'?q.say:q.a)}</b>${q.x||(q.tr?`Türkçesi: ${esc(q.tr)}.`:'')}${(q.again||0)<2?' Bunu birazdan yeniden soracağım.':''}`);
 show(top_(R.i/R.qs.length,`${R.i+1} / ${R.qs.length}`)+`<div class="body"><div class="ask">${bun(m)}<div class="bub ${A?A.ok?'good':'bad':''}"><small>${q.again?'Bir daha deneyelim. ':''}${TITLE[q.k]}</small>${big?`<div class="big" ${['w2t','gap'].includes(q.k)?'lang="en"':''}><span>${big}</span>${q.k==='w2t'||A?spk(q.say):''}</div>`:''}</div></div>${mid}${lis?`<button class="link" data-a="mute">Şu an dinleyemiyorum</button>`:''}</div>
 ${A||need?`<div class="fb ${A?A.ok?'ok':'no':''}" role="status"><div><p>${msg||''}</p>${A?'<button class="btn" data-a="cont" id="cont">Devam</button>':'<button class="btn" data-a="check" id="check">Kontrol et</button>'}</div></div>`:''}`);
 if(A)$('#cont').focus({preventScroll:true});else if($('#ans'))$('#ans').focus({preventScroll:true})};
const answer=(ok,v='',near=false)=>{const R=run,q=R.qs[R.i];if(R.ans)return;R.ans={ok,v,near};
 if(!q.again){if(ok)R.ok++;else R.miss.push(q)}
 if(ok)point();else if((q.again||0)<2)R.qs.push({...q,again:(q.again||0)+1,o:q.o&&shuf(q.o)});
 if(q.w&&!(ok&&q.again))learn(q.w,ok);save();draw()};
const check=()=>{const R=run,q=R.qs[R.i];if(q.k==='build'){if(!R.sel.length)return toast('Önce kelimelere dokun.');answer(R.sel.map(j=>q.o[j]).join(' ')===q.a)}
 else{const t=norm(R.txt);if(!t)return toast('Önce bir şey yaz.');const a=norm(q.a),d=lev(t,a),other=W.some(w=>norm(w.en)===t);answer(d===0||(d===1&&a.length>4&&!other),'',d===1)}};
const cont=()=>{const R=run;R.i++;R.ans=null;R.sel=[];R.txt='';R.i<R.qs.length?draw():finish()};
const finish=()=>{const R=run,pc=R.ok/R.n,s=pc===1?3:pc>=.85?2:pc>=.7?1:0,i=R.stage;let h,t,btn='';
 if(R.mode==='stage'){const first=!stars(i);if(s){P.stars[i]=Math.max(stars(i),s);
   // Testte çıkmayan kelimeler de tekrar listesine girer
   W.filter(w=>w.s===i&&!P.words[w.id]).forEach(w=>P.words[w.id]=[0,today()+1,Date.now()])}save();
  h=s?`${i+1}. aşama tamam!`:'Az kaldı!';t=`12 sorudan ${R.ok} tanesini ilk seferde bildin. `+(s?first&&i<11?`${i+2}. aşama açıldı.`:i===11&&first?'Bütün bahçeyi topladın!':'':'Geçmek için 9 doğru gerekiyor.');
  btn=(s&&i<11?`<button class="btn" data-a="stage" data-i="${i+1}">${i+2}. aşamaya geç</button>`:`<button class="btn" data-a="start" data-i="${i}">Tekrar dene</button>`)+(s&&s<3?`<button class="btn alt" data-a="start" data-i="${i}">3 çilek için tekrar</button>`:'')}
 else{h=pc>=.7?'Eline sağlık!':'İyi pratik oldu!';t=`${R.n} sorudan ${R.ok} tanesini ilk seferde bildin.`;btn=R.mode==='dict'?'<button class="btn" data-a="game" data-k="dict">Bir tur daha</button>':due().length?'<button class="btn" data-a="review">Tekrara devam</button>':''}
 run={mode:'end'};
 endScreen(h,t,btn,pc>=.7,(R.mode==='stage'?dots(s):''),R.miss.length?`<div class="panel"><h3>Bunlara bir daha bak</h3>${R.miss.map(q=>`<div class="ex">${spk(q.say)}<div><b lang="en">${esc(q.say)}</b><span>${q.x||esc(q.tr||(q.k==='w2t'?q.a:q.p))}</span></div></div>`).join('')}</div>`:'')};
const endScreen=(h,t,btn,good,mid='',extra='')=>show(`<div class="body end">${bun(good?'yay':'happy','hop')}${mid}<h2>${h}</h2><p>${t}</p><div class="row">${btn}<button class="btn alt" data-a="close">Bahçeye dön</button></div>${extra}</div>`);

/* ---------- oyunlar ---------- */
const uniq=(L,n)=>{const e=new Set,t=new Set;return shuf(L).filter(w=>!e.has(w.en)&&!t.has(w.tr)&&e.add(w.en)&&t.add(w.tr)).slice(0,n)};
const game=k=>{clearInterval(tick);({pair,fast,spell,chat:chats,dict})[k]()};
const dict=()=>canHear()?begin('dict',uniq(pool().filter(w=>w.en.length<11),8).map(w=>qWord(w,'dict'))):toast('Bu tarayıcı sesli okumayı desteklemiyor.');
const review=()=>{const L=due().sort((a,b)=>P.words[a.id][0]-P.words[b.id][0]).slice(0,12);if(!L.length)return close();
 begin('review',shuf(L).map(w=>qWord(w,P.words[w.id][0]>1?'type':P.words[w.id][0]?'t2w':'w2t')))};
const pair=()=>{const L=uniq(pool(),6);run={mode:'pair',L,l:shuf(L),r:shuf(L),gone:[],sel:null,t0:Date.now(),bad:0};pdraw()};
const pdraw=(bad)=>{const R=run,cell=(w,s)=>`<button class="opt ${R.gone.includes(w.id)?'gone':''} ${R.sel?.[0]===s&&R.sel[1]===w.id?'sel':''} ${bad?.includes(s+w.id)?'no bad':''}" ${s==='l'?'lang="en"':''} data-a="pr" data-s="${s}" data-id="${w.id}">${s==='l'?w.en:w.tr}</button>`;
 show(top_(R.gone.length/6,'Eşleştir')+`<div class="body"><p>Soldan bir kelime, sağdan karşılığını seç.</p><div class="pairs">${R.l.map((w,i)=>cell(w,'l')+cell(R.r[i],'r')).join('')}</div></div>`)};
const pr=(s,id)=>{const R=run;if(!R.sel||R.sel[0]===s){R.sel=[s,id];return pdraw()}
 const o=R.sel;R.sel=null;if(o[1]===id){R.gone.push(id);point();learn(id,true);save();if(R.gone.length===6){const t=Math.max(1,Math.round((Date.now()-R.t0)/1000)),rec=!P.best.pair||t<P.best.pair;if(rec){P.best.pair=t;save()}run={mode:'end'};return endScreen(rec?'Yeni en iyi süre!':'Hepsi eşleşti!',`${t} saniye sürdü, ${R.bad} yanlış deneme yaptın.`,'<button class="btn" data-a="game" data-k="pair">Bir tur daha</button>',true)}pdraw()}
 else{R.bad++;learn(o[0]==='l'?o[1]:id,false);save();pdraw([o[0]+o[1],s+id])}};
const fast=()=>{run={mode:'fast',end:Date.now()+6e4,ok:0,n:0,miss:{}};fnext();tick=setInterval(()=>{const l=run.end-Date.now();if(l<=0)return fend();const b=$('.top i');if(b){b.style.width=l/600+'%';$('.top b').textContent=Math.ceil(l/1000)+' sn'}},250)};
const fnext=(fx='')=>{const R=run,L=pool(),same=L.filter(w=>w.id!==R.w?.id);R.w=same[Math.random()*same.length|0];R.yes=Math.random()<.5;R.tr=R.yes?R.w.tr:pick(L.filter(w=>w.id!==R.w.id&&w.tr!==R.w.tr&&w.s===R.w.s),1)[0].tr;
 show(top_((R.end-Date.now())/6e4,Math.ceil((R.end-Date.now())/1000)+' sn')+`<div class="body" style="justify-content:center"><div class="panel fast ${fx}"><div class="big" lang="en">${R.w.en}</div><div class="tr">${R.tr}</div></div><div class="opts"><button class="opt" style="text-align:center" data-a="fa" data-v="0">Yanlış</button><button class="opt" style="text-align:center" data-a="fa" data-v="1">Doğru</button></div><p style="text-align:center"><b>${R.ok}</b> doğru</p></div>`)};
const fa=v=>{const R=run,ok=v===R.yes;R.n++;if(ok){R.ok++;point()}else{R.miss[R.w.id]=1;learn(R.w.id,false)}fnext(ok?'good':'bad')};
const fend=()=>{clearInterval(tick);const R=run,rec=R.ok>(P.best.fast||0);if(rec)P.best.fast=R.ok;save();run={mode:'end'};const m=Object.keys(R.miss).map(i=>byId[i]);
 endScreen(rec?'Yeni rekor!':'Süre doldu!',`60 saniyede ${R.n} kelimeden ${R.ok} doğru.`,'<button class="btn" data-a="game" data-k="fast">Bir tur daha</button>',true,'',m.length?`<div class="panel"><h3>Karıştırdıkların</h3>${m.map(w=>`<div class="ex">${spk(w.en)}<div><b lang="en">${w.en}</b><span>${w.tr}</span></div></div>`).join('')}</div>`:'')};
const spell=()=>{run={mode:'spell',L:uniq(pool().filter(w=>/^[a-z]{3,10}$/.test(w.en)),8),i:0,hint:0,clean:0};snew()};
const snew=()=>{const R=run,w=R.L[R.i].en;let o;do o=shuf([...w]);while(o.join('')===w);R.o=o;R.sel=[];R.h=0;R.done=0;sdraw()};
const sdraw=fx=>{const R=run,w=R.L[R.i];show(top_(R.i/8,`${R.i+1} / 8`)+`<div class="body"><div class="ask">${bun(R.done?'yay':fx?'sad':'happy')}<div class="bub ${fx||''}"><small>Harfleri sıraya diz</small><div class="big"><span>${w.tr}</span>${R.done?spk(w.en):''}</div></div></div>
 <div class="tray" style="justify-content:center" aria-label="Kelimen">${R.sel.map((t,j)=>`<button class="tile" data-a="unl" data-i="${j}" ${R.done?'disabled':''}>${R.o[t]}</button>`).join('')}</div>${R.done?'':`<div class="tilesrow">${R.o.map((c,j)=>`<button class="tile ${R.sel.includes(j)?'used':''}" data-a="let" data-i="${j}">${c}</button>`).join('')}</div><button class="link" data-a="hint">Bir harf göster</button>`}</div>${R.done?`<div class="fb ok" role="status"><div><p><b>${w.en}</b>${w.tr}</p><button class="btn" data-a="snext" id="cont">Devam</button></div></div>`:''}`);if(R.done)$('#cont').focus({preventScroll:true})};
const slet=j=>{const R=run;if(R.done||R.sel.includes(j))return;R.sel.push(j);const w=R.L[R.i];if(R.sel.length<w.en.length)return sdraw();
 if(R.sel.map(j=>R.o[j]).join('')===w.en){R.done=1;point();if(!R.h){R.clean++;learn(w.id,true)}save();sdraw('good')}else{R.h=1;R.sel=[];sdraw('bad')}};
const hint=()=>{const R=run,w=R.L[R.i].en;R.h=1;let k=0;while(k<R.sel.length&&R.o[R.sel[k]]===w[k])k++;R.sel.length=k;slet(R.o.findIndex((c,j)=>c===w[k]&&!R.sel.includes(j)))};
const snext=()=>{const R=run;if(++R.i<8)return snew();run={mode:'end'};endScreen('Çorba bitti!',`8 kelimenin ${R.clean} tanesini yardımsız kurdun.`,'<button class="btn" data-a="game" data-k="spell">Bir tur daha</button>',true)};
const chats=()=>{run={mode:'chats'};show(top_(0,'Sohbet')+`<div class="body"><div class="ask">${bun()}<div class="bub"><div class="big">Bugün ne yapalım?</div></div></div><div class="opts one">${CHATS.map((c,i)=>`<button class="opt" data-a="talk" data-i="${i}">${c.t}</button>`).join('')}</div></div>`)};
const talk=i=>{run={mode:'talk',c:i,i:0,ok:0,tried:[]};tnew()};
const tnew=()=>{const R=run;R.o=shuf(CHATS[R.c].n[R.i][2]);R.tried=[];R.done=0;tdraw()};
const tdraw=()=>{const R=run,N=CHATS[R.c].n,cur=N[R.i];
 show(top_(R.i/N.length,`${R.i+1} / ${N.length}`)+`<div class="body"><div class="chat">${N.slice(0,R.i+1).map((n,j)=>`<div class="them"><span lang="en">${n[0]}<small lang="tr">${n[1]}</small></span>${spk(n[0])}</div>${j<R.i||R.done?`<div class="me" lang="en">${n[2][0]}</div>`:''}`).join('')}</div>
 ${R.done?'':`<h3>Sen ne dersin?</h3><div class="opts one">${R.o.map((o,j)=>`<button class="opt ${R.tried.includes(j)?'no':''}" lang="en" data-a="ta" data-i="${j}" ${R.tried.includes(j)?'disabled':''}>${o}</button>`).join('')}</div>`}</div>
 ${R.done?`<div class="fb ok" role="status"><div><p><b>${R.tried.length?'Şimdi oldu!':'Çok doğal!'}</b>${cur[3]}</p>${spk(cur[2][0])}<button class="btn" data-a="tnext" id="cont">Devam</button></div></div>`:R.tried.length?'<div class="fb no" role="status"><div><p><b>Bu cevap buraya uymuyor</b>Bir daha dene.</p></div></div>':''}`);
 if(R.i||R.done)window.scrollTo(0,document.body.scrollHeight);if(R.done)$('#cont').focus({preventScroll:true})};
const ta=j=>{const R=run;if(R.o[j]===CHATS[R.c].n[R.i][2][0]){R.done=1;if(!R.tried.length)R.ok++;point();save()}else R.tried.push(j);tdraw()};
const tnext=()=>{const R=run,n=CHATS[R.c].n.length;if(++R.i<n)return tnew();const x=(R.c+1)%CHATS.length;run={mode:'end'};endScreen('Güzel sohbetti!',`${n} cevabın ${R.ok} tanesi ilk seferde doğruydu.`,`<button class="btn" data-a="talk" data-i="${x}">${CHATS[x].t}</button>`,true)};

/* ---------- olaylar ---------- */
let sure=0;
const act={
 say:b=>say(b.dataset.t,b.dataset.r?+b.dataset.r:.9),close,
 next:()=>STAGES.every((_,i)=>stars(i))?begin('review',uniq(W,12).map((w,i)=>qWord(w,['w2t','t2w','type'][i%3]))):intro(level()),
 stage:b=>{const i=+b.dataset.i;open(i)?intro(i):toast(`Önce ${i}. aşamayı bitir.`)},
 start:b=>begin('stage',test(+b.dataset.i),+b.dataset.i),game:b=>game(b.dataset.k),review,
 opt:b=>{const q=run.qs[run.i],v=q.o[+b.dataset.i];answer(v===q.a,v)},tile:b=>{run.sel.push(+b.dataset.i);draw()},untile:b=>{run.sel.splice(+b.dataset.i,1);draw()},check,cont,
 mute:()=>{const R=run;R.qs=R.qs.map((q,j)=>j<R.i?q:q.k==='listen'?{...q,k:'t2w',p:q.tr}:q.k==='dict'?{...q,k:'type',p:q.tr}:q);draw()},
 pr:b=>pr(b.dataset.s,b.dataset.id),fa:b=>fa(b.dataset.v==='1'),let:b=>slet(+b.dataset.i),unl:b=>{run.sel.splice(+b.dataset.i,1);sdraw()},hint,snext,
 talk:b=>talk(+b.dataset.i),ta:b=>ta(+b.dataset.i),tnext,
 reset:b=>{if(!sure){sure=setTimeout(()=>{sure=0;b.textContent='İlerlemeyi sıfırla'},5000);b.textContent='Emin misin? Silmek için yeniden dokun';return}clearTimeout(sure);sure=0;b.textContent='İlerlemeyi sıfırla';P=blank(Date.now());save();home();toast('Baştan başlıyoruz.')}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled)act[b.dataset.a](b)});
document.addEventListener('input',e=>{if(e.target.id==='ans')run.txt=e.target.value;if(e.target.id==='q')words()});
document.addEventListener('keydown',e=>{if(!run||e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key==='Escape')return close();
 if(e.target.id==='ans'){if(e.key==='Enter'){e.preventDefault();check()}return}
 if(run.mode==='spell'&&!run.done&&/^[a-zıİI]$/i.test(e.key)){const c=norm(e.key),j=run.o.findIndex((x,j)=>x===c&&!run.sel.includes(j));if(j>=0)slet(j);return}
 if(run.mode==='spell'&&!run.done&&e.key==='Backspace'){run.sel.pop();return sdraw()}
 if(run.mode==='fast'&&/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();return fa(e.key==='ArrowRight')}
 if(/^[1-4]$/.test(e.key))play.querySelectorAll('.opts .opt')[e.key-1]?.click()});
const ro=new ResizeObserver(()=>{if(!run)map()});ro.observe($('#asamalar .wrap'));
document.fonts?.ready.then(()=>{if(!run)map()});

const start=d=>{if(isO(d)&&d.run){run=d.run;const m=run.mode;if(run.qs)draw();else if(m==='intro')intro(run.stage);else if(m==='talk')tdraw();else if(m==='chats')chats();else if(m==='spell')sdraw();else if(m==='pair')pdraw();else run=null}
 if(isO(d)&&d.q)$('#q').value=d.q;home();connect()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({run,q:$('#q').value}));
hot?.ready?hot.ready(start):start(hot?.data??{});
}
