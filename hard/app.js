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
const INK='#3b1d14';
// f: 0 zayıf, 1 tam dombili. head: yalnızca kafa
const calf=(m='happy',cls='',f=.5,head=0)=>{const c='c'+uid++,rx=92+f*46,ry=84+f*10,by=292-ry;
 const eye={happy:`<g fill="${INK}"><ellipse cx="116" cy="96" rx="9" ry="12"/><ellipse cx="184" cy="96" rx="9" ry="12"/></g><g fill="#fff"><circle cx="113" cy="91" r="4"/><circle cx="181" cy="91" r="4"/></g><path d="M103 88l-8-5M197 88l8-5" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
 yay:`<path d="M104 99q12-19 24 0M172 99q12-19 24 0" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`,
 sad:`<g fill="${INK}"><ellipse cx="116" cy="99" rx="8" ry="9"/><ellipse cx="184" cy="99" rx="8" ry="9"/></g><path d="M102 86l20-8M198 86l-20-8" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M196 110q9 13 0 17q-9-4 0-17" fill="#6fd0ee"/>`}[m];
 const mouth={happy:`<path d="M134 153q16 12 32 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M152 158q14-4 13-2 4 18-7 18-9 0-6-16z" fill="#e8405a"/>`,
 yay:`<path d="M128 149h44q-3 25-22 25t-22-25z" fill="#7a1a0e"/><path d="M137 166q13-10 26 0-5 8-13 8t-13-8z" fill="#ff7f9b"/>`,
 sad:`<path d="M136 160q14-11 28 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`}[m];
 const body=head?'':`<ellipse cx="150" cy="293" rx="${rx+18}" ry="13" fill="#0003"/>
 <path d="M${150+rx-16} 240q46 0 40-44" fill="none" stroke="#e8c3a0" stroke-width="10" stroke-linecap="round"/><ellipse cx="${150+rx+25}" cy="188" rx="11" ry="17" fill="#8a4b2f"/>
 <clipPath id="${c}b"><ellipse cx="150" cy="${by}" rx="${rx}" ry="${ry}"/></clipPath>
 <g clip-path="url(#${c}b)"><path d="M-40 60h380v260H-40z" fill="#fff"/><path d="M${150-rx-10} 170c40-10 70 10 60 48s-40 50-70 40zM${150+rx-52} 150c40 0 80 30 70 60s-60 30-76 4-20-60 6-64zM${150+rx-70} 262c20-12 50 0 50 20s-60 22-64 8 4-22 14-28z" fill="#8a4b2f"/><path d="M340 60v260H60c130 0 220-60 214-190z" fill="#b4623022"/><ellipse cx="150" cy="${by+26}" rx="${rx*.62}" ry="${ry*.62}" fill="#ffe9da"/><path d="M${150-rx*.4} ${by+34}q${rx*.4} ${10+f*16} ${rx*.8} 0" stroke="#eec3a6" stroke-width="5" fill="none" stroke-linecap="round" opacity="${f>.15?1:0}"/><path d="M146 ${by+56}q4 6 8 0" stroke="#c98a68" stroke-width="5" fill="none" stroke-linecap="round"/></g>
 <g><ellipse cx="${150-rx*.62}" cy="276" rx="31" ry="24" fill="#fff"/><ellipse cx="${150-rx*.62}" cy="279" rx="20" ry="17" fill="#5a2f1e"/><path d="M${150-rx*.62} 264v28" stroke="#fff" stroke-width="4"/><ellipse cx="${150+rx*.62}" cy="276" rx="31" ry="24" fill="#f4dfd0"/><ellipse cx="${150+rx*.62}" cy="279" rx="20" ry="17" fill="#5a2f1e"/><path d="M${150+rx*.62} 264v28" stroke="#f4dfd0" stroke-width="4"/></g>`;
 return `<svg class="bun ${cls}" viewBox="${head?'14 14 272 176':'-32 -26 364 334'}" aria-hidden="true">${body}
 ${head?'':`<path d="M92 176q58 34 116 0" stroke="#c2331f" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M134 196q0-15 16-15t16 15l5 17h-42z" fill="#ffc93c"/><path d="M158 182q8 3 8 14l5 17h-16z" fill="#e09a16"/><circle cx="150" cy="217" r="6" fill="${INK}"/>`}
 <path d="M78 72C52 48 22 56 20 76s30 34 62 22z" fill="#8a4b2f"/><path d="M72 78C54 64 36 66 35 76s18 16 38 12z" fill="#ff9fb0"/>
 <path d="M222 72c26-24 56-16 58 4s-30 34-62 22z" fill="#fff"/><path d="M228 78c18-14 36-12 37-2s-18 16-38 12z" fill="#ff9fb0"/>
 <g transform="rotate(8 262 98)"><path d="M240 84h40v24q0 10-10 10h-20q-10 0-10-10z" fill="#ff7f9b" stroke="${INK}" stroke-width="3"/><text x="260" y="107" text-anchor="middle" font-family="Coiny,sans-serif" font-size="11" fill="${INK}">HARD</text></g>
 <path d="M104 48q-10-22 6-28 14 4 14 26zM196 48q10-22-6-28-14 4-14 26z" fill="#e8c79a"/><path d="M196 48q10-22-6-28 2 14-6 27z" fill="#c99f69"/>
 <clipPath id="${c}"><path d="M150 32c52 0 80 26 80 62 0 12-2 22 0 34 3 34-32 58-80 58s-83-24-80-58c2-12 0-22 0-34 0-36 28-62 80-62z"/></clipPath>
 <g clip-path="url(#${c})"><path d="M50 20h200v180H50z" fill="#fff"/><path d="M50 20h84c12 30 14 60-2 88s-52 34-82 20z" fill="#8a4b2f"/><path d="M250 20v180H120c74-6 112-60 96-160z" fill="#b4623022"/></g>
 <path d="M126 40c2-20 16-26 26-20 8-8 24-2 22 10-6 14-32 20-48 10z" fill="#5a2f1e"/>
 <ellipse cx="150" cy="142" rx="68" ry="40" fill="#ffb3c0"/><path d="M212 126c14 30-16 56-62 56-24 0-44-7-56-18 50 14 104 2 118-38z" fill="#ff93a7"/>
 <g fill="#a33b52"><ellipse cx="124" cy="130" rx="8" ry="10" transform="rotate(14 124 130)"/><ellipse cx="176" cy="130" rx="8" ry="10" transform="rotate(-14 176 130)"/></g>${eye}${mouth}
 ${cls.includes('chick')?`<g transform="translate(150 6)"><ellipse cx="0" cy="4" rx="27" ry="21" fill="#ffd94a"/><path d="M27 4c0 12-12 21-27 21 14-6 20-20 16-37 7 4 11 10 11 16z" fill="#efb41f"/><circle cx="-9" cy="-1" r="3.4" fill="${INK}"/><circle cx="9" cy="-1" r="3.4" fill="${INK}"/><path d="M-6 5h12l-6 7z" fill="#e8622a"/><path d="M-3-16q3-9 6 0" stroke="#efb41f" stroke-width="4" fill="none" stroke-linecap="round"/></g>`:''}</svg>`};
const bun=(m='happy',cls='')=>calf(m,cls,0,1);
const fat=()=>STAGES.reduce((s,_,i)=>s+stars(i),0);
// Şişedeki süt, kaç puan aldığını gösterir
const bottle=(n,s,st)=>{const c='c'+uid++,y=[140,104,72,42][s],off=st==='off';
 return `<svg class="bot ${st==='now'?'wob':''}" viewBox="0 0 90 150" aria-hidden="true"><clipPath id="${c}"><path d="M31 22h28v18c0 12 20 18 20 38v58q0 12-12 12H23q-12 0-12-12V78c0-20 20-26 20-38z"/></clipPath><g clip-path="url(#${c})"><path d="M0 0h90v150H0z" fill="${off?'#e2a598':'#cdeef5'}"/>${s?`<path d="M0 ${y}q22-7 45 0t45 0v110H0z" fill="#fff"/>`:''}<path d="M90 0v150H62V74c0-10-10-18-12-34V0z" fill="#0000001c"/><path d="M21 84v46" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>
 <rect x="27" y="8" width="36" height="17" rx="6" fill="${off?'#8f5a4d':st==='now'?'#ffc93c':'#ff7f9b'}"/><circle cx="46" cy="102" r="25" fill="${off?'#c97f70':st==='now'?'#ffc93c':'#ff7f9b'}"/><text x="46" y="112" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="29" fill="${INK}">${n}</text></svg>`};
const dots=n=>`<span class="dots" role="img" aria-label="3 şişeden ${n}">${[1,2,3].map(i=>`<svg viewBox="0 0 30 50" aria-hidden="true"><path d="M10 8h10v7c0 4 7 6 7 13v14q0 6-6 6H9q-6 0-6-6V28c0-7 7-9 7-13z" fill="${i<=n?'#fff':'#0000'}" stroke="var(--ink)" stroke-width="2.4"/><rect x="8" y="2" width="14" height="7" rx="2.500" fill="#ff7f9b" stroke="var(--ink)" stroke-width="2"/></svg>`).join('')}</span>`;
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
const KEY='dombili1';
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
['chat','Sohbet','İş görüşmesi, doktor, kayıp bavul. Doğal cevabı seç.','#c2331f','<rect x="14" y="8" width="126" height="50" rx="24" fill="#fff"/><path d="M36 50l-8 24 26-18z" fill="#fff"/><text x="77" y="42" text-anchor="middle" font-size="24" fill="#3b1d14" font-family="Coiny,sans-serif">Moo?</text><rect x="112" y="58" width="136" height="50" rx="24" fill="#ffc93c"/><path d="M222 98l10 20-30-14z" fill="#ffc93c"/><text x="180" y="91" text-anchor="middle" font-size="21" fill="#3b1d14" font-family="Coiny,sans-serif">Indeed!</text>'],
['err','Hata avı','Cümledeki yanlış kelimeyi yakala.','#7a3a9a','<rect x="28" y="24" width="170" height="70" rx="18" fill="#fff"/><g fill="#d9c4ea"><rect x="46" y="42" width="44" height="12" rx="6"/><rect x="100" y="42" width="76" height="12" rx="6"/><rect x="46" y="66" width="60" height="12" rx="6"/></g><rect x="118" y="64" width="44" height="16" rx="8" fill="#ff7f9b"/><circle cx="146" cy="68" r="34" fill="#fff5" stroke="#ffc93c" stroke-width="10"/><path d="M172 92l28 24" stroke="#ffc93c" stroke-width="13" stroke-linecap="round"/>'],
['read','Oku ve anla','Kısa ve komik hikâyeler, üç soru.','#2b7a2f','<path d="M130 26C104 10 66 10 36 20v84c30-10 68-10 94 6z" fill="#fff"/><path d="M130 26c26-16 64-16 94-6v84c-30-10-68-10-94 6z" fill="#f3e6d6"/><g stroke="#c9a98c" stroke-width="6" stroke-linecap="round"><path d="M54 40q30-6 58 4M54 58q30-6 58 4M54 76q24-5 40 0"/></g><path d="M160 44c12-14 40-8 40 8s-14 14-14 28-32 12-32-4 0-24 6-32z" fill="#8a4b2f"/>'],
['pair','Eşleştir','İngilizce kelimeyi Türkçesiyle buluştur.','#0f7282','<g transform="rotate(-7 80 60)"><rect x="16" y="18" width="112" height="74" rx="18" fill="#fff"/><text x="72" y="64" text-anchor="middle" font-size="27" fill="#0f7282" font-family="Coiny,sans-serif">calf</text></g><g transform="rotate(6 190 64)"><rect x="134" y="30" width="112" height="74" rx="18" fill="#ffc93c"/><text x="190" y="75" text-anchor="middle" font-size="22" fill="#3b1d14" font-family="Coiny,sans-serif">buzağı</text></g>'],
['fast','Hızlı 60','60 saniye, doğru mu yanlış mı?','#b0480c','<rect x="118" y="0" width="24" height="16" rx="5" fill="#3b1d14"/><circle cx="130" cy="64" r="52" fill="#3b1d14"/><circle cx="130" cy="62" r="42" fill="#fff"/><path d="M130 62V20a42 42 0 0 1 36 63z" fill="#ffc93c"/><path d="M130 62l24-26" stroke="#c2331f" stroke-width="8" stroke-linecap="round"/><circle cx="130" cy="62" r="7" fill="#3b1d14"/>'],
['dict','Cümle dikte','Duyduğun cümlenin tamamını yaz.','#a82a55','<path d="M48 40c0-14 14-22 30-22h40l52-16v96l-52-16H78c-16 0-30-8-30-22z" transform="translate(-6 10)" fill="#ffc93c"/><path d="M164 12v96l-52-16V28z" fill="#e09a16"/><g stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none"><path d="M184 44q12 16 0 32M206 30q24 30 0 60"/></g>']];
const home=()=>{
 const l=level(),all=STAGES.every((_,i)=>stars(i)),d=P.days[today()]||0,s=streak();
 $('#heroBun').innerHTML=calf(d>=GOAL?'yay':'happy','chick wob',fat()/36);
 $('#go').textContent=all?'Karışık tekrar yap':`${l+1}. aşamaya ${l?'geç':'başla'}`;
 $('#stats').innerHTML=`<span>Bugün <b>${d} / ${GOAL}</b> doğru</span><span>Seri <b>${s} gün</b></span><span>Buzağı <b>${40+5*fat()} kilo</b></span>`;
 $('#tiles').innerHTML=GAMES.map(([k,t,p,c,g])=>{const b=k==='pair'&&P.best.pair?`En iyi: ${P.best.pair} saniye`:k==='fast'&&P.best.fast?`Rekor: ${P.best.fast} doğru`:'';
  return `<button data-a="game" data-k="${k}" style="background:${c}"><svg viewBox="0 0 260 120" aria-hidden="true">${g}</svg><span><h3>${t}</h3><small>${p}</small>${b?`<em>${b}</em>`:''}</span></button>`}).join('');
 const n=due().length;
 $('#due').innerHTML=`<b>${n}</b><div>${n?'<h3>kelime bugün tekrar bekliyor</h3>Bildiğin kelime seyrek, zorlandığın kelime sık sorulur.':'<h3>Bugünlük tekrar yok</h3>Aşama bitirdikçe kelimeler buraya düşer ve unutmadan önce sana yeniden sorulur.'}</div><button class="btn" data-a="review" ${n?'':'disabled'}>Tekrar et</button>`;
 words();map()};
const words=()=>{const q=$('#q').value.trim().toLocaleLowerCase('tr'),L=pool().filter(w=>!q||w.en.includes(q)||w.tr.toLocaleLowerCase('tr').includes(q));
 $('#words').innerHTML=L.map(w=>{const b=P.words[w.id]?.[0]||0;return `<div class="word">${spk(w.en)}<div><b lang="en">${w.en}</b><span>${w.tr}</span></div><span class="grow" role="img" aria-label="5 üzerinden ${b} öğrenildi">${[1,2,3,4,5].map(i=>`<i class="${i<=b?'on':''}"></i>`).join('')}</span></div>`}).join('')||'<p>Bu kelime açtığın aşamalarda yok.</p>'};
const map=()=>{const m=$('#map'),w=m.clientWidth;if(!w)return;const n=w<560?3:w<940?4:6,now=level();let h='';
 for(let r=0;r<12;r+=n)h+=`<div class="shelf" style="grid-template-columns:repeat(${n},minmax(0,1fr))">${STAGES.slice(r,r+n).map((S,j)=>{const i=r+j,s=stars(i),st=s?'done':open(i)?'now':'off';
  return `<button data-a="stage" data-i="${i}" aria-label="${i+1}. aşama, ${S.t}, ${S.d}${s?`, 3 üzerinden ${s}`:st==='off'?', kilitli':''}">${bottle(i+1,s,st)}<strong>${S.t}</strong><small>${s?['','Biraz süt','Epey süt','Dolu!'][s]:S.d}</small></button>`}).join('')}</div>`;
 m.innerHTML=h};

/* ---------- ekranlar ---------- */
let run=null,tick=0,scrollY0=0;
const play=$('#play');
const show=html=>{if(play.hidden){scrollY0=scrollY;$('#home').hidden=true;play.hidden=false}play.innerHTML=html;window.scrollTo({top:0,behavior:'instant'})};
const close=()=>{clearInterval(tick);run=null;++sayN;synth?.cancel();T?.stop?.();play.hidden=true;play.innerHTML='';$('#home').hidden=false;home();window.scrollTo({top:scrollY0,behavior:'instant'})};
const top_=(f,t='')=>`<div class="top"><button class="x" data-a="close" aria-label="Kapat ve çiftliğe dön">${X}</button><div class="bar"><i style="width:${Math.round(f*100)}%"></i></div>${t?`<b>${t}</b>`:''}</div>`;
let tt=0;const toast=t=>{const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,2600)};

const intro=i=>{const S=STAGES[i];run={mode:'intro',stage:i};
 show(top_(0,`${i+1}. aşama`)+`<div class="body"><div class="ask">${bun()}<div class="bub"><small>${S.d}</small><h2>${S.t}</h2></div></div>
 <div class="panel"><h3>Kısaca</h3><p>${S.tip}</p>${S.e.map(([e,t])=>`<div class="ex">${spk(e)}<div><b lang="en">${e}</b><span>${t}</span></div></div>`).join('')}</div>
 <h3>Bu aşamanın kelimeleri</h3><div class="words" style="margin:0">${W.filter(w=>w.s===i).map(w=>`<div class="word">${spk(w.en)}<div><b lang="en">${w.en}</b><span>${w.tr}</span></div></div>`).join('')}</div></div>
 <div class="fb"><div><p>14 soru. Geçmek için 10 doğru yeter.</p><button class="btn" data-a="start" data-i="${i}">Teste başla</button></div></div>`)};

/* sorular: k türü, a cevap, o şıklar, w kelime kimliği */
const near=(w,f)=>{const L=pool().concat(W.filter(x=>x.s===w.s)).filter(x=>x.id!==w.id&&x[f]!==w[f]);const same=[...new Set(L.filter(x=>x.s===w.s))];return pick(same,3).map(x=>x[f])};
const qWord=(w,k)=>k==='type'||k==='dict'?{k,p:k==='type'?w.tr:'',a:w.en,say:w.en,tr:w.tr,w:w.id}
 :k==='w2t'?{k,p:w.en,a:w.tr,o:shuf([w.tr,...near(w,'tr')]),say:w.en,w:w.id}
 :{k,p:w.tr,a:w.en,o:shuf([w.en,...near(w,'en')]),say:w.en,tr:w.tr,w:w.id};
const qGap=([p,o,x])=>{const L=o.split('|');return{k:'gap',p,a:L[0],o:shuf(L),x,say:p.replace('___',L[0])}};
const qBuild=([e,t,x])=>({k:'build',p:t,a:e,o:shuf([...e.split(' '),x]),say:e});
const qErr=([p,a,x])=>{const o=p.split(' '),bad=o.findIndex(t=>t[0]==='*');o[bad]=o[bad].slice(1);return{k:'err',p:'',t:o,bad,a,x,say:a}};
const test=i=>{const S=STAGES[i],w=pick(W.filter(w=>w.s===i),5),g=pick(S.g,5).map(qGap),b=pick(S.b,2).map(qBuild),h=pick(S.h,2).map(qErr);
 return[qWord(w[0],'w2t'),g[0],qWord(w[1],'t2w'),h[0],g[1],b[0],qWord(w[2],'type'),g[2],qWord(w[3],canHear()?'listen':'w2t'),g[3],h[1],b[1],g[4],qWord(w[4],'type')]};
const begin=(mode,qs,stage=-1)=>{run={mode,stage,qs,n:qs.length,i:0,ok:0,miss:[],ans:null,sel:[],txt:''};draw()};

const norm=s=>s.trim().replace(/İ/g,'i').toLowerCase().replace(/ı/g,'i').replace(/[’‘`]/g,"'").replace(/[.!?,]/g,'').replace(/\s+/g,' ');
const lev=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return p[b.length]};
const TITLE={w2t:'Bu kelime ne demek?',t2w:'İngilizcesi hangisi?',listen:'Dinle, hangisini duydun?',gap:'Boşluğa hangisi gelir?',build:'Kelimeleri sıraya diz',type:'İngilizcesini yaz',dict:'Duyduğun cümleyi yaz',err:'Hatalı kelimeyi bul ve dokun',read:'Metne göre cevapla'};
const draw=()=>{const R=run,q=R.qs[R.i],A=R.ans,m=A?A.ok?'yay':'sad':'happy';
 let big=q.k==='gap'?esc(q.p).replace('___',`<span class="gap">${A?esc(q.a):'&nbsp;'}</span>`):esc(q.p),mid='';
 if(q.k==='listen'||q.k==='dict')big=A?esc(q.a)+(q.tr?` = ${esc(q.tr)}`:''):'';
 if(q.k==='listen'||q.k==='dict')mid+=`<div class="listen">${spk(q.say)}${spk(q.say,'slow','.6').replace('class="say slow"','class="say slow" style="width:64px;height:64px;font-size:0"')}<span>Büyük düğme normal, küçük düğme yavaş okur.</span></div>`;
 if(q.k==='err'){if(A)big=esc(q.a);mid+=`<div class="toks" lang="en">${q.t.map((w,j)=>`<button class="tile ${A?j===q.bad?'no':j===A.v?'was':'':''}" data-a="tok" data-i="${j}" ${A?'disabled':''}>${esc(w)}</button>`).join('')}</div>`}
 else if(q.k==='build'){mid+=`<div class="tray" aria-label="Cümlen">${R.sel.map((t,j)=>`<button class="tile" lang="en" data-a="untile" data-i="${j}" ${A?'disabled':''}>${esc(q.o[t])}</button>`).join('')}</div>${A?'':`<div class="tilesrow">${q.o.map((w,j)=>`<button class="tile ${R.sel.includes(j)?'used':''}" lang="en" data-a="tile" data-i="${j}">${esc(w)}</button>`).join('')}</div>`}`}
 else if(q.k==='type'||q.k==='dict')mid+=`<input class="type" id="ans" lang="en" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" aria-label="Cevabın" placeholder="${q.k==='type'?q.a.split(' ').map(x=>x[0]+'_'.repeat(x.length-1)).join(' '):'Cümleyi buraya yaz'}" value="${esc(R.txt)}" ${A?'disabled':''}>`;
 else mid+=`<div class="opts ${q.o.some(x=>x.length>17)?'one':''}">${q.o.map((o,j)=>`<button class="opt ${A?o===q.a?'ok':o===A.v?'no':'':''}" ${q.k==='w2t'?'':'lang="en"'} data-a="opt" data-i="${j}" ${A?'disabled':''}>${esc(o)}</button>`).join('')}</div>`;
 const need=!A&&['build','type','dict'].includes(q.k),lis=!A&&['listen','dict'].includes(q.k);
 const msg=A&&(A.ok?`<b>${A.near?'Neredeyse! Yazımına dikkat':['Möö-kemmel!','Süt gibi cevap!','Dombilice doğru!','Harika!'][R.i%4]}</b>${A.near?`Doğru yazılışı: <strong lang="en">${esc(q.a)}</strong>`:q.x||(q.k==='build'?esc(q.a):q.tr?`${esc(q.a)}: ${esc(q.tr)}`:`${esc(q.p)}: ${esc(q.a)}`)}`:`<b>Möö, olmadı. Doğrusu: ${esc(q.k==='gap'?q.say:q.a)}</b>${q.x||(q.tr?`Türkçesi: ${esc(q.tr)}.`:'')}${(q.again||0)<2?' Bunu birazdan yeniden soracağım.':''}`);
 show(top_(R.i/R.qs.length,`${R.i+1} / ${R.qs.length}`)+`<div class="body">${q.k==='read'?`<div class="panel text"><h3><span lang="en">${READS[q.r].t}</span>${spk(READS[q.r].x)}</h3><p lang="en">${esc(READS[q.r].x)}</p></div>`:''}<div class="ask">${bun(m)}<div class="bub ${A?A.ok?'good':'bad':''}"><small>${q.again?'Bir daha deneyelim. ':''}${TITLE[q.k]}</small>${big?`<div class="big" ${['w2t','gap','read'].includes(q.k)?'lang="en"':''}><span>${big}</span>${q.say&&(q.k==='w2t'||A)?spk(q.say):''}</div>`:''}</div></div>${mid}${lis?`<button class="link" data-a="mute">Şu an dinleyemiyorum</button>`:''}</div>
 ${A||need?`<div class="fb ${A?A.ok?'ok':'no':''}" role="status"><div><p>${msg||''}</p>${A?'<button class="btn" data-a="cont" id="cont">Devam</button>':'<button class="btn" data-a="check" id="check">Kontrol et</button>'}</div></div>`:''}`);
 if(A)$('#cont').focus({preventScroll:true});else if($('#ans'))$('#ans').focus({preventScroll:true})};
const answer=(ok,v='',near=false)=>{const R=run,q=R.qs[R.i];if(R.ans)return;R.ans={ok,v,near};
 if(!q.again){if(ok)R.ok++;else R.miss.push(q)}
 if(ok)point();else if((q.again||0)<2)R.qs.push({...q,again:(q.again||0)+1,o:q.o&&shuf(q.o)});
 if(q.w&&!(ok&&q.again))learn(q.w,ok);save();draw()};
const full=s=>norm(s).replace(/can't|cannot/g,'can not').replace(/won't/g,'will not').replace(/n't\b/g,' not');
const check=()=>{const R=run,q=R.qs[R.i];if(q.k==='dict'){const t=full(R.txt);if(!t)return toast('Önce bir şey yaz.');const d=lev(t,full(q.a));answer(d<3,'',d>0)}
 else if(q.k==='build'){if(!R.sel.length)return toast('Önce kelimelere dokun.');answer(R.sel.map(j=>q.o[j]).join(' ')===q.a)}
 else{const t=norm(R.txt);if(!t)return toast('Önce bir şey yaz.');const a=norm(q.a),d=lev(t,a),other=W.some(w=>norm(w.en)===t);answer(d===0||(d===1&&a.length>4&&!other),'',d===1)}};
const cont=()=>{const R=run;R.i++;R.ans=null;R.sel=[];R.txt='';R.i<R.qs.length?draw():finish()};
const finish=()=>{const R=run,pc=R.ok/R.n,s=pc===1?3:pc>=.85?2:pc>=.7?1:0,i=R.stage;let h,t,btn='';
 if(R.mode==='stage'){const first=!stars(i),kg=5*Math.max(0,s-stars(i));if(s){P.stars[i]=Math.max(stars(i),s);
   // Testte çıkmayan kelimeler de tekrar listesine girer
   W.filter(w=>w.s===i&&!P.words[w.id]).forEach(w=>P.words[w.id]=[0,today()+1,Date.now()])}save();
  h=s?`${i+1}. aşama tamam!`:'Az kaldı!';t=`14 sorudan ${R.ok} tanesini ilk seferde bildin. `+(kg?`Buzağı ${kg} kilo aldı! `:'')+(s?first&&i<11?`${i+2}. aşama açıldı.`:i===11&&first?'Bütün sütler bitti, buzağı tam dombili!':'':'Geçmek için 10 doğru gerekiyor. Buzağı aç kaldı.');
  btn=(s&&i<11?`<button class="btn" data-a="stage" data-i="${i+1}">${i+2}. aşamaya geç</button>`:`<button class="btn" data-a="start" data-i="${i}">Tekrar dene</button>`)+(s&&s<3?`<button class="btn alt" data-a="start" data-i="${i}">Şişeyi doldur</button>`:'')}
 else{h=pc>=.7?'Eline sağlık!':'İyi pratik oldu!';t=`${R.n} sorudan ${R.ok} tanesini ilk seferde bildin.`;btn=['dict','err','read'].includes(R.mode)?`<button class="btn" data-a="game" data-k="${R.mode}">${R.mode==='read'?'Başka hikâye':'Bir tur daha'}</button>`:due().length?'<button class="btn" data-a="review">Tekrara devam</button>':''}
 run={mode:'end'};
 endScreen(h,t,btn,pc>=.7,(R.mode==='stage'?dots(s):''),R.miss.length?`<div class="panel"><h3>Bunlara bir daha bak</h3>${R.miss.map(q=>`<div class="ex">${q.say?spk(q.say):''}<div><b lang="en">${esc(q.say||q.p)}</b><span>${q.x||esc(q.tr||(q.k==='w2t'?q.a:q.p))}</span></div></div>`).join('')}</div>`:'')};
const endScreen=(h,t,btn,good,mid='',extra='')=>show(`<div class="body end">${calf(good?'yay':'happy','wob',fat()/36)}${mid}<h2>${h}</h2><p>${t}</p><div class="row">${btn}<button class="btn alt" data-a="close">Çiftliğe dön</button></div>${extra}</div>`);

/* ---------- oyunlar ---------- */
const uniq=(L,n)=>{const e=new Set,t=new Set;return shuf(L).filter(w=>!e.has(w.en)&&!t.has(w.tr)&&e.add(w.en)&&t.add(w.tr)).slice(0,n)};
const game=k=>{clearInterval(tick);({pair,fast,read:reads,err,chat:chats,dict})[k]()};
const from=k=>STAGES.flatMap((S,i)=>open(i)?S[k]:[]);
const dict=()=>canHear()?begin('dict',pick(from('b'),6).map(([a,tr])=>({k:'dict',p:'',a,tr,say:a}))):toast('Bu tarayıcı sesli okumayı desteklemiyor.');
const err=()=>begin('err',pick(from('h'),8).map(qErr));
const list=(t,q,o,act)=>show(top_(0,t)+`<div class="body"><div class="ask">${bun()}<div class="bub"><div class="big">${q}</div></div></div><div class="opts one">${o.map((x,i)=>`<button class="opt" data-a="${act}" data-i="${i}">${x}</button>`).join('')}</div></div>`);
const reads=()=>{run={mode:'reads'};list('Oku ve anla','Hangi hikâyeyi okuyalım?',READS.map(r=>`<span lang="en">${r.t}</span><br><small style="font-weight:600;font-size:16px">${r.s}</small>`),'tale')};
const tale=r=>begin('read',READS[r].q.map(([p,o,x])=>{const L=o.split('|');return{k:'read',r,p,a:L[0],o:shuf(L),x}}));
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
const chats=()=>{run={mode:'chats'};list('Sohbet','Nerede konuşalım?',CHATS.map(c=>c.t),'talk')};
const talk=i=>{run={mode:'talk',c:i,i:0,ok:0,tried:[]};tnew()};
const tnew=()=>{const R=run;R.o=shuf(CHATS[R.c].n[R.i][2]);R.tried=[];R.done=0;tdraw()};
const tdraw=()=>{const R=run,N=CHATS[R.c].n,cur=N[R.i];
 show(top_(R.i/N.length,`${R.i+1} / ${N.length}`)+`<div class="body"><div class="chat">${N.slice(0,R.i+1).map((n,j)=>`<div class="them"><span lang="en">${n[0]}<small lang="tr">${n[1]}</small></span>${spk(n[0])}</div>${j<R.i||R.done?`<div class="me" lang="en">${n[2][0]}</div>`:''}`).join('')}</div>
 ${R.done?'':`<h3>Sen ne dersin?</h3><div class="opts one">${R.o.map((o,j)=>`<button class="opt ${R.tried.includes(j)?'no':''}" lang="en" data-a="ta" data-i="${j}" ${R.tried.includes(j)?'disabled':''}>${o}</button>`).join('')}</div>`}</div>
 ${R.done?`<div class="fb ok" role="status"><div><p><b>${R.tried.length?'Şimdi oldu!':'Tam bir İngiliz buzağısı gibi!'}</b>${cur[3]}</p>${spk(cur[2][0])}<button class="btn" data-a="tnext" id="cont">Devam</button></div></div>`:R.tried.length?'<div class="fb no" role="status"><div><p><b>Bu cevap buraya uymuyor</b>Bir daha dene.</p></div></div>':''}`);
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
 mute:()=>{const R=run;R.qs=R.qs.map((q,j)=>j<R.i?q:q.k==='listen'?{...q,k:'t2w',p:q.tr}:q.k==='dict'?{...q,k:'build',p:q.tr,o:shuf(q.a.split(' '))}:q);draw()},
 pr:b=>pr(b.dataset.s,b.dataset.id),fa:b=>fa(b.dataset.v==='1'),tok:b=>{const j=+b.dataset.i;answer(j===run.qs[run.i].bad,j)},tale:b=>tale(+b.dataset.i),
 talk:b=>talk(+b.dataset.i),ta:b=>ta(+b.dataset.i),tnext,
 reset:b=>{if(!sure){sure=setTimeout(()=>{sure=0;b.textContent='İlerlemeyi sıfırla'},5000);b.textContent='Emin misin? Silmek için yeniden dokun';return}clearTimeout(sure);sure=0;b.textContent='İlerlemeyi sıfırla';P=blank(Date.now());save();home();toast('Baştan başlıyoruz.')}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled)act[b.dataset.a](b)});
document.addEventListener('input',e=>{if(e.target.id==='ans')run.txt=e.target.value;if(e.target.id==='q')words()});
document.addEventListener('keydown',e=>{if(!run||e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key==='Escape')return close();
 if(e.target.id==='ans'){if(e.key==='Enter'){e.preventDefault();check()}return}
 if(run.mode==='fast'&&/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();return fa(e.key==='ArrowRight')}
 if(/^[1-4]$/.test(e.key))play.querySelectorAll('.opts .opt')[e.key-1]?.click()});
const ro=new ResizeObserver(()=>{if(!run)map()});ro.observe($('#asamalar .wrap'));
document.fonts?.ready.then(()=>{if(!run)map()});

const start=d=>{if(isO(d)&&d.run){run=d.run;const m=run.mode;if(run.qs)draw();else if(m==='intro')intro(run.stage);else if(m==='talk')tdraw();else if(m==='chats')chats();else if(m==='reads')reads();else if(m==='pair')pdraw();else run=null}
 if(isO(d)&&d.q)$('#q').value=d.q;home();connect()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({run,q:$('#q').value}));
hot?.ready?hot.ready(start):start(hot?.data??{});
}
