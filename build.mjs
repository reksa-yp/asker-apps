/* Membuat semua halaman HTML, sitemap.xml, dan robots.txt.
   Jalankan setelah mengubah apps.json, legal.json, atau isi folder src: node build.mjs */
import {readFileSync as baca,writeFileSync as tulis,mkdirSync,existsSync} from 'node:fs';
import {dirname} from 'node:path';
import './assets/render.js';

const SITUS='https://asker.hdt-bersama.web.id/';
const {R}=globalThis,{esc}=R;
const A=JSON.parse(baca('apps.json','utf8')),LG=JSON.parse(baca('legal.json','utf8'));
const css=baca('src/site.css','utf8'),home=baca('src/home.html','utf8'),logo=JSON.parse(baca('src/logo.json','utf8'));
const hariIni=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Jakarta'});
const lama=existsSync('sitemap.xml')?Object.fromEntries([...baca('sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc><lastmod>(.*?)<\/lastmod>/g)].map(m=>[m[1],m[2]])):{};
const peta=[];

const org={'@type':'Organization','@id':SITUS+'#asker',name:'ASKER',url:SITUS,logo:SITUS+'assets/logo.png',
 description:'Pembuat aplikasi untuk usaha kecil, kantor, dan kebutuhan pribadi di Indonesia.',areaServed:'ID',sameAs:['https://saweria.co/reksayp'],
 contactPoint:{'@type':'ContactPoint',contactType:'customer service',telephone:'+62-851-7696-8472',availableLanguage:'Indonesian'}};

function halaman({jalur,judul,deskripsi,isi,app,gambar='og.jpg',data,kelas='',indeks=true,home=false,pra=''}){
 const url=SITUS+jalur,dasar='../'.repeat(jalur.split('/').length-1);
 /* tautan ke luar situs (unduhan, demo, WhatsApp) dibuka di tab baru */
 const html=`<!DOCTYPE html>
<html lang="id"${app?` style="${R.warna(app)}"`:''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
${dasar?`<base href="${dasar}">\n`:''}<title>${esc(judul)}</title>
<meta name="description" content="${esc(deskripsi)}">
<meta name="robots" content="${indeks?'index,follow,max-image-preview:large':'noindex,follow'}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="${esc(app?app.warna:'#1a5f3f')}">
<meta property="og:type" content="website"><meta property="og:site_name" content="ASKER"><meta property="og:locale" content="id_ID">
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
<header class="field" id="top"><div class="w"><nav class="top" aria-label="Utama">
<a class="n" href="./" aria-label="ASKER, ke beranda">${logo.tanda}${logo.nama}</a>
<button id="mb" aria-label="Menu" aria-expanded="false" aria-controls="links"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
<div class="links" id="links"><a href="./" data-s="hero">Beranda</a><a href="./#aplikasi" data-s="aplikasi">Aplikasi</a><a href="./#jasa" data-s="jasa">Jasa</a><a href="./#faq" data-s="faq">Tanya jawab</a><a href="${esc(R.wa('Halo ASKER, saya mau bertanya soal aplikasi.'))}">WhatsApp</a></div>
</nav></div></header>
<main id="${home?'home':'view'}">
${isi}
</main>
<footer><div class="w"><div class="g"><div><div class="lf">${logo.tanda}${logo.slogan}</div><p>WhatsApp 0851-7696-8472</p></div>
<div class="l"><a href="./#aplikasi">Semua aplikasi</a><a href="./#jasa">Jasa pembuatan aplikasi</a></div>
<div class="l"><a href="asker/ketentuan/">Ketentuan</a><a href="asker/privasi/">Privasi</a><a href="asker/keamanan/">Keamanan</a></div></div>
<p class="c">© 2026 ASKER. Isi layar aplikasi memakai data contoh.</p></div></footer>
<script src="assets/render.js" defer></script><script src="assets/site.js" defer></script>
</body>
</html>
`.replace(/<a (?=[^>]*href="https:)(?![^>]*target=)/g,'<a target="_blank" rel="noopener" ');
 const file=jalur+'index.html',sama=existsSync(file)&&baca(file,'utf8')===html;
 mkdirSync(dirname(file),{recursive:true});if(!sama)tulis(file,html);
 if(indeks)peta.push([url,sama&&lama[url]||hariIni]);
}
const remah=(...x)=>({'@type':'BreadcrumbList',itemListElement:[['ASKER',''],...x].map(([name,p],i)=>({'@type':'ListItem',position:i+1,name,item:SITUS+p}))});

/* beranda */
const p=A[0],isiBeranda={plate:R.plate(p.latar),stage:`<div class="sl">${R.slide(p)}</div>`,hb:esc(R.aksi(p)[0][1]),md:esc(R.minta(p)[1]),dock:R.dock(A),cat:R.tiles(A),dv:R.perangkat(A),dl:R.daftarDok(A)};
const isi=home.replace(/\{\{(\w+)(?::(\w+))?\}\}/g,(m,k,n)=>n?R.plate(n):isiBeranda[k]);
halaman({jalur:'',home:true,app:p,judul:'ASKER: aplikasi kasir, gym, laundry, dan inventaris IT',
 deskripsi:'Aplikasi kasir UMKM, manajemen gym, laundry, inventaris IT, bel otomatis, dan undangan digital buatan ASKER. Minta demo lewat WhatsApp.',isi,
 pra:`<link rel="preload" as="image" href="${esc(p.layar[0])}" fetchpriority="high"><link rel="preload" as="image" href="bg/${p.latar}-d1.webp" media="(min-width:641px)"><link rel="preload" as="image" href="bg/${p.latar}-m1.webp" media="(max-width:640px)">\n`,
 data:[org,{'@type':'WebSite','@id':SITUS+'#situs',url:SITUS,name:'ASKER',inLanguage:'id',publisher:{'@id':SITUS+'#asker'}},
  {'@type':'ItemList',name:'Aplikasi buatan ASKER',itemListElement:A.map((a,i)=>({'@type':'ListItem',position:i+1,name:a.nama,url:SITUS+a.id+'/'}))}]});

/* aplikasi dan dokumennya */
const JT={ketentuan:'Syarat dan ketentuan',privasi:'Kebijakan privasi',keamanan:'Keamanan data'};
const JK={ketentuan:n=>`Syarat dan ketentuan ${n}: aturan pemakaian, biaya, dan tanggung jawab pengguna.`,privasi:n=>`Kebijakan privasi ${n}: data yang disimpan, tempat penyimpanannya, dan cara menghapusnya.`,keamanan:n=>`Keamanan data ${n}: perlindungan yang tersedia dan langkah yang perlu dilakukan pengguna.`};
for(const a of A){const S=a.seo,url=SITUS+a.id+'/',os=[a.jalan.Android&&'Android',a.jalan.Windows&&'Windows',a.jalan.Browser&&'Web'].filter(Boolean).join(', ');
 const gambar=existsSync(`og/${a.id}.jpg`)?`og/${a.id}.jpg`:'og.jpg',data=[org,remah([a.nama,a.id+'/'])];
 if(os)data.push({'@type':'SoftwareApplication','@id':url+'#aplikasi',name:a.nama,url,description:S.deskripsi,applicationCategory:S.kategori,operatingSystem:os,inLanguage:'id',image:SITUS+gambar,
  screenshot:[...a.layar,...a.hp].map(x=>SITUS+x),featureList:a.fitur.map(x=>x[0]),...(u=>u?{downloadUrl:u[1]}:{})(a.tombol.find(t=>t[0].startsWith('Unduh'))),publisher:{'@id':SITUS+'#asker'},...(S.harga===null?{}:{offers:{'@type':'Offer',price:S.harga,priceCurrency:'IDR'}})});
 if(S.tanya.length)data.push({'@type':'FAQPage',mainEntity:S.tanya.map(([q,t])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:t}}))});
 halaman({jalur:a.id+'/',app:a,judul:S.judul,deskripsi:S.deskripsi,isi:R.detail(A,a),gambar,data})}
for(const a of[...A,R.situs])for(const k of Object.keys(R.JD))
 halaman({jalur:`${a.id}/${k}/`,app:a.warna?a:p,kelas:'solid',judul:`${JT[k]} ${a.nama}${a===R.situs?'':' | ASKER'}`,deskripsi:JK[k](a.nama),isi:R.dokumen(A,LG,a,k),indeks:a.id!=='al-quran',
  data:[org,remah(...(a===R.situs?[]:[[a.nama,a.id+'/']]),[JT[k],`${a.id}/${k}/`])]});

/* alamat lama dialihkan ke nama yang baru */
for(const [dari,ke,n,nb] of [['cuciaja','pinawash','CuciAja','PinaWash'],['it-asset','pinait','IT Asset Management','PinaIT']])
 for(const k of ['',...Object.keys(R.JD).map(x=>x+'/')]){const u=SITUS+ke+'/'+k,f=`${dari}/${k}index.html`,t=`${'../'.repeat(k?2:1)}${ke}/${k}`;mkdirSync(dirname(f),{recursive:true});
 tulis(f,`<!DOCTYPE html>\n<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${n} sekarang bernama ${nb}</title><link rel="canonical" href="${u}"><meta http-equiv="refresh" content="0; url=${t}"></head><body><p>${n} sekarang bernama ${nb}. <a href="${t}">Buka halaman yang baru</a>.</p></body></html>\n`)}

tulis('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${peta.map(([u,t])=>`<url><loc>${u}</loc><lastmod>${t}</lastmod></url>`).join('\n')}\n</urlset>\n`);
tulis('robots.txt',`User-agent: *\nAllow: /\nDisallow: /src/\n\nSitemap: ${SITUS}sitemap.xml\n`);
console.log(peta.length,'halaman di sitemap');
