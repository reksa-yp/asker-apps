/* Potongan HTML yang dipakai bersama: build.mjs (membuat halaman) dan site.js (di browser). */
globalThis.R = (() => {
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const wa=t=>'https://wa.me/6285176968472?text='+encodeURIComponent(t);
/* warna garis logo: latar tema kalau tulisannya terang, warna tulisan kalau tulisannya gelap */
const terang=h=>{const n=parseInt(h.slice(1),16);return(n>>16)*.3+(n>>8&255)*.59+(n&255)*.11>140};
const warna=a=>`--c:${esc(a.warna)};--t:${esc(a.tinta)};--l:${esc(terang(a.tinta)?a.warna:a.tinta)};--a:${esc(a.aksen)};--d:${esc(a.diaksen)}`;
const vars=a=>`--d1:url(bg/${esc(a.latar)}-d1.webp);${warna(a)}`;
const lv=n=>['d1','d2','m1','m2'].map(k=>`--${k}:url(bg/${esc(n)}-${k}.webp)`).join(';');
const plate=(n,c='')=>`<div class="pl ${c}" style="${lv(n)}" aria-hidden="true"><i class="a"></i><i class="z"></i></div>`;
const minta=a=>['Minta demo',wa(`Halo ASKER, saya ingin mencoba demo ${a.nama}.\n\nNama: \nNama usaha: \nKota: \n\nBoleh minta link demonya?`)];
const aksi=a=>[...a.tombol,...(a.demo?[minta(a)]:[])];
const punyaLayar=a=>a.layar.length||a.hp.length;

/* halaman depan */
const slide=a=>(a.layar[0]?`<img class="ds" src="${esc(a.layar[0])}" alt="Tampilan ${esc(a.nama)} di komputer">`:'')+(a.layar[0]?a.hp.slice(0,1):a.hp).map(h=>`<img class="ph" src="${esc(h)}" alt="Tampilan ${esc(a.nama)} di HP">`).join('');
const dock=A=>A.filter(punyaLayar).map((a,i)=>`<button data-id="${esc(a.id)}" aria-pressed="${!i}"><img src="${esc(a.ikon)}" width="38" height="38" alt=""><span>${esc(a.nama)}</span></button>`).join('');
const tiles=r=>r.map(a=>{const alt=`${esc(a.nama)}, ${esc(a.ringkas.charAt(0).toLowerCase()+a.ringkas.slice(1))}`;
 return `<article class="tile" style="${vars(a)}"><div class="m"><img src="${esc(a.ikon)}" width="42" height="42" alt=""><div><h3><a href="${esc(a.id)}/">${esc(a.nama)}</a></h3><p>${esc(a.ringkas)}</p><span class="pr">${esc(a.harga.split(',')[0])}</span></div></div>${
 a.layar[0]?`<img class="s d" loading="lazy" src="${esc(a.layar[0])}" alt="${alt}">`:a.hp.map((h,i)=>`<img class="s h ${i?'r':'k'}" loading="lazy" src="${esc(h)}" alt="${alt}">`).join('')}</article>`}).join('');
const ok='<i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5 9-11"/></svg></i><span style="position:absolute;clip-path:inset(50%)">Ya</span>';
const perangkat=A=>A.filter(a=>Object.keys(a.jalan).length).map(a=>`<tr style="${vars(a)}"><th scope="row"><a href="${esc(a.id)}/"><img src="${esc(a.ikon)}" width="30" height="30" alt="">${esc(a.nama)}</a></th>${['Browser','Android','Windows','Tanpa internet'].map(k=>`<td>${a.jalan[k]?ok:'<span class="no">Tidak</span>'}</td>`).join('')}</tr>`).join('');

/* dokumen */
const JD={ketentuan:'Ketentuan',privasi:'Privasi',keamanan:'Keamanan'};
const situs={id:'asker',nama:'Situs ASKER'};
const lk=a=>`<div class="lk">${Object.keys(JD).map(k=>`<a href="${esc(a.id)}/${k}/">${JD[k]}</a>`).join('')}</div>`;
const daftarDok=A=>A.map(a=>`<article><h3><img src="${esc(a.ikon)}" width="34" height="34" loading="lazy" alt="">${esc(a.nama)}</h3>${lk(a)}</article>`).join('');
const dokumen=(A,LG,a,k)=>`<section class="w lgw"><a class="back" href="${a.id==='asker'?'./#dokumen':esc(a.id)+'/'}">${a.id==='asker'?'Kembali ke daftar dokumen':'Kembali ke '+esc(a.nama)}</a>
<div class="lgg"><aside><label for="pa">Aplikasi</label><select id="pa" data-k="${k}">${[...A,situs].map(x=>`<option value="${esc(x.id)}"${x.id===a.id?' selected':''}>${esc(x.nama)}</option>`).join('')}</select>
<nav aria-label="Jenis dokumen">${Object.keys(JD).map(x=>`<a href="${esc(a.id)}/${x}/"${x===k?' aria-current="page"':''}>${JD[x]}</a>`).join('')}</nav></aside>
<article><h1>${JD[k]} ${esc(a.nama)}</h1><p class="tg">Diperbarui ${['pinagym','pinait'].includes(a.id)&&k==='ketentuan'?'1 Januari 2027':'31 Desember 2026'}</p>${LG[a.id][k].map(x=>`<h2>${esc(x[0])}</h2><p>${esc(x[1])}</p>`).join('')}
${k==='keamanan'?'<h2>Melaporkan celah keamanan</h2><p>Jika Anda menemukan celah, beri tahu ASKER lewat kontak di bawah sebelum menyebarkannya. Sertakan langkah untuk mengulangnya.</p>':'<h2>Perubahan</h2><p>Jika isinya berubah, versi terbaru dipasang di halaman ini dengan tanggal yang baru.</p>'}
<h2>Kontak</h2><p>WhatsApp <a href="${esc(wa('Halo ASKER, saya mau bertanya soal '+JD[k].toLowerCase()+' '+a.nama+'.'))}">0851-7696-8472</a></p></article></div></section>`;

/* halaman aplikasi */
const paket=a=>{const P=a.paket;return P?`<div class="pk" id="paket"><h2>${esc(P.judul)}</h2>${P.pengantar?`<p class="nt">${esc(P.pengantar)}</p>`:''}<div class="pg">${P.daftar.map(p=>`<article${p.saran?' class="on"':''}><h3>${esc(p.nama)}${p.saran?'<span>Disarankan</span>':''}</h3><b>${esc(p.harga)}</b><ul>${p.isi.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><a class="b ${p.saran?'b1':'bk'}" href="${esc(wa(`Halo ASKER, saya tertarik dengan ${a.nama} paket ${p.nama}. Boleh minta info lebih lanjut?`))}">Tanya paket ${esc(p.nama)}</a></article>`).join('')}</div>
<h3>Tambahan (opsional)</h3><dl>${P.tambahan.map(x=>`<div><dt>${esc(x[0])}</dt><dd>${esc(x[1])}</dd></div>`).join('')}</dl>${P.catatan.map(x=>`<p class="nt">${esc(x)}</p>`).join('')}${P.tautan?`<p class="nt"><a href="${esc(P.tautan[1])}">${esc(P.tautan[0])}</a></p>`:''}</div>
`:''};
const detail=(A,a)=>{const b=aksi(a),S=a.seo;
 const imgs=[...a.layar.map((s,i)=>[s,`Tampilan ${a.nama} di komputer${i?' '+(i+1):''}`]),...a.hp.map((s,i)=>[s,`Tampilan ${a.nama} di HP${i?' '+(i+1):''}`])].map(([s,t])=>`<img src="${esc(s)}" alt="${esc(t)}">`).join('');
 return `<section class="field dt px">${plate(a.latar)}<div class="w"><a class="back" href="./#aplikasi">Kembali ke semua aplikasi</a><div class="g"><div><img class="ic" src="${esc(a.ikon)}" width="52" height="52" alt="Logo ${esc(a.nama)}"><h1>${esc(a.nama)}<span>${esc(S.kunci)}</span></h1><p class="q">${esc(a.isi)}</p><div class="row">${b.map((t,i)=>`<a class="b ${i?'b2':'b1'}" href="${esc(t[1])}">${esc(t[0])}</a>`).join('')}<a class="b ${b.length?'b2':'b1'}" href="${esc(wa(`Halo ASKER, saya tertarik dengan ${a.nama}. Boleh minta info lebih lanjut?`))}">Tanya lewat WhatsApp</a></div></div>${imgs?`<div class="shots" tabindex="0" role="group" aria-label="Tangkapan layar ${esc(a.nama)}">${imgs}</div>`:''}</div></div></section>
<section class="w sec" style="padding-top:20px"><div class="price"><b>${esc(a.harga)}</b><span>${esc(a.hargaKet)}</span></div>
<div class="fx">${a.fitur.map(x=>`<div><h2>${esc(x[0])}</h2><p>${esc(x[1])}</p></div>`).join('')}</div>
${paket(a)}<div class="ab"><h2>Tentang ${esc(a.nama)}</h2>${S.tentang.map(p=>`<p>${esc(p)}</p>`).join('')}</div>
${S.tanya.length?`<div class="qa"><h2>Pertanyaan tentang ${esc(a.nama)}</h2>${S.tanya.map(x=>`<h3>${esc(x[0])}</h3><p>${esc(x[1])}</p>`).join('')}</div>`:''}
<h2 style="margin-top:36px;font-size:24px">Dokumen ${esc(a.nama)}</h2>${lk(a)}
<h2 style="margin-top:28px;font-size:24px">Aplikasi lain</h2><div class="next">${A.filter(x=>x!==a).map(x=>`<a href="${esc(x.id)}/"><img src="${esc(x.ikon)}" width="32" height="32" loading="lazy" alt="">${esc(x.nama)}</a>`).join('')}</div></section>`};

return {esc,wa,warna,terang,vars,plate,minta,aksi,punyaLayar,slide,dock,tiles,perangkat,JD,situs,lk,daftarDok,dokumen,detail};
})();
