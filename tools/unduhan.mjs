/* Menghitung unduhan dari GitHub Releases ke unduhan.json. Dijalankan otomatis oleh .github/workflows/unduhan.yml.
   Angkanya tidak pernah turun, walau rilis lama dihapus. */
import {execFileSync} from 'node:child_process';
import {readFileSync as baca,writeFileSync as tulis,existsSync} from 'node:fs';
const SUMBER={
 pinapos:['demo-kasirku',/^(PinaPos|Kasirku)\b.*\.(apk|exe)$/],
 pinawash:['demo-kasirku',/^(PinaWash|CuciAja)\b.*\.apk$/],
 pinait:['it-asset-management-demo',/^(pinait|asker-it-asset)\.zip$/],
 pinapdf:['PinaPDF',/^PinaPDF-(Setup-.*\.exe|Android-.*\.apk)$/],
 bellin:['BELLin',/^BELLin-.*\.(exe|zip)$/]};
const lama=existsSync('unduhan.json')?JSON.parse(baca('unduhan.json','utf8')):{},rilis={},hasil={};
for(const [id,[repo,pola]] of Object.entries(SUMBER)){
 rilis[repo]??=execFileSync('gh',['api','--paginate',`repos/reksa-yp/${repo}/releases?per_page=100`,'--jq','.[].assets[]|[.name,.download_count]|@tsv'],{encoding:'utf8',maxBuffer:1<<26}).split('\n').filter(Boolean).map(x=>x.split('\t'));
 hasil[id]=Math.max(lama[id]||0,rilis[repo].filter(([n])=>pola.test(n)).reduce((a,[,n])=>a+ +n,0))}
tulis('unduhan.json',JSON.stringify(hasil,null,1)+'\n');console.log(hasil);
