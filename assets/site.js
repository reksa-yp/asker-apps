/* Interaksi di browser. Halamannya sendiri sudah jadi dari build.mjs. */
{
const {esc,wa}=R,$=i=>document.getElementById(i),H=$('hero');
let A=[],cur=null,f='Semua';
const rp=n=>'Rp '+n.toLocaleString('id-ID');
const store={get(k){try{return JSON.parse(sessionStorage.getItem(k))}catch(e){return null}},set(k,v){try{sessionStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* parallax: benda jauh bergerak lebih lambat, benda dekat lebih cepat, ikut sedikit gerakan mouse */
const calm=matchMedia('(prefers-reduced-motion:reduce)');let mx=0,my=0,cx=0,cy=0,run=0;
function move(){if(!run&&!calm.matches)run=requestAnimationFrame(tick)}
function tick(){run=0;cx+=(mx-cx)*.09;cy+=(my-cy)*.09;const vh=innerHeight;
 document.querySelectorAll('.pl').forEach(p=>{const r=p.getBoundingClientRect();if(!r.height||r.bottom<-50||r.top>vh+50)return;
  const t=Math.max(-1,Math.min(1,(r.top+r.height/2-vh/2)/vh)),[a,z]=p.children;
  a.style.transform=`translate3d(${cx*-9}px,${t*-70+cy*-7}px,0)`;z.style.transform=`translate3d(${cx*-26}px,${t*72+cy*-16}px,0)`});
 if(Math.abs(mx-cx)+Math.abs(my-cy)>.004)move()}
addEventListener('scroll',move,{passive:true});addEventListener('resize',move);
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;move()}},{passive:true});

/* menu melayang */
const menu=v=>{document.body.classList.toggle('menu',v);$('mb').setAttribute('aria-expanded',v)};
$('mb').onclick=()=>menu(!document.body.classList.contains('menu'));
document.addEventListener('click',e=>{if(!e.target.closest('header'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('menu')){menu(false);$('mb').focus()}});
document.querySelectorAll('header a').forEach(x=>x.addEventListener('click',e=>{menu(false);if(H&&x.getAttribute('href')==='./'&&!e.ctrlKey&&!e.metaKey){e.preventDefault();history.replaceState(null,'',location.pathname);scrollTo({top:0})}}));
function tanda(){document.body.classList.toggle('lift',scrollY>12);let k='';if(H)for(const x of['hero','aplikasi','jasa','faq'])if($(x).getBoundingClientRect().top<innerHeight*.4)k=x;
 document.querySelectorAll('.links [data-s]').forEach(x=>x.dataset.s===k?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current'))}
addEventListener('scroll',tanda,{passive:true});

tanda();move();

/* pemilih aplikasi di halaman dokumen */
if($('pa'))$('pa').onchange=e=>{location.href=new URL(`${e.target.value}/${e.target.dataset.k}/`,document.baseURI)};

/* tombol unduh PinaWash diarahkan ke APK terbaru di GitHub Releases; kalau gagal, tetap memakai tautan di apps.json */
let apk=store.get('asker.apk.pinawash');
const pasangApk=()=>{if(!apk)return;document.querySelectorAll('a[href*="/PinaWash-"]').forEach(x=>x.href=apk);if(H){const c=A.find(a=>a.id==='pinawash');if(c)c.tombol[0][1]=apk}};
const cariApk=()=>{if(apk)return pasangApk();fetch('https://api.github.com/repos/reksa-yp/demo-kasirku/releases?per_page=30').then(r=>r.ok?r.json():[]).then(d=>{
 const f=d.filter(r=>!r.draft).flatMap(r=>r.assets).filter(x=>/^PinaWash-[\d.]+\.apk$/.test(x.name)).sort((x,y)=>x.updated_at<y.updated_at?1:-1)[0];
 if(f&&f.browser_download_url.startsWith('https://github.com/reksa-yp/')){apk=f.browser_download_url;store.set('asker.apk.pinawash',apk);pasangApk()}}).catch(()=>{})};
if(document.querySelector('a[href*="/PinaWash-"]'))cariApk();

/* tautan lama seperti #pinapos atau #pinapos-privasi */
const lawas=()=>{const m=location.hash.replace('#cuciaja','#pinawash').replace('#it-asset','#pinait').match(/^#(pinapos|pinagym|pinawash|pinait|pinaundangan|bellin|lantunin|al-quran|asker)(?:-(ketentuan|privasi|keamanan))?$/);if(m&&(m[2]||m[1]!=='asker'))location.replace(m[1]+'/'+(m[2]?m[2]+'/':''))};
if(H){lawas();addEventListener('hashchange',lawas);

function pick(a,arah=1){if(a===cur)return;cur=a;for(const[k,v]of[['c',a.warna],['t',a.tinta],['a',a.aksen],['d',a.diaksen],['l',R.terang(a.tinta)?a.warna:a.tinta]])document.documentElement.style.setProperty('--'+k,v);
 const old=H.querySelectorAll('.pl');old[old.length-1].insertAdjacentHTML('afterend',R.plate(a.latar,'new'));setTimeout(()=>old.forEach(o=>o.remove()),650);move();
 const st=$('stage'),lama=st.querySelector('.sl:not(.out)'),mundur=arah<0?' rev':'',n=document.createElement('div');
 n.className='sl'+(a.layar.length?'':' two')+' in'+mundur;n.innerHTML=R.slide(a);
 st.querySelectorAll('.out').forEach(o=>o.remove());if(lama){lama.className=lama.className.replace(/ in| rev/g,'')+' out'+mundur;setTimeout(()=>lama.remove(),460)}st.append(n);
 const b0=R.aksi(a)[0];$('hp').innerHTML=`<b>${esc(a.nama)}</b>${esc(a.ringkas)}`;$('hb').textContent=b0[0].startsWith('Unduh')?'Unduh':b0[0];$('hb').href=b0[1];$('hd').href=a.id+'/';const un=a.tombol.slice(1).find(t=>t[0].startsWith('Unduh'));$('hu').hidden=!un;if(un)$('hu').href=un[1];
 document.querySelectorAll('#dock button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===a.id))}
function list(){const q=$('q').value.trim().toLowerCase();
 $('cat').innerHTML=R.tiles(A.filter(a=>(f==='Semua'||a.kelompok===f)&&(a.nama+a.ringkas+a.isi+a.fitur.flat().join()).toLowerCase().includes(q)))||'<p class="none">Tidak ada aplikasi yang cocok. Coba kata lain, atau <a href="#jasa">ceritakan kebutuhan Anda</a>.</p>';
 document.querySelectorAll('#fil button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===f))}

/* kasir contoh */
const G=[['Kopi susu',12000],['Teh botol',5000],['Mi instan',3500],['Roti cokelat',8000],['Air mineral',3500],['Keripik',10000]];let C=[1,0,2,0,0,0],paid=false;
$('gd').innerHTML=G.map((g,i)=>`<button data-i="${i}"><b>${g[0]}</b>${rp(g[1])}</button>`).join('');
function cart(){const t=C.reduce((s,n,i)=>s+n*G[i][1],0);
 $('rl').innerHTML=G.map((g,i)=>C[i]?`<li><span>${C[i]} × ${g[0]}</span><span>${rp(C[i]*g[1])}</span>${paid?'':`<button data-m="${i}" aria-label="Kurangi ${g[0]}">−</button>`}</li>`:'').join('')||'<li>Belum ada barang. Ketuk salah satu.</li>';
 $('rt').textContent=rp(t);$('pay').textContent=paid?'Lunas. Transaksi baru':'Bayar '+rp(t);$('pay').disabled=!t}
$('gd').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(paid){paid=false;C.fill(0)}C[b.dataset.i]++;cart()};
$('rl').onclick=e=>{const b=e.target.closest('button');if(b){const i=b.dataset.m;C[i]--;cart();($('rl').querySelector(`[data-m="${i}"]`)||$('pay')).focus()}};
$('pay').onclick=()=>{if(paid)C.fill(0);paid=!paid;cart()};cart();

/* penyusun pesan */
const U=['Toko','Laundry','Gym','Kantor','Acara','Lainnya'],dr=store.get('asker.pesan')||{};let us=dr.us||'Toko';$('nm').value=dr.nm||'';$('bt').value=dr.bt||'';
$('us').innerHTML=U.map(u=>`<button>${u}</button>`).join('');
function msg(){const n=$('nm').value.trim(),b=$('bt').value.trim();const t=`Halo ASKER${n?`, saya ${n}`:''}.\nSaya butuh aplikasi untuk ${us==='Lainnya'?'usaha saya':us.toLowerCase()}.${b?`\n\nKebutuhannya: ${b}`:''}\n\nBoleh dibantu?`;
 $('bub').textContent=t;$('kirim').href=wa(t);store.set('asker.pesan',{us,nm:$('nm').value,bt:$('bt').value});document.querySelectorAll('#us button').forEach(x=>x.setAttribute('aria-pressed',x.textContent===us))}
$('us').onclick=e=>{if(e.target.tagName==='BUTTON'){us=e.target.textContent;msg()}};$('nm').oninput=$('bt').oninput=msg;msg();


fetch('apps.json').then(r=>r.json()).then(d=>{A=d;cur=A[0];
 /* slide otomatis: garis di bawah ikon aktif terisi 5 detik, lalu pindah ke aplikasi berikutnya */
 const S=A.filter(a=>R.punyaLayar(a)),geser=n=>{const i=S.indexOf(cur),b=S[(i+n+S.length)%S.length];pick(b,n);siap(S[(S.indexOf(b)+1)%S.length])};
 const sm=()=>matchMedia('(max-width:640px)').matches?'m':'d',siap=a=>[...a.layar.slice(0,1),...a.hp.slice(0,2),`bg/${a.latar}-${sm()}1.webp`,`bg/${a.latar}-${sm()}2.webp`].forEach(u=>{new Image().src=u});
 $('dock').onclick=e=>{const b=e.target.closest('button');if(b){const a=S.find(a=>a.id===b.dataset.id);pick(a,S.indexOf(a)-S.indexOf(cur))}};
 $('dock').addEventListener('animationend',e=>{if(e.animationName==='bar')geser(1)});
 const tahan={};const hold=(k,v)=>{tahan[k]=v;H.classList.toggle('hold',Object.values(tahan).some(Boolean))};
 const io=new IntersectionObserver(e=>hold('luar',!e[e.length-1].isIntersecting),{threshold:.35});io.observe($('stage'));
 if(matchMedia('(hover:hover)').matches)for(const x of[$('dock'),$('hb').parentElement]){x.onmouseenter=()=>hold('kursor',true);x.onmouseleave=()=>hold('kursor',false)}
 H.addEventListener('focusin',e=>hold('fokus',e.target.id!=='ps'&&e.target.matches(':focus-visible')));H.addEventListener('focusout',()=>hold('fokus',false));
 $('ps').onclick=()=>{const o=H.classList.toggle('stop');$('ps').setAttribute('aria-label',o?'Jalankan slide otomatis':'Hentikan slide otomatis')};
 let tx=null,ty=0;$('stage').addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
 $('stage').addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(tx!==null&&Math.abs(d)>40&&Math.abs(d)>Math.abs(e.changedTouches[0].clientY-ty))geser(d<0?1:-1);tx=null});
 $('fil').innerHTML=['Semua',...new Set(A.map(a=>a.kelompok))].map(k=>`<button>${esc(k)}</button>`).join('');
 $('fil').onclick=e=>{if(e.target.tagName==='BUTTON'){f=e.target.textContent;list()}};$('q').oninput=list;
 document.querySelectorAll('#fil button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===f));
 siap(S[1]);cariApk()}).catch(()=>H.classList.add('stop'));
}
}
