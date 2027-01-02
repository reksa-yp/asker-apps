/* Membuat semua halaman HTML, sitemap.xml, dan robots.txt.
   Jalankan setelah mengubah apps.json, legal.json, atau isi folder src: node build.mjs */
import {readFileSync as baca,writeFileSync as tulis,mkdirSync,existsSync} from 'node:fs';
import {dirname} from 'node:path';
import './assets/render.js';
import './assets/en.js';

const SITUS='https://asker.hdt-bersama.web.id/';
const {R}=globalThis,{esc}=R;
const {t,h}=R,AI=JSON.parse(baca('apps.json','utf8')),LI=JSON.parse(baca('legal.json','utf8')),EN=JSON.parse(baca('src/en.json','utf8'));
const css=baca('src/site.css','utf8'),logo=JSON.parse(baca('src/logo.json','utf8'));
const hariIni=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Jakarta'});
const lama=existsSync('sitemap.xml')?Object.fromEntries([...baca('sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc><lastmod>(.*?)<\/lastmod>/g)].map(m=>[m[1],m[2]])):{};
const peta=[];
/* terjemahan isi apps.json dan legal.json; teks yang belum ada di src/en.json dilaporkan di akhir */
const TETAP=new Set(['id','ikon','latar','warna','tinta','aksen','diaksen','kategori','layar','hp','versi']),belum=new Set();
const alih=v=>typeof v==='string'?(!v||/^(https?:|[a-z-]+\/)/.test(v)?v:EN[v]??(belum.add(v),v)):Array.isArray(v)?v.map(alih):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,TETAP.has(k)?x:alih(x)])):v;
const AE=alih(AI),LE=alih(LI);
mkdirSync('en',{recursive:true});tulis('en/apps.json',JSON.stringify(AE)+'\n');

for(const bhs of ['id','en']){const en=bhs==='en',A=en?AE:AI,LG=en?LE:LI,L=(a,b)=>en?b:a;R.bahasa(bhs);
const org={'@type':'Organization','@id':SITUS+'#asker',name:'ASKER',url:SITUS,logo:SITUS+'assets/logo.png',
 description:L('Pembuat aplikasi untuk usaha kecil, kantor, dan kebutuhan pribadi di Indonesia.','Maker of apps for small businesses, offices, and personal use in Indonesia.'),areaServed:'ID',sameAs:['https://saweria.co/reksayp'],
 contactPoint:{'@type':'ContactPoint',contactType:'customer service',telephone:'+62-851-7696-8472',availableLanguage:['Indonesian','English']}};

function halaman({jalur,judul,deskripsi,isi,app,gambar='og.jpg',data,kelas='',indeks=true,home=false,pra=''}){
 const asal=jalur;jalur=h(jalur);const url=SITUS+jalur,dasar='../'.repeat(jalur.split('/').length-1);
 /* tautan ke luar situs (unduhan, demo, WhatsApp) dibuka di tab baru */
 const html=`<!DOCTYPE html>
<html lang="${bhs}"${app?` style="${R.warna(app)}"`:''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
${dasar?`<base href="${dasar}">\n`:''}<title>${esc(judul)}</title>
<meta name="description" content="${esc(deskripsi)}">
<meta name="robots" content="${indeks?'index,follow,max-image-preview:large':'noindex,follow'}">
<link rel="canonical" href="${url}">
${indeks?`<link rel="alternate" hreflang="id" href="${SITUS+asal}"><link rel="alternate" hreflang="en" href="${SITUS}en/${asal}"><link rel="alternate" hreflang="x-default" href="${SITUS+asal}">\n`:''}<meta name="theme-color" content="${esc(app?app.warna:'#1a5f3f')}">
<meta property="og:type" content="website"><meta property="og:site_name" content="ASKER"><meta property="og:locale" content="${L('id_ID','en_US')}">
<meta property="og:title" content="${esc(judul)}"><meta property="og:description" content="${esc(deskripsi)}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${SITUS+gambar}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="assets/logo.png">
<link rel="preload" href="font/gabarito.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="font/onest.woff2" as="font" type="font/woff2" crossorigin>
${pra}<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':data}).replace(/</g,'\\u003c')}</script>
<style>
${css}</style>
</head>
<body class="${kelas}">
<header class="field" id="top"><div class="w"><nav class="top" aria-label="${L('Utama','Main')}">
<a class="n" href="${h('./')}" aria-label="${L('ASKER, ke beranda','ASKER, go to home')}">${logo.tanda}${logo.nama}</a>
<div class="links" id="links">${[['./','hero','Beranda','Home'],['./#aplikasi','aplikasi','Aplikasi','Apps'],['./#jasa','jasa','Jasa','Services'],['./#faq','faq','Tanya jawab','FAQ'],['tentang/','tentang','Tentang saya','About me']].map(([p,k,i,e])=>`<a href="${h(p)}" data-s="${k}"${asal===p?' aria-current="page"':''}>${L(i,e)}</a>`).join('')}<a href="${esc(R.wa(L('Halo ASKER, saya mau bertanya soal aplikasi.','Hello ASKER, I have a question about the apps.')))}">WhatsApp</a></div>
<div class="bh" role="group" aria-label="Bahasa / Language"><a href="${asal||'./'}" lang="id" hreflang="id" aria-label="Bahasa Indonesia"${en?'':' aria-current="true"'}>ID</a><a href="en/${asal}" lang="en" hreflang="en" aria-label="English"${en?' aria-current="true"':''}>EN</a></div>
<button id="mb" aria-label="Menu" aria-expanded="false" aria-controls="links"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
</nav></div></header>
<main id="${home?'home':'view'}">
${isi}
</main>
<footer><div class="w"><div class="g"><div><div class="lf">${logo.tanda}${logo.slogan}</div><p>WhatsApp 0851-7696-8472</p></div>
<div class="l"><a href="${h('./#aplikasi')}">${L('Semua aplikasi','All apps')}</a><a href="${h('./#jasa')}">${L('Jasa pembuatan aplikasi','App development')}</a><a href="${h('tentang/')}">${L('Tentang saya','About me')}</a></div>
<div class="l">${Object.keys(R.JD).map(k=>`<a href="${h(`asker/${k}/`)}">${R.jdl(k)}</a>`).join('')}</div></div>
<p class="c">© 2026 ASKER. ${L('Isi layar aplikasi memakai data contoh.','Screenshots show the Indonesian version with sample data.')}</p></div></footer>
${en?'<script src="assets/en.js" defer></script>':''}<script src="assets/render.js" defer></script><script src="assets/site.js" defer></script>${home||isi.includes('id="ulasan"')?'<script src="assets/nilai.js" defer></script>':''}
</body>
</html>
`.replace(/<a (?=[^>]*href="https:)(?![^>]*target=)/g,'<a target="_blank" rel="noopener" ');
 const file=jalur+'index.html',sama=existsSync(file)&&baca(file,'utf8')===html;
 mkdirSync(dirname(file),{recursive:true});if(!sama)tulis(file,html);
 if(indeks)peta.push([url,sama&&lama[url]||hariIni]);
}
const remah=(...x)=>({'@type':'BreadcrumbList',itemListElement:[['ASKER',''],...x].map(([name,p],i)=>({'@type':'ListItem',position:i+1,name,item:SITUS+h(p)}))});

/* beranda */
const p=A[0],isiBeranda={plate:R.plate(p.latar),stage:`<div class="sl">${R.slide(p)}</div>`,hb:esc(R.aksi(p)[0][1]),md:esc(R.minta(p)[1]),dock:R.dock(A),cat:R.tiles(A),dv:R.perangkat(A),dl:R.daftarDok(A)};
const isi=baca(L('src/home.html','src/home.en.html'),'utf8').replace(/\{\{(\w+)(?::(\w+))?\}\}/g,(m,k,n)=>n?R.plate(n):isiBeranda[k]);
halaman({jalur:'',home:true,app:p,judul:L('ASKER: aplikasi kasir, gym, laundry, dan inventaris IT','ASKER: apps for shops, gyms, laundries, and IT inventory'),
 deskripsi:L('Aplikasi kasir UMKM, manajemen gym, laundry, inventaris IT, PDF, bel otomatis, dan undangan digital buatan ASKER. Minta demo lewat WhatsApp.','Apps by ASKER for point of sale, gym management, laundries, IT inventory, PDFs, automatic bells, and digital invitations. Request a demo on WhatsApp.'),isi,
 pra:`<link rel="preload" as="image" href="${esc(p.layar[0])}" fetchpriority="high"><link rel="preload" as="image" href="bg/${p.latar}-d1.webp" media="(min-width:641px)"><link rel="preload" as="image" href="bg/${p.latar}-m1.webp" media="(max-width:640px)">\n`,
 data:[org,{'@type':'WebSite','@id':SITUS+h('')+'#situs',url:SITUS+h(''),name:'ASKER',inLanguage:bhs,publisher:{'@id':SITUS+'#asker'}},
  {'@type':'ItemList',name:L('Aplikasi buatan ASKER','Apps by ASKER'),itemListElement:A.map((a,i)=>({'@type':'ListItem',position:i+1,name:a.nama,url:SITUS+h(a.id+'/')}))}]});

/* aplikasi dan dokumennya */
const JT=L({ketentuan:'Syarat dan ketentuan',privasi:'Kebijakan privasi',keamanan:'Keamanan data'},{ketentuan:'Terms and conditions',privasi:'Privacy policy',keamanan:'Data security'});
const JK=L({ketentuan:n=>`Syarat dan ketentuan ${n}: aturan pemakaian, biaya, dan tanggung jawab pengguna.`,privasi:n=>`Kebijakan privasi ${n}: data yang disimpan, tempat penyimpanannya, dan cara menghapusnya.`,keamanan:n=>`Keamanan data ${n}: perlindungan yang tersedia dan langkah yang perlu dilakukan pengguna.`},{ketentuan:n=>`${n} terms and conditions: rules of use, costs, and user responsibilities.`,privasi:n=>`${n} privacy policy: what data is stored, where it is kept, and how to delete it.`,keamanan:n=>`${n} data security: the protection available and the steps users should take.`});
for(const a of A){const S=a.seo,url=SITUS+h(a.id+'/'),os=[a.jalan.Android&&'Android',a.jalan.Windows&&'Windows',a.jalan.Browser&&'Web'].filter(Boolean).join(', ');
 const gambar=existsSync(`og/${a.id}.jpg`)?`og/${a.id}.jpg`:'og.jpg',data=[org,remah([a.nama,a.id+'/'])];
 if(os)data.push({'@type':'SoftwareApplication','@id':url+'#aplikasi',name:a.nama,url,description:S.deskripsi,applicationCategory:S.kategori,operatingSystem:os,inLanguage:bhs,image:SITUS+gambar,
  screenshot:[...a.layar,...a.hp].map(x=>SITUS+x),featureList:a.fitur.map(x=>x[0]),...(u=>u?{downloadUrl:u[1]}:{})(a.tombol.find(x=>x[0].startsWith(t('Unduh')))),publisher:{'@id':SITUS+'#asker'},...(S.harga===null?{}:{offers:{'@type':'Offer',price:S.harga,priceCurrency:'IDR'}})});
 if(S.tanya.length)data.push({'@type':'FAQPage',mainEntity:S.tanya.map(([q,t])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:t}}))});
 halaman({jalur:a.id+'/',app:a,judul:S.judul,deskripsi:S.deskripsi,isi:R.detail(A,a),gambar,data})}
for(const a of[...A,R.situs])for(const k of Object.keys(R.JD))
 halaman({jalur:`${a.id}/${k}/`,app:a.warna?a:p,kelas:'solid',judul:`${L(`${JT[k]} ${a.nama}`,`${a.nama}: ${JT[k].toLowerCase()}`)}${a===R.situs?'':' | ASKER'}`,deskripsi:JK[k](a.nama),isi:R.dokumen(A,LG,a,k),
  data:[org,remah(...(a===R.situs?[]:[[a.nama,a.id+'/']]),[JT[k],`${a.id}/${k}/`])]});


/* tentang saya */
const BLOG='https://reksayp.blogspot.com/';
halaman({jalur:'tentang/',app:{warna:'#23272b',tinta:'#ffffff',aksen:'#f2b413',diaksen:'#1b1a10'},judul:L('Tentang Reksa Yoga Pratama, pembuat ASKER','About Reksa Yoga Pratama, maker of ASKER'),
 deskripsi:L('Reksa Yoga Pratama, IT Support di Subang, Jawa Barat, dan pembuat aplikasi ASKER. Lihat keahlian dan portofolio lengkapnya.','Reksa Yoga Pratama, IT Support in Subang, West Java, and maker of the ASKER apps. See his skills and full portfolio.'),
 isi:baca(L('src/tentang.html','src/tentang.en.html'),'utf8').replace(/\{\{(\w+)(?::(\w+))?\}\}/g,(m,k,n)=>n?R.plate(n):{logo:logo.tanda,lain:R.lain(A.filter(a=>Object.keys(a.jalan).length)),wa:esc(R.wa(L('Halo Reksa, saya melihat halaman Tentang di situs ASKER.','Hello Reksa, I saw the About page on the ASKER website.')))}[k]),
 data:[org,remah([L('Tentang saya','About me'),'tentang/']),{'@type':'ProfilePage',url:SITUS+h('tentang/'),inLanguage:bhs,mainEntity:{'@type':'Person',name:'Reksa Yoga Pratama',jobTitle:'IT Support',url:BLOG,sameAs:[BLOG]}}]});
}
R.bahasa('id');

/* alamat lama dialihkan ke nama yang baru */
for(const [dari,ke,n,nb] of [['cuciaja','pinawash','CuciAja','PinaWash'],['it-asset','pinait','IT Asset Management','PinaIT']])
 for(const k of ['',...Object.keys(R.JD).map(x=>x+'/')]){const u=SITUS+ke+'/'+k,f=`${dari}/${k}index.html`,t=`${'../'.repeat(k?2:1)}${ke}/${k}`;mkdirSync(dirname(f),{recursive:true});
 tulis(f,`<!DOCTYPE html>\n<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${n} sekarang bernama ${nb}</title><link rel="canonical" href="${u}"><meta http-equiv="refresh" content="0; url=${t}"></head><body><p>${n} sekarang bernama ${nb}. <a href="${t}">Buka halaman yang baru</a>.</p></body></html>\n`)}

tulis('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${peta.map(([u,t])=>`<url><loc>${u}</loc><lastmod>${t}</lastmod></url>`).join('\n')}\n</urlset>\n`);
tulis('robots.txt',`User-agent: *\nAllow: /\nDisallow: /src/\n\nSitemap: ${SITUS}sitemap.xml\n`);
console.log(peta.length,'halaman di sitemap');
const k=[...belum,...R.kurang];if(k.length){console.error(`Belum diterjemahkan (${k.length}):\n- ${k.join('\n- ')}`);process.exitCode=1}
