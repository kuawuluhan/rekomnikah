(()=>{
const huruf=s=>String(s||"").toUpperCase().replace(/[^A-Z]/g,"");
const BLN="JAN FEB MAR APR MEI JUN JUL AGU SEP OKT NOV DES".split(" ");
function tanggal(v){const m=/(\d{1,2})\s*[-\/. ]?\s*([a-z]+|\d{1,2})\s*[-\/. ]?\s*((?:19|20)\d\d)/i.exec(v);if(!m)return"";const b=/\d/.test(m[2])?+m[2]:BLN.indexOf(m[2].slice(0,3).toUpperCase().replace("AGS","AGU"))+1;return b>0&&b<13?m[3]+"-"+String(b).padStart(2,"0")+"-"+m[1].padStart(2,"0"):""}
function baca(teks){const P=[{},{},{}];let n=0,tunggu="";
 const LABEL=[["lengkap",/^nama\s*[l1i]engkap(\s*dan\s*a[l1i]{1,2}as)?/i],["x",/^nama\s*(istri|suami)/i],["nama",/^n\s*a\s*m\s*a/i],["nik",/^(.*?induk\s*kependuduk\w*(\s*\(?\s*n[il1]k\s*\)?)?|n[il1]k\b)/i],["tgl",/^.*?tang+a[l1i]\s*[l1i]ah?ir/i],["didik",/^.*?pendidikan(\s*terakhir)?/i],["kerja",/^pekerja{1,2}n/i],["alamat",/^a[l1i]amat/i],["x",/^(jenis\s*ke|kewarga|agama|status|atau\s*beristri|dengan\s*seorang|ada[l1i]ah\s*benar)/i]];
 const isi=(k,v)=>{const o=P[Math.min(n,2)];
  if(k=="nama"||k=="lengkap")o.nama=v.replace(/^[Il1|]\s+/,"");
  else if(k=="nik"){const t=v.replace(/[oO]/g,"0").replace(/[lI|]/g,"1");o.nik=(t.match(/\d{16}/)||[t.replace(/\D/g,"").slice(0,16)])[0]}
  else if(k=="tgl"){o.tgl=tanggal(v);o.tempat=v.split(/,|\d/)[0].trim()}
  else if(k=="alamat")o.alamat=(o.alamat?o.alamat+" ":"")+v;
  else o[k]=v};
 for(const L of teks.split("\n")){if(/demikian/i.test(L))break;
  const s=L.replace(/^\s*(\d{1,2}|[ab])\s*[.)]?\s+|^\s*\d{1,2}[.)]?\s*/i,"").trim(),bersih=t=>t.replace(/^[\s:;=|.,]+/,"").trim();
  if(/(laki\W*laki|perempuan)\W*(perawan|jejaka)/i.test(s)){const v=bersih(s.replace(/^.*?(jejaka\W*duda|perawan\W*janda)/i,""));if(/[a-z]/i.test(v))P[0].status=v;tunggu="";continue}
  const h=LABEL.find(x=>x[1].test(s));
  if(h){let[k,r]=h;tunggu="";if(k=="lengkap")n++;if(k=="nama"&&n)k="x";if(k=="x")continue;const v=bersih(s.replace(r,""));if(v)isi(k,v);if(!v||k=="alamat")tunggu=k}
  else if(tunggu){const v=bersih(s);if(!v)continue;if(tunggu=="alamat"&&P[Math.min(n,2)].alamat&&!/kec|kab|desa|jember|rt|rw/i.test(v)){tunggu="";continue}isi(tunggu,v);if(tunggu!="alamat")tunggu=""}}
 return P}
const cocok=(code,t)=>(W[code]||[]).filter(([,n])=>t.includes(huruf(n.replace(/^(KAB\.|KABUPATEN|KOTA)\s*/,"")))).sort((a,b)=>b[1].length-a[1].length)[0];
function wilayah(t){const prov=W[""].find(x=>x[0]=="35"),kab=cocok("35",t),kec=kab&&cocok(kab[0],t),des=kec&&cocok(kec[0],t);return des&&[prov[1],kab[1],kec[1],des[1]]}
function alamat(s=""){const r={},m=/(?:r\s*t\W*(?:r\s*w\W*)?)?(\d{1,3})\s*(?:\/|\W*r\s*w\W*)\s*(\d{1,3})/i.exec(s);
 if(!m){r.jalan=s.replace(/\bdsn\.?\s*/gi,"DUSUN ").replace(/[\s,.\-]+$/,"").trim().toUpperCase();return r}
 r.rt=m[1].padStart(3,"0");r.rw=m[2].padStart(3,"0");r.jalan=s.slice(0,m.index).replace(/r\s*t\s*\/\s*r\s*w/i,"").replace(/\bdsn\.?\s*/gi,"DUSUN ").replace(/[\s,.\-]+$/,"").trim().toUpperCase();
 r.wil=wilayah(huruf(s.slice(m.index+m[0].length)));return r}
function kerja(v){const h=huruf(v);if(!h)return"";return JOB.find(j=>huruf(j)==h)||JOB.find(j=>huruf(j).startsWith(h))||""}
const didik=v=>{const t=String(v||"").toUpperCase().replace(/ISLAM/,""),M=[[/S-?3|STRATA.?III/,9],[/S-?2|STRATA.?II/,8],[/S-?1|D-?(4|IV)|SARJANA$/,7],[/D-?(3|III)/,6],[/D-?(1|2|I\b|II\b)/,5],[/SLTA|SMA|SMK|\bMA\b/,4],[/SLTP|SMP|MTS/,3],[/\bSD|\bMI\b/,2]],h=M.find(x=>x[0].test(t));return h?EDU[h[1]]:""};
const status=v=>/belum|perawan|jejaka/i.test(v)?"BELUM KAWIN":/mati/i.test(v)?"CERAI MATI":/hidup/i.test(v)?"CERAI HIDUP":"";
const kuning=(e,y)=>{if(e)e.style.background=y?"#fff3a0":""};
function set(n,v,ragu){const e=E(n);if(!e||e.disabled)return;e.value=v||"";if(v)f.onchange({target:e});kuning(e,ragu||e.required&&!e.value)}
function isiN1(teks,jk){const P=baca(teks),S=[jk,"ayah"+jk,"ibu"+jk],A=P.map(p=>alamat(p.alamat));
 A[0].wil=wilayah(huruf(teks.split(/yang\s*bertanda|nomor\s*induk/i)[0]))||A[0].wil;
 if(!P[0].nama&&!P[0].nik)return alert("N1 tidak terbaca. Foto ulang: tegak lurus, terang, satu halaman penuh.");
 f.querySelectorAll("[data-sama]").forEach(c=>{if(anak(c.dataset.sama)==jk)c.checked=false});samakan();
 P.forEach((p,i)=>{const s=S[i],a=A[i],alm=/\(\s*alm|\balmh?\b/i.test(p.nama||"");let salin=false;
  for(const e of [...f.elements])if(e.name.endsWith("_"+s)&&(i||!e.name.includes("ayah")&&!e.name.includes("ibu"))&&!/^(no|email)_/.test(e.name)){e.value="";kuning(e)}
  atur();
  const kosong=i&&!alm&&!p.nik&&!p.tgl&&!/[a-z]/i.test((p.tempat||"")+(p.kerja||""));
  if(i)set("meninggal_"+s,alm?"MENINGGAL":kosong?"":"ADA");
  const nm=(p.nama||"").replace(/\.(?=\S)/g,". ").replace(/\(\s*alm[^)]*\)?|\balmh?\b\.?/ig,"").trim().toUpperCase();set("nama_"+s,/\d{5}/.test(nm)?"":nm,nm.length>14&&!nm.includes(" "));
  if(i&&(alm||kosong))return;
  if(i&&!a.wil&&A[0].wil&&a.rt==A[0].rt&&a.rw==A[0].rw&&huruf(a.jalan)==huruf(A[0].jalan)){a.wil=A[0].wil;salin=true}
  const nik=p.nik||"",hari=+nik.slice(6,8),pr=i==2||!i&&jk=="istri",t=p.tgl||"",salah=nik.length!=16||hari>40!=pr||t&&nik.slice(6,12)!=String(hari>40?+t.slice(8)+40:t.slice(8)).padStart(2,"0")+t.slice(5,7)+t.slice(2,4);
  set("nik_"+s,nik,salah);set("tempat_lahir_"+s,(p.tempat||"").toUpperCase());set("tgl_lahir_"+s,t,salah);
  ["provinsi","kabupaten","kecamatan","kelurahan"].forEach((x,j)=>set("id_"+x+"_"+s,a.wil?.[j],salin));
  set("rt_"+s,a.rt);set("rw_"+s,a.rw);set("alamat_"+s,a.jalan,!a.rt);set("agama_"+s,"ISLAM");set("pekerjaan_"+s,kerja(p.kerja));
  if(!i){const dk=didik(p.didik);set("pendidikan_"+s,dk||EDU[4],!dk&&/[a-z]/i.test((p.didik||"").replace(/islam/i,"")));set("status_"+s,status(p.status||""))}});
 atur();cekSama();f.querySelectorAll("details").forEach(d=>d.open=true);alert("Selesai dibaca. Periksa SEMUA isian, terutama yang berwarna kuning.")}
f.addEventListener("input",e=>kuning(e.target));
function baris(res){const it=[];(function jalan(a){if(!a)return;if(Array.isArray(a))return a.forEach(jalan);if(typeof a!="object")return;const b=a.box||a.bbox;if(typeof a.text=="string"&&b)return it.push({t:a.text,x:b.x,y:b.y+b.height/2,h:b.height,w:b.width});jalan(a.lines||a.items||a.results)})(res);
 if(!it.length)return res?.text||"";const h=it.map(q=>q.h).sort((a,b)=>a-b)[it.length>>1],T=Math.max(...it.map(q=>q.y));let best=0,ubah=0,skor=-1;
 for(let m=-.18;m<=.18;m+=.006)for(let u=-.18;u<=.18;u+=.01){const y=it.map(q=>q.y-(m+u*q.y/T)*(q.x+q.w/2)).sort((a,b)=>a-b);let s=0;for(let i=1;i<y.length;i++)for(let k=i-1;k>=0&&y[i]-y[k]<h*.5;k--)s+=1-(y[i]-y[k])/(h*.5);if(s>skor){skor=s;best=m;ubah=u}}
 it.forEach(q=>q.r=q.y-(best+ubah*q.y/T)*(q.x+q.w/2));it.sort((a,b)=>a.r-b.r);const R=[];for(const q of it){const l=R[R.length-1];if(l&&q.r-l.r<h*.6)l.a.push(q);else R.push({r:q.r,a:[q]})}
 return R.map(l=>l.a.sort((a,b)=>a.x-b.x).map(q=>q.t.trim()).join(" ")).join("\n")}
let svc;
async function ocr(){if(svc)return svc;let m;for(const u of ["https://esm.sh/ppu-paddle-ocr@6.12.0/web","https://cdn.jsdelivr.net/npm/ppu-paddle-ocr@6.12.0/web/+esm"]){try{m=await import(u);break}catch(e){}}
 if(!m)throw Error("PaddleOCR gagal dimuat, periksa koneksi");const S=m.PaddleOcrService||m.default.PaddleOcrService,kecil=m.V6_SMALL_MODEL;
 try{const s=new S(kecil?{model:kecil}:undefined);await s.initialize();return svc=s}catch(e){const s=new S();await s.initialize();return svc=s}}
async function vision(c){
 const r=await(await fetch("https://script.google.com/macros/s/AKfycbxEwSlyzsc91YAWxG2tKWlKmp0SP_nT31wrn3Oh-7UfXiHu66FfmgpCbpEobkNfyq3t/exec",{
  method:"POST",
  body:JSON.stringify({aksi:"ocr",foto:c.toDataURL("image/jpeg",.85).split(",")[1]})
 })).json();
 if(!r.ok)throw Error(r.pesan);
 return r.kata
}
const box=document.createElement("div");box.innerHTML="<small>Foto N1 dibaca via Google AI Studio (cadangan: PaddleOCR).</small> ";
function ambilKey(paksa){let k=paksa?"":(localStorage.getItem(AI_KEY)||"").trim();if(!k){k=(prompt("Masukkan API Key Google AI Studio (AIzaSy...):")||"").trim();if(!k)throw Error("API Key Google AI Studio belum diisi");localStorage.setItem(AI_KEY,k)}return k}
async function vision(c){
 const key=ambilKey(false);
 const prompt="Baca formulir N1 ini secara akurat baris per baris dalam Bahasa Indonesia. Pertahankan label (Nama, NIK, Tempat/Tanggal Lahir, Pendidikan, Pekerjaan, Alamat, RT/RW, Desa/Kec/Kab) dan penanda (Alm) jika ada. Kembalikan hanya teks mentah tanpa penjelasan.";
 const res=await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+encodeURIComponent(AI_MODEL)+":generateContent?key="+encodeURIComponent(key),{
  method:"POST",headers:{"Content-Type":"application/json"},
  body:JSON.stringify({contents:[{parts:[{text:prompt},{inline_data:{mime_type:"image/jpeg",data:c.toDataURL("image/jpeg",.85).split(",")[1]}}]}]})
 });
 const data=await res.json();
 if(!res.ok)throw Error(data?.error?.message||"HTTP "+res.status);
 const text=(data?.candidates?.[0]?.content?.parts||[]).map(p=>p.text||"").join("\n").trim();
 if(!text)throw Error("Hasil Google AI Studio kosong");
 return {text}
}
const box=document.createElement("div");box.innerHTML="<small>Foto N1 dibaca via Google AI Studio (cadangan: PaddleOCR).</small> ";
const resetKey=document.createElement("button");resetKey.type="button";resetKey.textContent="Ganti API Key";resetKey.onclick=()=>{try{ambilKey(true);alert("API Key AI Studio diperbarui.")}catch(e){alert(e.message)}};box.append(resetKey);
for(const [jk,j] of [["suami","Suami"],["istri","Istri"]]){const b=document.createElement("button"),i=document.createElement("input");b.type="button";b.textContent="📷 Scan N1 "+j;i.type="file";i.accept="image/*";i.hidden=true;b.onclick=()=>i.click();
 i.onchange=async()=>{const file=i.files[0];if(!file)return;i.value="";b.disabled=true;b.textContent="Membaca N1...";
  try{const img=await createImageBitmap(file),k=Math.min(1,2200/Math.max(img.width,img.height)),c=document.createElement("canvas");c.width=img.width*k;c.height=img.height*k;c.getContext("2d").drawImage(img,0,0,c.width,c.height);let hasil;try{hasil=await vision(c)}catch(e){alert("Google AI Studio gagal: "+e.message+". Memakai pembaca cadangan.");hasil=await(await ocr()).recognize(c)}const teks=baris(hasil);lihat.value=teks;tombol.hidden=false;isiN1(teks,jk)}
  catch(e){alert("Gagal membaca: "+e.message)}b.disabled=false;b.textContent="📷 Scan N1 "+j};box.append(b,i)}
const tombol=document.createElement("button"),lihat=document.createElement("textarea");tombol.type="button";tombol.textContent="Lihat teks hasil scan";tombol.hidden=lihat.hidden=true;lihat.readOnly=true;lihat.style.cssText="box-sizing:border-box;width:100%;height:220px;font-size:12px";tombol.onclick=()=>lihat.hidden=!lihat.hidden;box.append(tombol,lihat);f.before(box);window.isiN1=isiN1})();
