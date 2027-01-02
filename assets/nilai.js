/* Jumlah unduhan, penilaian, dan ulasan. Datanya dari server ASKER (/nilai) dan unduhan.json (GitHub Releases, lihat tools/unduhan.mjs). */
{
const {esc,t}=R,EN=document.documentElement.lang==='en',lok=EN?'en-US':'id-ID',SERVER='https://pinapdf-donasi.reksayp.workers.dev',MIN=3;
const bag=document.getElementById('ulasan'),app=bag?.dataset.app,rb=n=>Number(n).toLocaleString(lok);
const simpan={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const kom=x=>x.toLocaleString(lok,{minimumFractionDigits:1,maximumFractionDigits:1}),rinci=r=>{const n=(r||[]).reduce((a,b)=>a+b,0);return{n,x:n?r.reduce((a,b,i)=>a+b*(i+1),0)/n:0}};
const bt=x=>`<span class="bt" style="--p:${x/5*100}%" role="img" aria-label="${t('{x} dari 5 bintang',{x:kom(x)})}"></span>`;
const ambil=u=>fetch(u,{cache:'no-store'}).then(r=>r.ok?r.json():null).catch(()=>null);
let N=null,U={},semua=false,pilih=0;

/* kartu di halaman depan */
function kartu(){document.querySelectorAll('[data-mt]').forEach(e=>{const {n,x}=rinci(N?.r[e.dataset.mt]),u=U[e.dataset.mt],isi=(n>=MIN?`<span><i class="s1"></i>${kom(x)}</span>`:'')+(u?`<span>${t(u===1?'{n} unduhan (satu)':'{n} unduhan',{n:rb(u)})}</span>`:'');if(e.innerHTML!==isi)e.innerHTML=isi})}

/* halaman aplikasi */
function atas(){const e=document.getElementById('sk'),{n,x}=rinci(N?.r[app]),u=U[app];
 e.innerHTML=(N?n>=MIN?`<div><b><i class="s1"></i>${kom(x)}</b><a href="#ulasan">${t('{n} penilaian',{n:rb(n)})}</a></div>`:`<div><b>${t('Baru')}</b><a href="#ulasan">${t(n?'Beri penilaian':'Beri penilaian pertama')}</a></div>`:'')+(u?`<div><b>${rb(u)}</b>${t(u===1?'unduhan (satu)':'unduhan')}</div>`:'');
 e.querySelector('a')?.addEventListener('click',v=>{v.preventDefault();bag.scrollIntoView()})}
function angka(){const r=N.r[app]||[0,0,0,0,0],{n,x}=rinci(r);
 document.getElementById('ang').innerHTML=n>=MIN?`<div class="nil"><b>${kom(x)}</b><div>${bt(x)}${t('{n} penilaian',{n:rb(n)})}</div></div><div class="br">${[5,4,3,2,1].map(k=>`<div><span>${k}</span><i style="--p:${r[k-1]/n*100}%"></i><span>${rb(r[k-1])}</span></div>`).join('')}</div>`:`<p class="nt">${n?t('Rata-rata tampil setelah ada {m} penilaian. Sekarang baru {n}.',{m:MIN,n}):t('Belum ada penilaian.')}</p>`}
function daftar(){const L=N.ulasan||[],e=document.getElementById('rv');
 e.innerHTML=(semua?L:L.slice(0,5)).map(v=>`<li><div class="k"><b>${esc(v.nama||t('Anonim'))}</b>${bt(v.bintang)}<span>${esc(new Date(v.waktu).toLocaleDateString(lok,{dateStyle:'long'}))}</span></div><p>${esc(v.ulasan)}</p>${v.balasan?`<div class="bl"><b>ASKER</b><p>${esc(v.balasan)}</p></div>`:''}</li>`).join('')+(!semua&&L.length>5?`<li><button type="button" class="b b2" id="lg">${t('Tampilkan semua ulasan ({n})',{n:L.length})}</button></li>`:'');
 const b=document.getElementById('lg');if(b)b.onclick=()=>{semua=true;daftar()}}
function formulir(kabar){const f=document.getElementById('fm'),sd=+simpan.get('asker.nilai.'+app);
 if(sd){f.innerHTML=`<h3>${t('Penilaian Anda')}</h3><div style="margin:10px 0">${bt(sd)}</div><p role="status">${kabar||t('Terima kasih. Satu perangkat hanya bisa menilai satu kali.')}</p>`;return}
 f.innerHTML=`<h3>${t('Beri penilaian')}</h3><fieldset class="pl5" aria-label="${t('Jumlah bintang')}">${[1,2,3,4,5].map(k=>`<label><input type="radio" name="bintang" value="${k}" aria-label="${t('{x} dari 5 bintang',{x:k})}"><span></span></label>`).join('')}</fieldset>
<label class="lb" for="fn">${t('Nama')}</label><input type="text" id="fn" maxlength="40" autocomplete="off"><label class="an"><input type="checkbox" id="fa">${t('Kirim sebagai anonim')}</label>
<label class="lb" for="fp">${t('Ulasan (boleh kosong)')}</label><textarea id="fp" maxlength="600"></textarea><p class="nt">${t('Ulasan langsung tampil dan bisa dibaca semua orang. Jangan menulis data pribadi.')}</p><button class="b bk">${t('Kirim penilaian')}</button><p id="fs" role="status"></p>`;
 const $=i=>document.getElementById(i),kata=s=>{$('fs').textContent=s};
 f.onchange=e=>{if(e.target.name==='bintang'){pilih=+e.target.value;f.querySelectorAll('.pl5 label').forEach((l,i)=>l.classList.toggle('on',i<pilih))}if(e.target.id==='fa')$('fn').disabled=e.target.checked};
 f.onsubmit=async e=>{e.preventDefault();const anonim=$('fa').checked,nama=$('fn').value.trim();
  if(!pilih)return kata(t('Pilih jumlah bintang dulu.'));if(!anonim&&!nama){$('fn').focus();return kata(t('Isi nama, atau pilih kirim sebagai anonim.'))}
  let id=simpan.get('asker.perangkat');if(!id){id=[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join('');simpan.set('asker.perangkat',id)}
  const b=f.querySelector('button');b.disabled=true;kata(t('Mengirim…'));let r,j={};try{r=await fetch(SERVER+'/nilai',{method:'POST',body:JSON.stringify({app,bintang:pilih,nama:anonim?'':nama,anonim,ulasan:$('fp').value,perangkat:id})});j=await r.json()}catch(x){}
  b.disabled=false;
  if(r?.ok||j.error==='sudah'){simpan.set('asker.nilai.'+app,pilih);const d=await ambil(`${SERVER}/nilai?app=${app}`);if(d)N=d;tampil(r.ok?t('Terima kasih. Penilaian Anda sudah tampil.'):t('Perangkat ini sudah pernah menilai aplikasi ini.'));return}
  kata(t({link:'Ulasan tidak boleh memuat link.',nama:'Nama ini tidak bisa dipakai. Ganti nama, atau pilih anonim.','terlalu sering':'Terlalu banyak penilaian dari jaringan ini. Coba lagi satu jam lagi.'}[j.error]||'Penilaian belum terkirim. Periksa internet, lalu coba lagi.'))}}
function tampil(kabar){atas();if(!N)return;angka();daftar();formulir(kabar)}

/* unduhan yang tidak dihitung GitHub: APK Al-Quran. Lantunin dihitung di halaman pasangnya sendiri */
document.addEventListener('click',e=>{if(/Al-Quran-[\d.]+\.apk$/.test(e.target.closest('a')?.href||''))navigator.sendBeacon?.(SERVER+'/unduh','al-quran')});

const cat=document.getElementById('cat');if(cat)new MutationObserver(kartu).observe(cat,{childList:true});
Promise.all([ambil(SERVER+'/nilai'+(app?'?app='+app:'')),ambil('https://raw.githubusercontent.com/reksa-yp/asker-apps/main/unduhan.json').then(d=>d||ambil(new URL('unduhan.json',document.baseURI)))]).then(([n,u])=>{
 N=n;U={...(u||{})};for(const k in n?.u||{})U[k]=(U[k]||0)+n.u[k];kartu();if(bag){if(N)bag.hidden=false;tampil()}});
}
