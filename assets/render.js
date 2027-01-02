/* Potongan HTML yang dipakai bersama: build.mjs (membuat halaman) dan site.js (di browser). */
globalThis.R = (() => {
/* bahasa: teks asli Indonesia, terjemahannya di assets/en.js (KAMUS). Halaman Inggris ada di folder en/ */
let en=typeof document!=='undefined'&&document.documentElement.lang==='en';
const kurang=new Set();
const t=(s,v)=>{let r=s;if(en){r=(globalThis.KAMUS||{})[s];if(r===undefined){kurang.add(s);r=s}}return v?r.replace(/\{(\w+)\}/g,(m,k)=>v[k]):r};
const h=p=>!en?p:p.startsWith('./')?'en/'+p.slice(2):'en/'+p;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const wa=t=>'https://wa.me/6285176968472?text='+encodeURIComponent(t);
/* warna garis logo: latar tema kalau tulisannya terang, warna tulisan kalau tulisannya gelap */
const terang=h=>{const n=parseInt(h.slice(1),16);return(n>>16)*.3+(n>>8&255)*.59+(n&255)*.11>140};
const warna=a=>`--c:${esc(a.warna)};--t:${esc(a.tinta)};--l:${esc(terang(a.tinta)?a.warna:a.tinta)};--a:${esc(a.aksen)};--d:${esc(a.diaksen)}`;
const vars=a=>`--d1:url(bg/${esc(a.latar)}-d1.webp);${warna(a)}`;
const lv=n=>['d1','d2','m1','m2'].map(k=>`--${k}:url(bg/${esc(n)}-${k}.webp)`).join(';');
const plate=(n,c='')=>`<div class="pl ${c}" style="${lv(n)}" aria-hidden="true"><i class="a"></i><i class="z"></i></div>`;
const minta=a=>[t('Minta demo'),wa(t('Halo ASKER, saya ingin mencoba demo {n}.\n\nNama: \nNama usaha: \nKota: \n\nBoleh minta link demonya?',{n:a.nama}))];
const aksi=a=>[...a.tombol,...(a.demo?[minta(a)]:[])];
const punyaLayar=a=>a.layar.length||a.hp.length;

/* halaman depan */
const slide=a=>(a.layar[0]?`<img class="ds" src="${esc(a.layar[0])}" alt="${esc(t('Tampilan {n} di komputer',{n:a.nama}))}">`:'')+(a.layar[0]?a.hp.slice(0,1):a.hp).map(h=>`<img class="ph" src="${esc(h)}" alt="${esc(t('Tampilan {n} di HP',{n:a.nama}))}">`).join('');
const dock=A=>A.filter(punyaLayar).map((a,i)=>`<button data-id="${esc(a.id)}" aria-pressed="${!i}"><img src="${esc(a.ikon)}" width="38" height="38" alt=""><span>${esc(a.nama)}</span></button>`).join('');
const tiles=r=>r.map(a=>{const alt=`${esc(a.nama)}, ${esc(a.ringkas.charAt(0).toLowerCase()+a.ringkas.slice(1))}`;
 return `<article class="tile" style="${vars(a)}"><div class="m"><img src="${esc(a.ikon)}" width="42" height="42" alt=""><div><h3><a href="${h(esc(a.id))}/">${esc(a.nama)}</a></h3><p>${esc(a.ringkas)}</p><span class="pr">${esc(a.harga.split(', ')[0])}</span><span class="mt" data-mt="${esc(a.id)}"></span></div></div>${
 a.layar[0]?`<img class="s d" loading="lazy" src="${esc(a.layar[0])}" alt="${alt}">`:a.hp.map((h,i)=>`<img class="s h ${i?'r':'k'}" loading="lazy" src="${esc(h)}" alt="${alt}">`).join('')}</article>`}).join('');
const ok=()=>'<i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5 9-11"/></svg></i><span style="position:absolute;clip-path:inset(50%)">'+t('Ya')+'</span>';
const perangkat=A=>A.filter(a=>Object.keys(a.jalan).length).map(a=>`<tr style="${vars(a)}"><th scope="row"><a href="${h(esc(a.id))}/"><img src="${esc(a.ikon)}" width="30" height="30" alt="">${esc(a.nama)}</a></th>${['Browser','Android','Windows','Tanpa internet'].map(k=>`<td>${a.jalan[k]?ok():`<span class="no">${t('Tidak')}</span>`}</td>`).join('')}</tr>`).join('');

/* dokumen */
const JD={ketentuan:'Ketentuan',privasi:'Privasi',keamanan:'Keamanan'};
const jdl=k=>t(JD[k]);
const situs={id:'asker',get nama(){return t('Situs ASKER')}};
const lk=a=>`<div class="lk">${Object.keys(JD).map(k=>`<a href="${h(esc(a.id))}/${k}/">${jdl(k)}</a>`).join('')}</div>`;
const daftarDok=A=>A.map(a=>`<article><h3><img src="${esc(a.ikon)}" width="34" height="34" loading="lazy" alt="">${esc(a.nama)}</h3>${lk(a)}</article>`).join('');
const dokumen=(A,LG,a,k)=>`<section class="w lgw"><a class="back" href="${h(a.id==='asker'?'./#dokumen':esc(a.id)+'/')}">${a.id==='asker'?t('Kembali ke daftar dokumen'):t('Kembali ke {n}',{n:esc(a.nama)})}</a>
<div class="lgg"><aside><label for="pa">${t('Aplikasi')}</label><select id="pa" data-k="${k}">${[...A,situs].map(x=>`<option value="${esc(x.id)}"${x.id===a.id?' selected':''}>${esc(x.nama)}</option>`).join('')}</select>
<nav aria-label="${t('Jenis dokumen')}">${Object.keys(JD).map(x=>`<a href="${h(esc(a.id))}/${x}/"${x===k?' aria-current="page"':''}>${jdl(x)}</a>`).join('')}</nav></aside>
<article><h1>${t(JD[k]+' {n}',{n:esc(a.nama)})}</h1><p class="tg">${t(['pinapdf','al-quran'].includes(a.id)||k==='privasi'&&['bellin','lantunin','pinait','pinawash'].includes(a.id)||a.id==='asker'&&k!=='keamanan'?'Diperbarui 2 Januari 2027':['pinagym','pinait'].includes(a.id)&&k==='ketentuan'?'Diperbarui 1 Januari 2027':'Diperbarui 31 Desember 2026')}</p>${en?`<p class="tg">${t('Catatan terjemahan')}</p>`:''}${LG[a.id][k].map(x=>`<h2>${esc(x[0])}</h2><p>${esc(x[1])}</p>`).join('')}
${k==='keamanan'?`<h2>${t('Melaporkan celah keamanan')}</h2><p>${t('Jika Anda menemukan celah, beri tahu ASKER lewat kontak di bawah sebelum menyebarkannya. Sertakan langkah untuk mengulangnya.')}</p>`:`<h2>${t('Perubahan')}</h2><p>${t('Jika isinya berubah, versi terbaru dipasang di halaman ini dengan tanggal yang baru.')}</p>`}
<h2>${t('Kontak')}</h2><p>WhatsApp <a href="${esc(wa(t('Halo ASKER, saya mau bertanya soal '+JD[k].toLowerCase()+' {n}.',{n:a.nama})))}">0851-7696-8472</a></p></article></div></section>`;

/* halaman aplikasi */
const paket=a=>{const P=a.paket;return P?`<div class="pk" id="paket"><h2>${esc(P.judul)}</h2>${P.pengantar?`<p class="nt">${esc(P.pengantar)}</p>`:''}<div class="pg">${P.daftar.map(p=>`<article${p.saran?' class="on"':''}><h3>${esc(p.nama)}${p.saran?`<span>${t('Disarankan')}</span>`:''}</h3><b>${esc(p.harga)}</b><ul>${p.isi.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><a class="b ${p.saran?'b1':'bk'}" href="${esc(wa(t('Halo ASKER, saya tertarik dengan {n} paket {p}. Boleh minta info lebih lanjut?',{n:a.nama,p:p.nama})))}">${t('Tanya paket {p}',{p:esc(p.nama)})}</a></article>`).join('')}</div>
<h3>${t('Tambahan (opsional)')}</h3><dl>${P.tambahan.map(x=>`<div><dt>${esc(x[0])}</dt><dd>${esc(x[1])}</dd></div>`).join('')}</dl>${P.catatan.map(x=>`<p class="nt">${esc(x)}</p>`).join('')}${P.tautan?`<p class="nt"><a href="${h(esc(P.tautan[1]))}">${esc(P.tautan[0])}</a></p>`:''}</div>
`:''};
/* perubahan tiap versi: yang terbaru terbuka, versi sebelumnya dilipat */
const baru=a=>{const B=a.baru;if(!B)return'';const isi=b=>`<p class="nt">${esc(b.tanggal)}</p><ul>${b.isi.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
 return `<div class="nw" id="baru"><h2>${t('Yang baru di versi {v}',{v:esc(B[0].versi)})}</h2>${isi(B[0])}${B.slice(1).map(b=>`<details><summary>${t('Versi {v}',{v:esc(b.versi)})}</summary>${isi(b)}</details>`).join('')}${a.rilis?`<p class="nt"><a href="${esc(a.rilis)}">${t('Semua versi di GitHub')}</a></p>`:''}</div>
`};
const lain=A=>A.map(x=>`<a href="${h(esc(x.id))}/"><img src="${esc(x.ikon)}" width="32" height="32" loading="lazy" alt="">${esc(x.nama)}</a>`).join('');
const detail=(A,a)=>{const b=aksi(a),S=a.seo;
 const imgs=[...a.layar.map((s,i)=>[s,t('Tampilan {n} di komputer',{n:a.nama})+(i?' '+(i+1):'')]),...a.hp.map((s,i)=>[s,t('Tampilan {n} di HP',{n:a.nama})+(i?' '+(i+1):'')])].map(([s,t])=>`<img src="${esc(s)}" alt="${esc(t)}">`).join('');
 return `<section class="field dt px">${plate(a.latar)}<div class="w"><a class="back" href="${h('./#aplikasi')}">${t('Kembali ke semua aplikasi')}</a><div class="g"><div><img class="ic" src="${esc(a.ikon)}" width="52" height="52" alt="Logo ${esc(a.nama)}"><h1>${esc(a.nama)}<span>${esc(S.kunci)}</span></h1><p class="q">${esc(a.isi)}</p><div class="sk" id="sk"></div><div class="row">${b.map((t,i)=>`<a class="b ${i?'b2':'b1'}" href="${esc(t[1])}">${esc(t[0])}</a>`).join('')}<a class="b ${b.length?'b2':'b1'}" href="${esc(wa(t('Halo ASKER, saya tertarik dengan {n}. Boleh minta info lebih lanjut?',{n:a.nama})))}">${t('Tanya lewat WhatsApp')}</a></div></div>${imgs?`<div class="shots" tabindex="0" role="group" aria-label="${esc(t('Tangkapan layar {n}',{n:a.nama}))}">${imgs}</div>`:''}</div></div></section>
<section class="w sec" style="padding-top:20px"><div class="price"><b>${esc(a.harga)}</b><span>${esc(a.hargaKet)}</span></div>
<div class="fx">${a.fitur.map(x=>`<div><h2>${esc(x[0])}</h2><p>${esc(x[1])}</p></div>`).join('')}</div>
${paket(a)}${baru(a)}<div class="ab"><h2>${t('Tentang {n}',{n:esc(a.nama)})}</h2>${S.tentang.map(p=>`<p>${esc(p)}</p>`).join('')}</div>
${S.tanya.length?`<div class="qa"><h2>${t('Pertanyaan tentang {n}',{n:esc(a.nama)})}</h2>${S.tanya.map(x=>`<h3>${esc(x[0])}</h3><p>${esc(x[1])}</p>`).join('')}</div>`:''}
<div class="ul" id="ulasan" data-app="${esc(a.id)}" hidden><div><h2>${t('Rating dan ulasan')}</h2><div id="ang"></div></div><div><form class="fm" id="fm"></form><ul class="rv" id="rv"></ul></div></div>
<h2 style="margin-top:36px;font-size:24px">${t('Dokumen {n}',{n:esc(a.nama)})}</h2>${lk(a)}
<h2 style="margin-top:28px;font-size:24px">${t('Aplikasi lain')}</h2><div class="next">${lain(A.filter(x=>x!==a))}</div></section>`};

return {t,h,bahasa:l=>{en=l==='en'},kurang,lain,jdl,esc,wa,warna,terang,vars,plate,minta,aksi,punyaLayar,slide,dock,tiles,perangkat,JD,situs,lk,daftarDok,dokumen,detail};
})();
