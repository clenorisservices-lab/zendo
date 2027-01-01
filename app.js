
const{useState,useEffect,useRef,useMemo}=React;const F=React.Fragment;const LOGO='zyqr-logo.jpg';
const h=htm.bind((t,p,...c)=>{if(p){if(p.class!==undefined){p.className=p.class;delete p.class}
if(typeof p.style==='string'){const o={};p.style.split(';').forEach(s=>{const i=s.indexOf(':');if(i>0)o[s.slice(0,i).trim().replace(/-([a-z])/g,(_,x)=>x.toUpperCase())]=s.slice(i+1).trim()});p.style=o}}
return React.createElement(t,p,...c)});
const MODES={cash:'Espèces',mtn:'MTN MoMo',om:'Orange Money',credit:'À crédit (Dette)'};
const fmt=n=>Math.round(n||0).toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g,'\u00a0')+'\u00a0F\u00a0CFA';
const day0=()=>{const d=new Date();d.setHours(0,0,0,0);return d.getTime()};
const isToday=t=>t>=day0(),hm=t=>new Date(t).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
const uuid=()=>(crypto.randomUUID?crypto.randomUUID():'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,q=>{const r=Math.random()*16|0;return(q==='x'?r:(r&3|8)).toString(16)})),uid=()=>uuid(),sum=(a,f)=>a.reduce((s,x)=>s+f(x),0);
const dateStr=new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
const wa=(t,p)=>'https://wa.me/'+(p?digits(p):'')+'?text='+encodeURIComponent(t);
const pdf=(title,text)=>{const w=window.open('','_blank');if(!w)return false;const e=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;'),body=e(text).replace(/\*([^*\n]+)\*/g,'<b>$1</b>').replace(/_([^_\n]+)_/g,'<i>$1</i>').replace(/\n/g,'<br>');
 (async()=>{let lg='';try{const bl=await(await fetch(LOGO)).blob();lg=await new Promise(k=>{const f=new FileReader();f.onload=()=>k(f.result);f.readAsDataURL(bl)})}catch(_){}
  w.document.write('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+e(title)+'</title><style>@page{margin:12mm}body{font:15px/1.6 system-ui,sans-serif;color:#111;margin:0;padding:16px}header{display:flex;justify-content:space-between;align-items:center;gap:12px;border-bottom:4px solid #FF7A00;padding:4px 0 10px;margin-bottom:14px}img{height:44px}h1{font-size:17px;margin:0;color:#0F2A4D}.m{color:#555;font-size:13px}main{border:1px solid #bbb;border-radius:10px;padding:16px}footer{margin-top:14px;text-align:center;color:#555;font-size:12px}button{margin-top:14px;padding:12px 18px;font-size:16px;background:#2F7BF0;color:#fff;border:0;border-radius:8px}@media print{button{display:none}}</style><header>'+(lg?'<img src="'+lg+'">':'<b>ZyQR</b>')+'<div style="text-align:right"><h1>'+e(title)+'</h1><div class="m">'+dateStr+'</div></div></header><main>'+body+'</main><footer>ZyQR — Beyond Imagination</footer><button onclick="print()">Enregistrer en PDF / Imprimer</button>');w.document.close();setTimeout(()=>{try{w.focus();w.print()}catch(_){}},500)})();return true};
const copy=async(t,ok)=>{try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(_){}a.remove()}ok('Copié dans le presse-papiers')};
const P={home:'M3 11l9-8 9 8v10h-6v-7H9v7H3z',ops:'M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7',cash:'M3 7h18v12H3zM3 7l3-4h12l3 4M16 13h2',box:'M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8',debt:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',lock:'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',grid:'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',store:'M3 9l1-5h16l1 5M4 9v11h16V9M9 20v-6h6v6',tune:'M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M14 4v4M8 10v4M16 16v4',bell:'M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0'};
const Ic=({n,s=22})=>h`<svg width=${s} height=${s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d=${P[n]}/></svg>`;
const NAV={st:[],skip:0,last:0,armed:false,toast:null};
NAV.push=fn=>{history.pushState({z:1},'');NAV.st.push(fn);return fn};
NAV.drop=fn=>{const i=NAV.st.lastIndexOf(fn);if(i<0)return;const top=i===NAV.st.length-1;NAV.st.splice(i,1);if(top){NAV.skip=Date.now();history.back()}};
NAV.arm=()=>{if(NAV.armed)return;NAV.armed=true;history.pushState({z:0},'')};
window.addEventListener('popstate',()=>{if(Date.now()-NAV.skip<700)return;const fn=NAV.st.pop();if(fn){fn();return}if(!NAV.armed||!window.__zin)return;const t=Date.now();if(t-NAV.last<2000){NAV.last=0;NAV.armed=false;history.back()}else{NAV.last=t;NAV.toast&&NAV.toast('Appuie encore pour quitter');history.pushState({z:0},'')}});
// Garde le meme composant entre deux rendus, sinon la saisie en cours est effacee
const useStable=fn=>{const[r]=useState(()=>({}));r.fn=fn;const[C]=useState(()=>p=>r.fn(p));return C};
const Modal=({t,x,children})=>{useEffect(()=>{const f=e=>{if(e.key==='Escape')x()};document.addEventListener('keydown',f);return()=>document.removeEventListener('keydown',f)},[]);
useEffect(()=>{const fn=()=>x();NAV.push(fn);return()=>NAV.drop(fn)},[]);
return h`<div class="mo" onClick=${e=>{if(!e.currentTarget.querySelector('input'))x()}} role="dialog" aria-label=${t}><div class="sh" onClick=${e=>e.stopPropagation()}><div class="row sp"><h3>${t}</h3><button type="button" class="chip" onClick=${e=>{e.stopPropagation();x()}}>Fermer</button></div>${children}</div></div>`};
const Sw=({on,f})=>h`<button class=${'sw'+(on?' on':'')} onClick=${f} aria-label="Activer ou désactiver"><i/></button>`;
const Chips=({o,v,f})=>h`<div class="chips">${o.map(([k,l])=>h`<button key=${k} class=${'chip'+(v===k?' on':'')} onClick=${()=>f(k)}>${l}</button>`)}</div>`;
const Br=({m})=>h`<span class=${'bi '+m} aria-hidden="true">${m==='mtn'?'MTN':'OM'}</span>`;
const BrL=({m,t})=>h`<span class="bl"><${Br} m=${m}/>${t||MODES[m]}</span>`;
const MODE_OPTS=[['cash','Espèces'],['mtn',h`<${BrL} m="mtn"/>`],['om',h`<${BrL} m="om"/>`],['credit','À crédit (Dette)']];

const EMPTY={read:[],items:[],fond:0,goal:0,counted:null,sellers:['Patron'],set:{reqPhone:true,reqRef:false},accts:[],tx:[],debts:[]};
const VER='2.16';const SUPPORT='';
const SB_URL='https://dgqmucserptxhlspixdd.supabase.co',SB_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRncW11Y3NlcnB0eGhsc3BpeGRkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTczMjY0MTMsImV4cCI6MjExMjkwMjQxM30.ei8zYcTB8StkalkriTGkCidjsib0KuDxlxCH1GMqkVg';
let INSTALL=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();INSTALL=e});
const digits=p=>{let d=String(p||'').replace(/\D/g,'').replace(/^00/,'');if(d.length===9)d='237'+d;return d};
const genCode=()=>String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000);
const cashBal=d=>{const T=d.tx.filter(x=>isToday(x.ts)&&x.mode==='cash');return d.fond+sum(T.filter(x=>x.t==='v'||x.t==='e'),x=>x.amt)-sum(T.filter(x=>x.t==='d'||x.t==='s'),x=>x.amt)};
const KT={sale:'v',expense:'d',cash_in:'e',cash_out:'s',owner_draw:'s',debt_in:'e',debt_out:'s'};
function mapShop(shop,items,accts,sellers,debts,tx,clo){
 return{id:shop.id,name:shop.name,active:shop.active,d:{read:[],
  items:items.map(i=>({id:i.id,code:i.product_code,on:i.is_active!==false,n:i.name,q:i.qty,min:i.min_qty,pu:+i.price,pa:+i.cost,pmin:+i.min_price||0})),
  fond:+shop.opening_cash,goal:+shop.daily_goal,counted:clo?+clo.counted_cash:null,
  sellers:sellers.map(x=>x.name),set:{reqPhone:shop.require_phone,reqRef:shop.require_ref},
  accts:accts.map(a=>({id:a.id,op:a.operator,num:a.number,on:a.active})),
  debts:debts.map(q=>({id:q.id,k:q.kind==='customer'?'c':'f',name:q.name,detail:q.detail||'',amt:+q.amount,days:Math.max(0,Math.floor((Date.now()-Date.parse(q.last_credit_at))/864e5)),phone:q.phone||''})),
  tx:tx.map(x=>({id:x.id,t:KT[x.kind],mode:x.mode,amt:+x.amount,m:+x.margin,item:x.item_id||undefined,qty:x.qty||undefined,seller:x.seller,client:x.party,note:x.note,phone:x.payer_phone,ref:x.reference,acct:x.account_id||'',verified:x.verified,ts:Date.parse(x.occurred_at),debt:x.debt_id||undefined,lp:x.list_price||undefined,so:+x.split_other||undefined,flag:x.flag||undefined,own:x.kind==='owner_draw'||undefined}))}}}
// Repartit une vente : d'abord les especes, le reste en Mobile Money. Une seule ligne est coupee.
function splitCash(txs,cash){let left=cash;return txs.flatMap(x=>{const c=Math.min(x.amt,left);left-=c;const asCash={...x,mode:'cash',phone:'',ref:'',acct:null,verified:false};
 if(c===x.amt)return[asCash];if(c===0)return[x];return[{...asCash,amt:c,so:x.amt-c},{...x,id:uid(),amt:x.amt-c,qty:null,m:0}]})}
function txRow(sid,x,d){const kind=x.debt?(x.t==='e'?'debt_in':'debt_out'):x.own?'owner_draw':({v:'sale',d:'expense',e:'cash_in',s:'cash_out'})[x.t];
 let debt_id=x.debt||null;
 if(x.mode==='credit'){const dk=x.t==='v'?'c':'f',nm=String(x.client||'').trim().toLowerCase(),q=d.debts.find(z=>z.k===dk&&z.name.toLowerCase()===nm);if(q)debt_id=q.id}
 const sale=x.t==='v'&&x.item;
 return{...(x.so?{split_other:x.so}:{}),id:x.id,shop_id:sid,kind,mode:x.mode,amount:x.amt,margin:x.m||0,item_id:sale?x.item:null,qty:sale?(x.qty||null):null,party:String(x.client||'').trim(),note:x.note||'',seller:x.seller||'',payer_phone:x.phone||'',reference:x.ref||'',account_id:x.acct||null,verified:!!x.verified,debt_id,occurred_at:new Date(x.ts).toISOString()}}
function diffOps(sid,a,b){const ops=[],aT=new Set(a.tx.map(x=>x.id)),nt=b.tx.filter(x=>!aT.has(x.id)),sold={};
 nt.filter(x=>x.t==='v'&&x.item).forEach(x=>{sold[x.item]=(sold[x.item]||0)+(x.qty||0)});
 b.items.forEach(i=>{const o=a.items.find(y=>y.id===i.id);
  if(!o){ops.push({k:'item_new',row:{id:i.id,shop_id:sid,name:i.n,min_qty:i.min,price:i.pu,cost:i.pa,min_price:i.pmin||0,qty:0},q:i.q,mid:uuid()});return}
  if(o.n!==i.n||o.min!==i.min||o.pu!==i.pu||o.pa!==i.pa||(o.pmin||0)!==(i.pmin||0))ops.push({k:'item_upd',id:i.id,patch:{name:i.n,min_qty:i.min,price:i.pu,cost:i.pa,min_price:i.pmin||0}})});
 nt.forEach(x=>ops.push({k:'tx',row:txRow(sid,x,b)}));
 b.items.forEach(i=>{const o=a.items.find(y=>y.id===i.id);if(!o)return;const dl=i.q-(o.q-(sold[i.id]||0));if(dl)ops.push({k:'stock',row:{id:uuid(),shop_id:sid,item_id:i.id,delta:dl,reason:dl>0?'restock':'adjust'}})});
 b.tx.forEach(x=>{const o=a.tx.find(y=>y.id===x.id);if(o&&!o.verified&&x.verified)ops.push({k:'tx_verify',id:x.id})});
 b.accts.forEach(x=>{const o=a.accts.find(y=>y.id===x.id);if(!o)ops.push({k:'acct_new',row:{id:x.id,shop_id:sid,operator:x.op,number:x.num,active:x.on}});else if(o.on!==x.on||o.num!==x.num)ops.push({k:'acct_upd',id:x.id,patch:{active:x.on,number:x.num}})});
 if(a.set.reqPhone!==b.set.reqPhone||a.set.reqRef!==b.set.reqRef||a.fond!==b.fond||a.goal!==b.goal)ops.push({k:'settings',args:{sid,req_phone:b.set.reqPhone,req_ref:b.set.reqRef,opening:b.fond,goal:b.goal}});
 if(b.counted!=null&&a.counted!==b.counted)ops.push({k:'closure',row:{shop_id:sid,expected_cash:cashBal(b),counted_cash:b.counted,report:''}});if(a.counted!=null&&b.counted==null)ops.push({k:'reopen',sid});
 return ops}
const csvCell=v=>{v=v==null?'':String(v);return /[";\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
const KL={sale:'Vente',expense:'Dépense',cash_in:'Entrée de caisse',cash_out:'Sortie de caisse',owner_draw:'Retrait du patron',debt_in:'Règlement client',debt_out:'Paiement fournisseur'};
function buildCsv({tx,items,shops}){const IM=Object.fromEntries(items.map(i=>[i.id,i.name])),SM=Object.fromEntries(shops.map(s=>[s.id,s.name]));
 const head=['Date','Heure','Boutique','Type','Mode','Montant (F CFA)','Marge estimée','Article','Quantité','Vendeur','Client ou motif','Note','Numéro déposant','Référence','Vérifié'];
 const L=tx.map(x=>{const d=new Date(x.occurred_at);return[d.toLocaleDateString('fr-FR'),d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}),SM[x.shop_id]||'',KL[x.kind]||x.kind,MODES[x.mode]||x.mode,x.amount,x.margin,IM[x.item_id]||'',x.qty||'',x.seller,x.party,x.note,x.payer_phone,x.reference,x.verified?'Oui':'Non']});
 return '\ufeff'+[head,...L].map(r=>r.map(csvCell).join(';')).join('\r\n')}
function saveCsv(txt,name){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/csv;charset=utf-8'}));a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
function csvRows(t){const R=[[]];let c='',q=false;t=t.replace(/^\ufeff/,'');for(let i=0;i<t.length;i++){const ch=t[i];if(q){if(ch==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=ch}else if(ch==='"')q=true;else if(ch===';'){R[R.length-1].push(c);c=''}else if(ch==='\n'){R[R.length-1].push(c);c='';R.push([])}else if(ch!=='\r')c+=ch}R[R.length-1].push(c);return R}
function summary(rows){const T={};rows.slice(1).forEach(r=>{const k=r[3]+' · '+r[4];T[k]=(T[k]||0)+(+r[5]||0)});return Object.entries(T).map(([k,v])=>k+' : '+fmt(v))}
const pdfText=s=>String(s).replace(/[\u2019\u2018]/g,"'").replace(/[\u202f\u00a0]/g,' ').replace(/[^\x20-\xff]/g,'?').replace(/[\\()]/g,'\\$&');
function pdfDoc(streams){const o=['<</Type/Catalog/Pages 2 0 R>>','','<</Type/Font/Subtype/Type1/BaseFont/Courier/Encoding/WinAnsiEncoding>>'],kids=[];
 streams.forEach(txt=>{o.push('<</Length '+txt.length+'>>stream\n'+txt+'\nendstream');o.push('<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</Font<</F1 3 0 R>>>>/Contents '+o.length+' 0 R>>');kids.push(o.length+' 0 R')});
 o[1]='<</Type/Pages/Kids['+kids.join(' ')+']/Count '+kids.length+'>>';let d='%PDF-1.4\n';const off=o.map((b,i)=>{const at=d.length;d+=(i+1)+' 0 obj\n'+b+'\nendobj\n';return at});const x=d.length;
 d+='xref\n0 '+(o.length+1)+'\n0000000000 65535 f \n'+off.map(a=>String(a).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<</Size '+(o.length+1)+'/Root 1 0 R>>\nstartxref\n'+x+'\n%%EOF';return Uint8Array.from(d,c=>c.charCodeAt(0))}
function makePdf(title,lines){const pages=[];for(let i=0;i<lines.length;i+=60)pages.push(lines.slice(i,i+60));if(!pages.length)pages.push([]);
 return new Blob([pdfDoc(pages.map((p,n)=>'BT /F1 13 Tf 36 806 Td ('+pdfText(title+' - page '+(n+1)+'/'+pages.length)+') Tj /F1 8 Tf 0 -22 Td 12 TL '+p.map(l=>'('+pdfText(l.slice(0,108))+') Tj T*').join(' ')+' ET'))],{type:'application/pdf'})}
// Identifiants produit, scan et etiquettes QR
function ScanBox({c,add}){const{S,flash}=c;const[v,setV]=useState(''),[msg,setMsg]=useState(''),[last,setLast]=useState(null),[cam,setCam]=useState(false);const vid=useRef(null),seen=useRef({}),fnd=useRef(null);
 fnd.current=raw=>{const code=String(raw).trim().toUpperCase().replace(/^ZYQR:/,'');if(!code)return;const t=Date.now();if(seen.current[code]&&t-seen.current[code]<1800){seen.current[code]=t;return}seen.current[code]=t;
  const same=S.items.filter(x=>x.code&&(x.code.endsWith('-'+code)||x.n.toUpperCase()===code)),i=S.items.find(x=>x.code===code)||(same.length===1?same[0]:null);if(!i){setLast(null);setMsg('Code inconnu : '+code+'. Vérifie l’étiquette, ou vends en « hors liste » avec un motif.');return}
  if(i.on===false){setLast(null);setMsg('Article inactif : '+i.n);return}
  if(!(i.q>0)){setLast(null);setMsg('Rupture de stock : '+i.n);return}
  setMsg('');setLast(i.id);setV('');add(i);if(navigator.vibrate)navigator.vibrate(60)};
 useEffect(()=>{if(!cam)return;let on=true,stream,tm;(async()=>{try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});if(!on)return stream.getTracks().forEach(x=>x.stop());vid.current.srcObject=stream;await vid.current.play();const d=new window.BarcodeDetector({formats:['qr_code']});
   const loop=async()=>{if(!on)return;try{const r=await d.detect(vid.current);if(r[0])fnd.current(r[0].rawValue)}catch(e){}tm=setTimeout(loop,300)};loop()}catch(e){flash('Caméra indisponible : saisis le code');setCam(false)}})();
  return()=>{on=false;clearTimeout(tm);if(stream)stream.getTracks().forEach(x=>x.stop())}},[cam]);
 const i=S.items.find(x=>x.id===last);
 return h`<div class="card scan"><label>Identifiant / Scan QR</label><div class="row"><input list="zcodes" autocapitalize="characters" placeholder="Nom ou code du produit" value=${v} onChange=${e=>setV(e.target.value)} onKeyDown=${e=>{if(e.key==='Enter'){seen.current={};fnd.current(v)}}}/><button class="btn sm" onClick=${()=>{seen.current={};fnd.current(v)}}>Ajouter</button></div>
 ${'BarcodeDetector'in window&&h`<button class="chip" onClick=${()=>setCam(!cam)}>${cam?'Fermer la caméra':'Scanner avec la caméra'}</button>`}${cam&&h`<video ref=${vid} muted playsInline></video>`}
 <datalist id="zcodes">${S.items.filter(x=>x.code&&x.on!==false).map(x=>h`<option key=${x.id} value=${x.code}>${x.n} · ${fmt(x.pu)}</option>`)}</datalist>
 ${msg&&h`<div class="er" role="alert">${msg}</div>`}${i&&h`<div class="lb">Ajouté : <b>${i.n}</b> · ${fmt(i.pu)} · stock ${i.q}${i.q<=i.min?' · stock faible':''}</div>`}</div>`}
function labelsPdf(list,shop){const pages=[];for(let p=0;p<list.length;p+=21){let s='';list.slice(p,p+21).forEach((it,k)=>{const x=28+(k%3)*180,y=842-28-Math.floor(k/3)*112;const q=qrcode(0,'M');q.addData('ZYQR:'+it.product_code);q.make();const n=q.getModuleCount(),u=60/n;
   s+=x+' '+(y-111)+' 174 111 re S ';for(let r=0;r<n;r++)for(let col=0;col<n;col++)if(q.isDark(r,col))s+=(x+57+col*u).toFixed(2)+' '+(y-20-(r+1)*u).toFixed(2)+' '+u.toFixed(2)+' '+u.toFixed(2)+' re f ';
   const t=(txt,dy,sz)=>{s+='BT /F1 '+sz+' Tf '+(x+87-txt.length*sz*0.3).toFixed(1)+' '+(y-dy)+' Td ('+pdfText(txt)+') Tj ET '};const L=[''];it.name.split(/\s+/).forEach(w=>{const c=L[L.length-1];if(c&&(c+' '+w).length>32)L.push(w);else L[L.length-1]=c?c+' '+w:w});t(shop.slice(0,28),13,8);t(it.product_code,90,it.product_code.length>18?8.5:10);L.slice(0,2).forEach((l,j)=>t(l.slice(0,32),99+j*8,7.5))});pages.push(s)}
 return new Blob([pdfDoc(pages)],{type:'application/pdf'})}
function Codes({c,sid,shop}){const{api,flash}=c;const[L,setL]=useState(null),[open,setOpen]=useState(false),[many,setMany]=useState(false);
 const load=async()=>{try{setL(await api.codes(sid))}catch(e){flash('Codes indisponibles : vérifie ta connexion')}};useEffect(()=>{setL(null);if(open)load()},[open,sid]);
 const save=async(i,patch)=>{try{await api.setItem(i.id,patch);flash('Enregistré');window.dispatchEvent(new Event('online'))}catch(e){flash(e.code==='23505'?'Ce code existe déjà dans la boutique':e.code==='23514'?'Code invalide : 4 à 24 lettres, chiffres ou tirets':'Non enregistré')}load()};
 const exp=()=>{const list=(L||[]).filter(i=>i.is_active).flatMap(i=>Array(many?Math.max(1,i.qty):1).fill(i)).slice(0,210);if(!list.length)return flash('Aucun article actif');
  const f=new File([labelsPdf(list,shop)],'zyqr-etiquettes.pdf',{type:'application/pdf'});if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).catch(()=>{});else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.appendChild(a);a.click();a.remove()}};
 return h`<div class="card"><h3>Codes et étiquettes QR</h3><button class="chip" onClick=${()=>setOpen(!open)}>${open?'Fermer':'Gérer les codes'}</button>
 ${open&&h`<div>${L&&!L.length&&h`<div class="lb">Aucun article.</div>`}${(L||[]).map(i=>h`<div class="it" key=${i.id}><div class="f1"><b>${i.name}</b><input aria-label="Code produit" key=${i.product_code} defaultValue=${i.product_code} onBlur=${e=>{const x=e.target.value.trim().toUpperCase();if(x&&x!==i.product_code)save(i,{product_code:x})}}/></div><button class="chip" onClick=${()=>save(i,{is_active:!i.is_active})}>${i.is_active?'Actif':'Inactif'}</button></div>`)}
  <label class="cert"><input type="checkbox" checked=${many} onChange=${e=>setMany(e.target.checked)}/> Une étiquette par unité en stock (210 au plus)</label><button class="btn" onClick=${exp}>Exporter les étiquettes (PDF)</button></div>`}</div>`}
function makeReport(kind,csv,days){const R=csvRows(csv),title='Rapport ZyQR - '+(days===1?"aujourd'hui":days+' jours'),base='zyqr-rapport-'+new Date().toLocaleDateString('en-CA');
 if(kind==='xls')return new File([csv],base+'.csv',{type:'text/csv'});
 const cols=[0,1,3,4,5,7,9,11],w=[10,5,16,12,9,20,9,20],S=summary(R);
 if(kind==='pdf'){const line=r=>cols.map((c,i)=>String(r[c]||'').slice(0,w[i]).padEnd(w[i])).join(' ');return new File([makePdf(title,[...S,'',line(R[0].map(h=>h.replace(' (F CFA)',''))),...R.slice(1).map(line)])],base+'.pdf',{type:'application/pdf'})}
 const e=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');
 return new File(['\ufeff<html><head><meta charset="utf-8"></head><body style="font-family:Arial"><h2>'+e(title)+'</h2><p>'+S.map(e).join('<br>')+'</p><table border="1" cellspacing="0" cellpadding="3" style="font-size:9pt;border-collapse:collapse">'+R.map(r=>'<tr>'+cols.map(c=>'<td>'+e(r[c]||'')+'</td>').join('')+'</tr>').join('')+'</table></body></html>'],base+'.doc',{type:'application/msword'})}
function AdminTools({c}){const{api,flash}=c;const[acc,setAcc]=useState(null),[log,setLog]=useState(null),[bz,setBz]=useState(false);
 const run=async f=>{setBz(true);try{await f()}catch(e){flash('Action impossible : vérifie ta connexion')}setBz(false)};
 const accounts=()=>run(async()=>setAcc(await api.accounts()));
 const backup=()=>run(async()=>{const d=await api.backup();const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(d)],{type:'application/json'}));a.download='zyqr-sauvegarde-'+new Date().toLocaleDateString('en-CA')+'.json';document.body.appendChild(a);a.click();a.remove();flash('Sauvegarde téléchargée')});
 return h`<div class="card"><${Reports} c=${c}/></div>
 <div class="card"><h3>Sauvegarde</h3><div class="lb">Boutiques, articles, opérations, dettes et comptes, sans les codes. Garde ce fichier en lieu sûr.</div><button class="btn" style="margin-top:8px" disabled=${bz} onClick=${backup}>Télécharger la sauvegarde</button></div>
 <div class="card"><h3>Comptes et WhatsApp</h3><button class="btn gh" disabled=${bz} onClick=${accounts}>Voir tous les comptes</button>${acc&&acc.map(p=>h`<div key=${p.id} style="border-top:1px solid var(--bd);padding-top:8px;margin-top:8px"><b>${p.full_name}</b> · ${p.role}<${Sheet} c=${c} p=${p} done=${accounts}/></div>`)}</div>
 <div class="card"><h3>Journal d’activité</h3><button class="btn gh" disabled=${bz} onClick=${()=>run(async()=>setLog(await api.journal()))}>Voir les 30 dernières actions</button>${log&&(log.length?log.map(l=>h`<div class="it" key=${l.id}><div class="f1">${l.action} · ${l.entity}<div class="lb">${new Date(l.created_at).toLocaleString('fr-FR')}</div></div></div>`):h`<div class="lb">Aucune action enregistrée.</div>`)}</div>`}
// Fiche boutique : dernier ticket, ventilation, contacts
function ShopSheet({c,s,pick,isolated,redo,pdf,close}){const{api,flash}=c;const[d,setD]=useState(null);
 useEffect(()=>{let on=true;api.shopSheet(s.id).then(x=>on&&setD(x)).catch(()=>on&&flash('Détail indisponible : vérifie ta connexion'));return()=>{on=false}},[s.id,s.sync]);
 const sales=d?d.tx.filter(x=>x.kind==='sale'):[],top=sales[0],T=top?sales.filter(x=>x.occurred_at===top.occurred_at&&x.seller===top.seller):[],V={};T.forEach(x=>V[x.mode]=(V[x.mode]||0)+ +x.amount);
 return h`<${Modal} t=${s.name} x=${close}>${!d?h`<div class="lb">Chargement…</div>`:h`<div>
 ${pick&&h`<button class="btn" onClick=${()=>{pick(isolated?'all':s.id);close()}}>${isolated?'Quitter l’isolement':'Isoler cette boutique'}</button>`}
 <h3>Dernier ticket</h3>${top?h`<div class="lb">${new Date(top.occurred_at).toLocaleString('fr-FR')} · ${top.seller||'vendeur inconnu'}</div><b>${fmt(T.reduce((a,x)=>a+ +x.amount,0))}</b>${Object.entries(V).map(([k,v])=>h`<div class="row sp" key=${k}><span>${MODES[k]||k}</span><b>${fmt(v)}</b></div>`)}`:h`<div class="lb">Aucune vente.</div>`}
 <h3>Équipe</h3>${d.team.map(p=>h`<div class="row sp" key=${p.id}><span>${p.full_name}</span><span><a class="chip" href=${'tel:+'+digits(p.phone)}>Appeler</a><a class="chip" href=${wa('Bonjour '+p.full_name+', ',p.whatsapp||p.phone)} target="_blank" rel="noopener">WhatsApp</a></span></div>`)}
 <div class="row" style="margin-top:12px"><button class="btn gh" onClick=${redo}>Actualiser</button><button class="btn gh" onClick=${pdf}>Exporter PDF</button></div></div>`}<//>`}
// Tableau de bord : totaux calcules par la base, meme ecran pour l'administrateur et le patron
function HBars({rows,color}){const t=sum(rows,r=>r[1]);const mx=Math.max(1,...rows.map(r=>r[1]));
 return !t?h`<div class="lb">Aucune donnée sur cette période.</div>`:h`<div>${rows.map(([n,v])=>h`<div class="hb" key=${n}><div class="row sp"><span>${n}</span><b>${fmt(v)} · ${Math.round(v*100/t)} %</b></div><i style=${'width:'+Math.max(0,v*100/mx)+'%;background:'+(color||'#0A2A5E')}></i></div>`)}</div>`}
function Curve({s}){if(!s.length)return h`<div class="lb">Aucune vente sur cette période.</div>`;
 let a=0,b=0;const P=s.map(x=>[a+=+x.ca,b+=+x.m]),mx=Math.max(1,a),X=i=>P.length<2?150:i*300/(P.length-1),Y=v=>100-Math.max(0,v)*95/mx,line=k=>(P.length<2?[P[0],P[0]]:P).map((p,i)=>(P.length<2?i*300:X(i))+','+Y(p[k])).join(' ');
 return h`<div><svg viewBox="0 0 300 102" style="width:100%"><polyline points=${line(0)} fill="none" stroke="#0A2A5E" stroke-width="2.5"/><polyline points=${line(1)} fill="none" stroke="#0E9F6E" stroke-width="2.5"/></svg><div class="row sp lb"><span>${s[0].d}</span><span>${s[s.length-1].d}</span></div><div class="lb">Bleu : ventes cumulées ${fmt(a)}. Vert : marge connue ${fmt(b)}.</div></div>`}
function Dash({c,fixed,pick}){const{api,flash,me}=c,adm=me.role==='admin';
 const shop=fixed||'',[per,setPer]=useState('all'),[from,setFrom]=useState(''),[to,setTo]=useState(''),[D,setD]=useState(null),[er,setEr]=useState(''),[sort,setSort]=useState('ca'),[items,setItems]=useState([]),[loss,setLoss]=useState({item:'',q:'',r:'casse'}),[bz,setBz]=useState(false),[n,setN]=useState(0),[prev,setPrev]=useState(null),[sh,setSh]=useState(null),[kp,setKp]=useState(null),[hot,setHot]=useState([]);
 const ago=d=>new Date(Date.now()-d*864e5).toLocaleDateString('en-CA',{timeZone:'Africa/Douala'});
 const range=per==='all'?[null,null]:per==='c'?[from||null,to||null]:[ago(+per),ago(0)];
 const sid=adm?shop:me.shop_id;
 useEffect(()=>{let on=true;setEr('');api.dashboard(adm?shop:null,range[0],range[1]).then(d=>{if(on)setD(d)}).catch(()=>{if(on)setEr('Tableau de bord indisponible : vérifie ta connexion.')});return()=>{on=false}},[shop,per,from,to,n]);
 useEffect(()=>{if(sid)api.dashItems(sid).then(setItems).catch(()=>{});else setItems([])},[sid,n]);
 useEffect(()=>{let t;const f=e=>{setHot(e.detail||[]);setN(x=>x+1);clearTimeout(t);t=setTimeout(()=>setHot([]),2000)};window.addEventListener('zyqr-live',f);return()=>{clearTimeout(t);window.removeEventListener('zyqr-live',f)}},[]);
 useEffect(()=>{let on=true;setPrev(null);if(per!=='all'&&per!=='c')api.dashboard(adm?shop:null,ago(2*+per+1),ago(+per+1)).then(d=>on&&setPrev(d)).catch(()=>{});return()=>{on=false}},[shop,per,n]);
 const run=async(f,ok)=>{setBz(true);try{await f();flash(ok);setN(n+1)}catch(e){flash('Action impossible : '+(e.message||'connexion'))}setBz(false)};
 const filters=h`<div class="row dflt"><select aria-label="Période" value=${per} onChange=${e=>setPer(e.target.value)}>${[['all','Depuis la création'],['0','Aujourd’hui'],['6','7 jours'],['29','30 jours'],['c','Plage personnalisée']].map(([k,l])=>h`<option key=${k} value=${k}>${l}</option>`)}</select></div>
 ${per==='c'&&h`<div class="row"><input type="date" aria-label="Du" value=${from} onChange=${e=>setFrom(e.target.value)}/><input type="date" aria-label="Au" value=${to} onChange=${e=>setTo(e.target.value)}/></div>`}
 <div class="lb">Période : ${range[0]||'création'} → ${range[1]||'aujourd’hui'}</div>`;
 if(!D)return h`<div>${filters}<div class="card lb">${er||'Chargement…'}</div></div>`;
 const v=k=>+D[k]||0,unk=v('ca')-v('known'),lost=v('losses')+v('gaps'),net=v('margin')-v('expenses')-lost,cogs=v('known')-v('margin'),pct=(a,b)=>b>0?Math.round(a*1000/b)/10:0;
 const K=[['Chiffre d’affaires',fmt(v('ca')),adm&&!shop?D.shops.length+' boutique(s)':'Ventes','#1D4ED8'],['Bénéfice net estimé',fmt(net),'Marge '+pct(net,v('known'))+' % du connu','#0E9F6E'],['Pertes et écarts',fmt(lost),'Casse, périmés, caisse','#FF7A00'],['Créances clients',fmt(v('due')),'Recouvré '+pct(v('repaid'),v('repaid')+v('due'))+' % (cumul)','#5B3FE0']];
 const pyr=[['Pertes et écarts',lost,'#FF7A00'],['Dépenses',v('expenses'),'#5B3FE0'],['Bénéfice net',net,'#0E9F6E'],['Coût d’achat',cogs,'#0A2A5E']];
 const S=[...D.shops].sort((x,y)=>sort==='name'?x.name.localeCompare(y.name):y[sort]-x[sort]);
 const pdfOut=()=>{const line=(a,b)=>a.padEnd(34).slice(0,34)+b;const L=['Période : '+(range[0]||'création')+' -> '+(range[1]||"aujourd'hui"),'',...K.map(k=>line(k[0],k[1])),line('Ventes sans coût (bénéfice N/D)',fmt(unk)),'','Boutique              Ventes          Net             Pertes',...S.map(s=>s.name.slice(0,20).padEnd(22)+fmt(s.ca).padEnd(16)+fmt(s.net).padEnd(16)+fmt(s.pertes))];
  const f=new File([makePdf('ZyQR - Tableau de bord',L)],'zyqr-tableau-de-bord.pdf',{type:'application/pdf'});if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).catch(()=>{});else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.appendChild(a);a.click();a.remove()}};
 const trend=(a,b)=>!prev||!+b?'':(a>=b?' ▲ ':' ▼ ')+Math.abs(Math.round((a-b)*100/b))+' %';
 return h`<div class="db">${sh&&h`<${ShopSheet} c=${c} s=${D.shops.find(x=>x.id===sh)||{id:sh,name:'Boutique'}} pick=${pick} isolated=${shop===sh} redo=${()=>setN(n+1)} pdf=${pdfOut} close=${()=>setSh(null)}/>`}${kp!==null&&h`<${Modal} t=${K[kp][0]} x=${()=>setKp(null)}><h3>${K[kp][1]}</h3><div class="lb">${K[kp][2]}</div>${D.shops.map(s=>h`<div class="row sp" key=${s.id}><span>${s.name}</span><b>${[fmt(s.ca),fmt(s.net),fmt(s.pertes),'—'][kp]}</b></div>`)}${kp===3&&h`<div class="lb">Le détail par client est dans Dettes.</div>`}<//>`}${filters}${er&&h`<div class="er">${er}</div>`}<div class="lb">Calculé à ${new Date(D.at).toLocaleTimeString('fr-FR')}</div>
 <div class="kg">${K.map(([t,val,s,col])=>h`<div class="kc" role="button" tabindex="0" onClick=${()=>setKp(K.findIndex(k=>k[0]===t))} key=${t} style=${'border-left-color:'+col}><span>${t}</span><b style=${'color:'+(String(val).startsWith('-')?'#B91C1C':col)}>${val}</b><small>${s}${t===K[0][0]&&prev?trend(v('ca'),+prev.ca):''}</small></div>`)}</div>
 ${unk>0&&h`<div class="card"><b>À régulariser : ${fmt(unk)}</b><div class="lb">Ventes hors liste ou sans prix d’achat. Leur bénéfice est inconnu (N/D).</div></div>`}
 <div class="card"><h3>Ventes et marge</h3><${Curve} s=${D.series}/></div>
 <div class="card"><h3>Coûts et rentabilité</h3>${v('known')||lost||v('expenses')?pyr.map(([t,val,col],i)=>h`<div class="py" key=${t}><i style=${'width:'+(34+i*22)+'%;background:'+col}></i><span>${t} : <b>${fmt(val)}</b>${v('known')>0?' ('+pct(val,v('known'))+' %)':''}</span></div>`):h`<div class="lb">Aucune donnée sur cette période.</div>`}<div class="lb">Pourcentages des ventes à coût connu : ${fmt(v('known'))}.</div></div>
 <div class="card"><h3>Modes de règlement</h3><${HBars} rows=${Object.entries(D.modes).map(([k,x])=>[MODES[k]||k,+x])} color="#FF7A00"/></div>
 ${adm&&!shop&&h`<div class="card"><h3>Ventes par boutique</h3><${HBars} rows=${D.shops.map(s=>[s.name,+s.ca])}/></div>`}
 <div class="card"><h3>Ventes par catégorie</h3><${HBars} rows=${D.cats.map(x=>[x.n,+x.v])} color="#0E9F6E"/></div>
 <div class="card"><h3>10 articles les plus vendus</h3><${HBars} rows=${D.top.map(x=>[x.n,+x.v])}/></div>
 <div class="card"><h3>Comparatif des boutiques</h3><div style="overflow-x:auto"><table class="tb2"><tr>${[['name','Boutique'],['ca','Ventes'],['net','Net'],['pertes','Pertes']].map(([k,l])=>h`<th key=${k} onClick=${()=>setSort(k)}>${l}${sort===k?' ▾':''}</th>`)}<th>Dernière synchro</th></tr>${S.map(s=>h`<tr key=${s.id} class=${hot.includes(s.id)?'hot':''} onClick=${()=>setSh(s.id)}><td><button class="chip">${s.name}</button>${s.active?'':' (inactive)'}</td><td>${fmt(s.ca)}${trend(+s.ca,+((prev&&prev.shops.find(x=>x.id===s.id))||{}).ca)}</td><td>${fmt(s.net)}</td><td>${fmt(s.pertes)}</td><td>${s.sync?new Date(s.sync).toLocaleString('fr-FR'):'jamais'}</td></tr>`)}</table></div><button class="btn" style="margin-top:8px" onClick=${pdfOut}>Exporter en PDF</button></div>
 ${sid?h`${adm&&h`<${Codes} c=${c} sid=${sid} shop=${(D.shops.find(x=>x.id===sid)||{}).name||'Boutique'}/>`}<div class="card"><h3>Déclarer une perte</h3><select value=${loss.item} onChange=${e=>setLoss({...loss,item:e.target.value})}><option value="">Choisir un article</option>${items.map(i=>h`<option key=${i.id} value=${i.id}>${i.name} (${i.qty})</option>`)}</select><div class="row"><input inputMode="numeric" placeholder="Quantité" value=${loss.q} onChange=${e=>setLoss({...loss,q:e.target.value.replace(/\D/g,'')})}/><select value=${loss.r} onChange=${e=>setLoss({...loss,r:e.target.value})}><option value="casse">Casse</option><option value="perime">Périmé</option></select></div>
  <button class="btn" style="margin-top:8px" disabled=${bz||!loss.item||!+loss.q} onClick=${()=>run(async()=>{await api.loss(sid,loss.item,+loss.q,loss.r);setLoss({item:'',q:'',r:'casse'});window.dispatchEvent(new Event('online'))},'Perte enregistrée')}>Enregistrer la perte</button></div>
 <div class="card"><h3>Catégories des articles</h3>${!items.length&&h`<div class="lb">Aucun article.</div>`}${items.map(i=>h`<div class="row sp" key=${i.id}><span>${i.name}</span><input style="max-width:150px" list="cats" placeholder="Catégorie" defaultValue=${i.category||''} onBlur=${e=>{const x=e.target.value.trim();if(x!==(i.category||''))run(()=>api.setCategory(i.id,x),'Catégorie enregistrée')}}/></div>`)}<datalist id="cats">${['Alimentaire','Boissons','Hygiène','Électroménager','Habillement','Divers'].map(x=>h`<option key=${x} value=${x}></option>`)}</datalist></div>`:h`<div class="card lb">Choisis une boutique pour déclarer une perte ou classer ses articles.</div>`}</div>`}
function Reports({c}){const{me,api,flash}=c;const[days,setDays]=useState(1),[file,setFile]=useState(null),[bz,setBz]=useState(false);
 const prep=async k=>{setBz(true);setFile(null);try{const r=await api.exportRows(me.role==='admin'?null:me.shop_id,days);if(!r.tx.length)flash('Aucune opération sur cette période');else setFile(makeReport(k,buildCsv(r),days))}catch(e){flash('Rapport impossible : vérifie ta connexion')}setBz(false)};
 const down=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
 const can=file&&navigator.canShare&&navigator.canShare({files:[file]});
 return h`<div style="margin-top:14px"><b>Rapports</b><${Chips} o=${[[1,'Aujourd’hui'],[7,'7 jours'],[30,'30 jours']]} v=${days} f=${d=>{setDays(d);setFile(null)}}/>
 <div class="row" style="margin-top:8px">${[['pdf','PDF'],['doc','Word'],['xls','Excel']].map(([k,l])=>h`<button key=${k} class="btn gh" disabled=${bz} onClick=${()=>prep(k)}>${l}</button>`)}</div>
 ${file&&h`<div class="lb" style="margin-top:8px">${file.name} est prêt.</div><div class="row">${can&&h`<button class="btn" onClick=${()=>navigator.share({files:[file]}).catch(()=>{})}>Envoyer</button>`}<button class="btn gh" onClick=${down}>Télécharger</button></div>`}</div>`}
const transient=e=>!e||!e.code||/^PGRST30/.test(e.code)||/JWT|network|fetch|Failed|timeout/i.test(e.message||'');
function makeApi(){
 const sb=window.supabase.createClient(SB_URL,SB_KEY,{global:{fetch:(u,o)=>{const k=new AbortController(),t=setTimeout(()=>k.abort(),20000);return fetch(u,{...o,signal:k.signal}).finally(()=>clearTimeout(t))}},auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
 const must=async q=>{const{data,error}=await q;if(error)throw error;return data};
 const all=async mk=>{let o=[],i=0;for(;;){const d=await must(mk().range(i,i+999));o=o.concat(d||[]);if(!d||d.length<1000)return o;i+=1000}};
 const tok=async()=>{const{data}=await sb.auth.getSession();return data.session?data.session.access_token:null};
 const fn=async(name,body,t)=>{const r=await fetch(SB_URL+'/functions/v1/'+name,{method:'POST',headers:{'Content-Type':'application/json',apikey:SB_KEY,Authorization:'Bearer '+(t||SB_KEY)},body:JSON.stringify(body)});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||('Erreur '+r.status));return j};
 const by=(a,k)=>a.reduce((m,x)=>((m[x[k]]=m[x[k]]||[]).push(x),m),{});
 const up=(t,row,on)=>must(sb.from(t).upsert(row,{onConflict:on||'id',ignoreDuplicates:true}));
 return{
  kept:()=>{try{return JSON.parse(localStorage.getItem('sb-dgqmucserptxhlspixdd-auth-token'))}catch(e){return null}},
  session:async()=>{const k=()=>{try{return JSON.parse(localStorage.getItem('sb-dgqmucserptxhlspixdd-auth-token'))}catch(e){return null}};if(navigator.onLine===false)return k();const{data,error}=await sb.auth.getSession();return data.session||(error&&error.name==='AuthRetryableFetchError'?k():null)},
  login:async(p,c)=>{const{error}=await sb.auth.signInWithPassword({email:digits(p)+'@zendo.invalid',password:c});if(error)throw error},
  logout:()=>sb.auth.signOut(),
  me:()=>must(sb.rpc('me')),
  details:async(col,v)=>must(sb.from('profiles').select('id,full_name,email,city,district,whatsapp,whatsapp_confirmed_at,zyqr_id').eq(col,v)),
  setDetails:async(d,phone)=>{const{data,error}=await sb.rpc('set_details',{p_email:d.email||'',p_city:d.city||'',p_district:d.district||'',p_whatsapp:d.whatsapp||'',p_phone:phone||null});if(error)throw error;return data},
  accounts:async()=>must(sb.from('profiles').select('id,full_name,role,phone,email,city,district,whatsapp,whatsapp_confirmed_at,zyqr_id').order('full_name')),
  journal:async()=>must(sb.from('audit_log').select('id,action,entity,created_at').order('id',{ascending:false}).limit(30)),
  backup:async()=>{const t={};for(const[n,cols]of[['shops','*'],['items','*'],['transactions','*'],['debts','*'],['daily_closures','*'],['payment_accounts','*'],['stock_movements','*'],['profiles','id,shop_id,role,full_name,phone,email,city,district,whatsapp,zyqr_id']]){const r=[];for(let i=0;;i+=1000){const p=await must(sb.from(n).select(cols).order('id').range(i,i+999));r.push(...p);if(p.length<1000)break}t[n]=r}return{date:new Date().toISOString(),tables:t}},
  dashboard:async(s,a,b)=>must(sb.rpc('dashboard',{p_shop:s||null,p_from:a,p_to:b})),
  dashItems:async s=>must(sb.from('items').select('id,name,qty,category').eq('shop_id',s).order('name')),
  loss:async(s,item,q,reason)=>{await must(sb.from('stock_movements').insert({id:crypto.randomUUID(),shop_id:s,item_id:item,delta:-q,reason}))},
  setCategory:async(id,v)=>{await must(sb.from('items').update({category:v||null}).eq('id',id))},
  codes:async s=>must(sb.from('items').select('id,name,qty,product_code,is_active').eq('shop_id',s).order('name')),
  setItem:async(id,patch)=>{const{error}=await sb.from('items').update(patch).eq('id',id);if(error)throw error},
  shopSheet:async s=>({tx:await must(sb.from('transactions').select('kind,mode,amount,seller,occurred_at').eq('shop_id',s).order('occurred_at',{ascending:false}).limit(60)),team:await must(sb.from('profiles').select('id,full_name,phone,whatsapp').eq('shop_id',s).eq('active',true))}),
  live:cb=>sb.channel('zyqr-live').on('postgres_changes',{event:'*',schema:'public',table:'transactions'},cb).on('postgres_changes',{event:'*',schema:'public',table:'stock_movements'},cb).subscribe(),
  unlive:ch=>sb.removeChannel(ch),
  confirmWa:async id=>{const{error}=await sb.rpc('confirm_whatsapp',{p_id:id});if(error)throw error},
  myPhoto:async uid=>((await must(sb.from('profiles').select('photo').eq('id',uid).single())).photo||''),
  setPhoto:async(p,phone)=>{const{error}=await sb.rpc('set_photo',{p_photo:p,p_phone:phone||null});if(error)throw error},
  setCode:async c=>{const{error}=await sb.auth.updateUser({password:c});if(error)throw error},
  checkCode:async c=>{const{data}=await sb.auth.getSession();const e=data.session&&data.session.user&&data.session.user.email;if(!e)throw new Error('Session introuvable');const{error}=await sb.auth.signInWithPassword({email:e,password:c});if(error)throw new Error('Code actuel incorrect')},
  setName:async n=>{const{data}=await sb.auth.getSession(),u=data.session&&data.session.user;if(!u)throw new Error('Session introuvable');const{error}=await sb.from('profiles').update({full_name:n}).eq('id',u.id);if(error)throw error},
  closures:async(sid,d)=>{const{data,error}=await sb.from('daily_closures').select('day,expected_cash,counted_cash').eq('shop_id',sid).gte('day',new Date(Date.now()-d*864e5).toLocaleDateString('en-CA'));if(error)throw error;return data||[]},
  history:async(sid,d)=>{const{data,error}=await sb.rpc('shop_history',{p_shop:sid,p_days:d});if(error)throw error;return data||[]},
  dayTx:async(sid,day)=>{const a=new Date(day+'T00:00:00+01:00'),b=new Date(a.getTime()+864e5);const{data,error}=await sb.from('transactions').select('id,kind,mode,amount,note,party,seller,occurred_at').eq('shop_id',sid).gte('occurred_at',a.toISOString()).lt('occurred_at',b.toISOString()).order('occurred_at',{ascending:false}).limit(300);if(error)throw error;return data||[]},
  updateShop:async(id,p)=>{const{error}=await sb.from('shops').update(p).eq('id',id);if(error)throw error},
  manage:async b=>fn('manage-users',b,await tok()),
  setup:b=>fn('setup-admin',b),
  pullShop:async(sid,days)=>{const since=new Date(Date.now()-days*864e5).toISOString(),today=new Date().toLocaleDateString('en-CA');
   const[shop,items,accts,sellers,debts,tx,clo]=await Promise.all([must(sb.from('shops').select('*').eq('id',sid).single()),
    all(()=>sb.from('items').select('*').eq('shop_id',sid).eq('active',true).order('name').order('id')),
    all(()=>sb.from('payment_accounts').select('*').eq('shop_id',sid).order('created_at').order('id')),
    all(()=>sb.from('sellers').select('name').eq('shop_id',sid).eq('active',true).order('name')),
    all(()=>sb.from('debts').select('*').eq('shop_id',sid).gt('amount',0).order('opened_at').order('id')),
    all(()=>sb.from('transactions').select('*').eq('shop_id',sid).gte('occurred_at',since).order('occurred_at',{ascending:false}).order('id')),
    must(sb.from('daily_closures').select('counted_cash').eq('shop_id',sid).eq('day',today).maybeSingle())]);
   return mapShop(shop,items,accts,sellers,debts,tx,clo)},
  adminPull:async()=>{const since=new Date(Date.now()-35*864e5).toISOString();
   const[shops,items,debts,tx,staff]=await Promise.all([all(()=>sb.from('shops').select('*').order('created_at').order('id')),
    all(()=>sb.from('items').select('*').eq('active',true).order('shop_id').order('id')),
    all(()=>sb.from('debts').select('*').gt('amount',0).order('shop_id').order('id')),
    all(()=>sb.from('transactions').select('*').gte('occurred_at',since).order('occurred_at',{ascending:false}).order('id')),
    all(()=>sb.from('profiles').select('id,role,shop_id,full_name,phone,active').order('created_at').order('id'))]);
   const I=by(items,'shop_id'),D=by(debts,'shop_id'),X=by(tx,'shop_id'),P=by(staff,'shop_id');
   return shops.map(s=>({...mapShop(s,I[s.id]||[],[],[],D[s.id]||[],X[s.id]||[],null),staff:P[s.id]||[]}))},
  apply:async op=>{switch(op.k){
   case'item_new':await up('items',op.row);if(op.q>0)await up('stock_movements',{id:op.mid,shop_id:op.row.shop_id,item_id:op.row.id,delta:op.q,reason:'initial'});break;
   case'item_upd':await must(sb.from('items').update(op.patch).eq('id',op.id));break;
   case'stock':await up('stock_movements',op.row);break;
   case'tx':await up('transactions',op.row);break;
   case'tx_verify':await must(sb.from('transactions').update({verified:true}).eq('id',op.id));break;
   case'acct_new':await up('payment_accounts',op.row);break;
   case'acct_upd':await must(sb.from('payment_accounts').update(op.patch).eq('id',op.id));break;
   case'settings':await must(sb.rpc('update_shop_settings',op.args));break;
   case'reopen':await must(sb.from('daily_closures').delete().eq('shop_id',op.sid).eq('day',new Date().toLocaleDateString('en-CA')));break;
 case'closure':{const{id,...row}=op.row;await must(sb.from('daily_closures').upsert(row,{onConflict:'shop_id,day'}))};break}},
  exportRows:async(sid,days)=>{const since=new Date(Date.now()-days*864e5).toISOString(),f=q=>sid?q.eq('shop_id',sid):q;
   const[tx,items,shops]=await Promise.all([all(()=>f(sb.from('transactions').select('*').gte('occurred_at',since).order('occurred_at',{ascending:false}).order('id'))),all(()=>f(sb.from('items').select('id,name').order('id'))),all(()=>sb.from('shops').select('id,name').order('id'))]);return{tx,items,shops}},
  shopUpdate:(id,p)=>must(sb.from('shops').update(p).eq('id',id)),
  createShop:async row=>(await must(sb.from('shops').insert(row).select('id').single())).id,
  resetShop:(sid,keep,o,g)=>must(sb.rpc('reset_shop',{sid,keep_items:keep,opening:o,goal:g}))}}
const api=window.__ZyQR_API__||makeApi();
if(window.__ZyQR_API__)window.__ZyQR_T={mapShop,diffOps,txRow,cashBal,buildCsv};
function watch(T){const by={},out=[];let bad=0,late=0;T.forEach(x=>{if(String(x.flag||'').includes('apres_cloture'))late++;if(x.t!=='v')return;if(String(x.flag||'').includes('prix_anormal'))bad++;if(!x.item){out.push('Hors liste : '+(x.note||'vente libre')+' · '+fmt(x.amt)+' ('+(x.seller||'?')+')');return}const d=x.lp&&x.qty?x.lp*x.qty-x.amt-(x.so||0):0;if(d>0)by[x.seller||'?']=(by[x.seller||'?']||0)+d});
 return[...Object.keys(by).map(k=>'Remises de '+k+' : '+fmt(by[k])),...(late?['Opérations après la clôture : '+late]:[]),...(bad?['Prix anormaux signalés par le serveur : '+bad]:[]),...out]}
function Tiles({c}){const T=[['Mes Ventes',fmt(c.tot),'#1D6FE5','ops'],['Mon Stock',c.S.items.length+' articles','#0E9F6E','stock'],['Mes Dettes',fmt(c.dueC),'#F28C13','debt'],...(c.mgr?[['Historique','Voir','#5B3FE0','hist']]:[])];
 return h`<div class="card"><b>Bonjour, ${(c.me&&c.me.name)||''}</b><div class="lb">Bienvenue sur ZyQR</div></div>${c.mgr&&h`<button class="btn dbb" onClick=${()=>c.go('dash')}>Tableau de bord complet</button>`}<div class="tls">${T.map(([t,v,col,to])=>h`<button key=${to} style=${'background:'+col} onClick=${()=>c.go(to)}><span>${t}</span><b>${v}</b></button>`)}</div>`}
function Home({c}){const{S,T,tot,exp,profit,byc,alerts,dueC}=c,goal=S.goal!=null?S.goal:400000,pct=goal>0?Math.min(100,tot/goal*100):0;
 const rec=[...T].sort((a,b)=>b.ts-a.ts).slice(0,6),lab=x=>x.t==='v'?(c.nm(x.item)||'Vente')+(x.qty?' × '+x.qty:''):x.note;
 return h`<${F}><${Tiles} c=${c}/>
 ${c.mgr&&c.S.items.some(i=>i.q<0)&&h`<div class="card"><div class="lb">Stock négatif à vérifier</div>${c.S.items.filter(i=>i.q<0).map(i=>h`<div key=${i.id}>${i.n} : ${i.q}</div>`)}</div>`}${c.mgr&&watch(T).length>0&&h`<div class="card"><div class="lb">À surveiller aujourd’hui</div>${watch(T).map((l,n)=>h`<div key=${n}>${l}</div>`)}</div>`}
 <div class="card nvc"><div class="lb">Ventes du jour</div><div class="big lm">${fmt(tot)}</div>
 <div class="bar" style="margin:10px 0 6px"><i style=${'width:'+pct+'%'}/></div><div class="lb">${goal>0?Math.round(pct)+' % de l’objectif ('+fmt(goal)+')':'Objectif du jour non défini'}</div>
 <div class="row" style="margin-top:12px"><div class="f1"><div class="lb">Espèces</div><b>${fmt(byc('cash'))}</b></div><div class="f1"><div class="lb">Mobile Money</div><b>${fmt(byc('mtn')+byc('om'))}</b></div><div class="f1"><div class="lb">À crédit</div><b>${fmt(byc('credit'))}</b></div></div></div>
 <div class="g2">${c.mgr&&h`<div class="card"><div class="lb">Bénéfice estimé</div><div class="amt">${fmt(profit)}</div>${c.unkAmt>0&&h`<div class="lb" style="color:#FBBF24">N/D sur ${fmt(c.unkAmt)} de ventes (prix d’achat manquant)</div>`}</div>`}
 <div class="card"><div class="lb">Dépenses</div><div class="amt" style="color:#F87171">${fmt(exp)}</div></div>
 <div class="card" onClick=${()=>c.go('debt')}><div class="lb">Dettes clients</div><div class="amt">${fmt(dueC)}</div></div>
 <div class="card" onClick=${()=>c.go('stock')}><div class="lb">Alertes stock</div><div class="amt" style="color:#FBBF24">${alerts} article${alerts>1?'s':''}</div></div></div>
 <div class="card"><h3>Activité récente</h3>${!rec.length&&h`<div class="lb">Aucune opération enregistrée pour l’instant.</div>`}${rec.map(x=>h`<div class="it" key=${x.id}><div><div style="font-weight:600">${lab(x)}</div><div class="lb row" style="gap:6px;flex-wrap:wrap">${c.pend&&c.pend.has(x.id)?h`<span class="pd">En attente</span>`:null}${hm(x.ts)} · ${(x.mode==='mtn'||x.mode==='om')?h`<${BrL} m=${x.mode}/>`:MODES[x.mode].split(' (')[0]}${x.seller?' · '+x.seller:''}</div></div>
 <div class="amt" style=${'font-size:15px;color:'+(x.t==='d'||x.t==='s'?'#F87171':'#4ADE80')}>${x.t==='d'||x.t==='s'?'−':'+'}${fmt(x.amt)}</div></div>`)}</div><button class="btn gh" style="margin-top:12px" onClick=${()=>c.go('hist')}>Historique des journées</button><//>`}

function Ops({c}){const{S,up,flash}=c;
 const[k,setK]=useState('d'),[amt,setAmt]=useState(''),[mode,setMode]=useState('cash'),[phone,setPhone]=useState(''),[ref,setRef]=useState(''),[acct,setAcct]=useState(''),[item,setItem]=useState(''),[qty,setQty]=useState(1),[seller,setSeller]=useState(S.sellers.includes(c.me&&c.me.name)?c.me.name:(S.sellers[0]||'')),[client,setClient]=useState(''),[err,setErr]=useState(''),[own,setOwn]=useState(false);
 const mm=mode==='mtn'||mode==='om',accs=S.accts.filter(a=>a.on&&a.op===mode),acc=(accs.find(a=>a.id===acct)||accs[0]||{}).id||'',it=S.items.find(i=>i.id===item);
 const pick=(id,q)=>{setItem(id);setQty(q);const i=S.items.find(x=>x.id===id);if(i)setAmt(String(i.pu*q))},setq=n=>{n=Math.max(1,n);item?pick(item,n):setQty(n)};
 const save=()=>{const a=+amt;setErr('');
  if(!(a>0))return setErr('Saisissez un montant supérieur à zéro.');
  if(mm&&!acc)return setErr('Aucun numéro de réception actif : ajoute-le dans Caisse > Paramètres.');
  if(k==='v'&&mm&&S.set.reqPhone&&!phone.trim())return setErr('Le numéro du client déposant est obligatoire.');
  if(k==='v'&&mm&&S.set.reqRef&&!ref.trim())return setErr('La référence de transaction est obligatoire.');
  if(mode==='credit'&&!(own&&k==='d')&&!client.trim())return setErr(k==='v'?'Indiquez le nom du client pour une vente à crédit.':'Indiquez le fournisseur.');
  if(k==='v'&&it&&qty>it.q)return setErr('Stock insuffisant : '+it.q+' disponible(s).');
  const tx={id:uid(),t:k,mode,amt:a,ts:Date.now(),seller,client:client.trim(),m:0};
  if(k==='v')it?(tx.item=it.id,tx.qty=qty,tx.m=it.pa>0?a-it.pa*qty:0,mode==='credit'&&(tx.note=qty+' × '+it.n)):tx.m=0;else if(own&&c.mgr){tx.t='s';tx.own=true;tx.mode='cash';tx.note=client.trim()||'Retrait du patron'}else tx.note=client.trim()||'Dépense';
  if(mm){tx.phone=phone;tx.ref=ref;tx.acct=acc;tx.verified=!!ref.trim()}
  up(s=>{let debts=s.debts;if(tx.mode==='credit'){const kk=k==='v'?'c':'f',nm=client.trim(),ex=debts.find(d=>d.k===kk&&d.name.toLowerCase()===nm.toLowerCase());
   debts=ex?debts.map(d=>d===ex?{...d,amt:d.amt+a,days:0}:d):[...debts,{id:uid(),k:kk,name:nm,detail:(k==='v'&&it?qty+' × '+it.n+' · ':'')+'aujourd’hui',amt:a,days:0,phone:''}]}
   return{tx:[...s.tx,tx],debts,items:k==='v'&&it?s.items.map(i=>i.id===it.id?{...i,q:i.q-qty}:i):s.items}});
  flash((k==='v'?'Vente enregistrée : ':'Dépense enregistrée : ')+fmt(a));setAmt('');setPhone('');setRef('');setItem('');setQty(1);setClient('');setOwn(false)};
 return h`<${F}>
 <${Chips} o=${[['d','Dépense']]} v=${k} f=${setK}/>
 <div class="card"><label>Montant (F CFA)</label><input inputMode="numeric" placeholder="0" value=${amt} onChange=${e=>setAmt(e.target.value.replace(/\D/g,''))} style="font-size:24px;font-weight:800"/>
 <div class="chips" style="margin-top:8px">${[1000,5000,10000].map(n=>h`<button key=${n} class="chip" onClick=${()=>setAmt(String((+amt||0)+n))}>+${n.toLocaleString('fr-FR')}</button>`)}<button class="chip" onClick=${()=>setAmt('')}>Effacer</button></div>
 <label>Mode de paiement</label><${Chips} o=${MODE_OPTS} v=${mode} f=${setMode}/>
 ${mm&&h`<label>Numéro du client / déposant</label><input inputMode="tel" placeholder="6XX XX XX XX" value=${phone} onChange=${e=>setPhone(e.target.value)}/>
 <label>Référence SMS / ID transaction (facultatif)</label><input value=${ref} onChange=${e=>setRef(e.target.value)}/>
 <label>Compte de réception de la boutique</label><div class="row"><${Br} m=${mode}/><select value=${acc} onChange=${e=>setAcct(e.target.value)}>${accs.map(a=>h`<option key=${a.id} value=${a.id}>${MODES[a.op]} · ${a.num}</option>`)}</select></div>`}
 ${k==='v'&&h`<label>Vendeur</label><select value=${seller} onChange=${e=>setSeller(e.target.value)}>${S.sellers.map(s=>h`<option key=${s}>${s}</option>`)}</select>`}
 ${k==='d'&&c.mgr&&h`<label style="display:flex;gap:8px;align-items:center"><input type="checkbox" style="width:auto" checked=${own} onChange=${e=>setOwn(e.target.checked)}/>Argent pris par le patron (espèces)</label>`}
 <label>${k==='v'?'Client':'Motif / fournisseur'}</label><input placeholder=${k==='v'?'Nom du client (facultatif)':'Ex. : transport, électricité'} value=${client} onChange=${e=>setClient(e.target.value)}/>
 ${err&&h`<div class="er">${err}</div>`}</div>
 <button class="btn" onClick=${save}>Enregistrer</button><//>`}

// Panier non encaisse : garde sur le telephone, separe par compte et boutique
function useDraft(key,init){const[v,set]=useState(()=>{try{const x=localStorage.getItem(key);return x?JSON.parse(x):init}catch(e){return init}});
 useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(v))}catch(e){}},[key,v]);return[v,set]}
function Cart({c}){const{S,up,flash}=c;const DK='zyqr-draft-'+((c.me&&c.me.uid)||'')+'-'+((c.me&&c.me.shop_id)||S.shop)+'-';
 const[q,setQ]=useState(''),[cart,setCart]=useDraft(DK+'cart',{}),[pr,setPr]=useDraft(DK+'pr',{}),[mode,setMode]=useDraft(DK+'mode','cash'),[client,setClient]=useDraft(DK+'client',''),[phone,setPhone]=useState(''),[ref,setRef]=useState(''),[acct,setAcct]=useState(''),[seller,setSeller]=useState(S.sellers.includes(c.me&&c.me.name)?c.me.name:(S.sellers[0]||'')),[err,setErr]=useState('');
 const sold={};S.tx.forEach(x=>{if(x.t==='v'&&x.item)sold[x.item]=(sold[x.item]||0)+(x.qty||0)});
 const[ex,setEx]=useDraft(DK+'ex',[]),[hn,setHn]=useState(''),[hp,setHp]=useState(''),[hq,setHq]=useState('1'),[tt,setTt]=useDraft(DK+'tt',''),[cp,setCp]=useDraft(DK+'cp',''),[mo2,setMo2]=useDraft(DK+'mo2','mtn');
 const price=i=>(c.mgr||i.pmin>0)&&pr[i.id]!==undefined?+pr[i.id]:i.pu,lo=i=>c.mgr?0:(i.pmin>0?i.pmin:i.pu),lines=S.items.filter(i=>cart[i.id]>0),base=sum(lines,i=>price(i)*cart[i.id]),exTot=sum(ex,x=>x.p*x.q),total=base+exTot,due=tt?+tt:total,has=lines.length+ex.length>0;
 const[why,setWhy]=useState('');
 const addEx=()=>{if(!why)return setErr('Hors liste : choisis un motif.');if(!hn.trim()||!(+hp>0)||!(+hq>0))return setErr('Article hors liste : nom, prix et quantité requis.');setEx([...ex,{id:uid(),n:hn.trim(),p:+hp,q:+hq,why}]);setWhy('');setHn('');setHp('');setHq('1');setErr('')};
 const found=S.items.filter(i=>i.n.toLowerCase().includes(q.trim().toLowerCase())).sort((a,b)=>(sold[b.id]||0)-(sold[a.id]||0)).slice(0,20);
 const list=[...lines,...found.filter(i=>!(cart[i.id]>0)&&i.on!==false)];
 const set=(i,n)=>{n=Math.max(0,n);if(n>i.q){n=i.q;flash('Stock disponible : '+i.q)}setCart(o=>({...o,[i.id]:n}));setErr('')};
 const part=+cp||0,split=mode!=='credit'&&part>0&&part<due,pm=mode==='cash'&&split?mo2:mode,mm=pm==='mtn'||pm==='om',accs=S.accts.filter(a=>a.on&&a.op===pm),acc=(accs.find(a=>a.id===acct)||accs[0]||{}).id||'';
 const save=()=>{const nm=client.trim();
  if(!has)return setErr('Ajoute au moins un article.');
  if(lines.some(i=>!(price(i)>0)))return setErr('Chaque article du panier doit avoir un prix.');
  if(lines.some(i=>cart[i.id]>i.q))return setErr('Stock insuffisant : corrige les quantités.');
  const bad=!c.mgr&&lines.find(i=>price(i)<lo(i)||price(i)>i.pu);if(bad)return setErr(bad.n+' : prix autorisé entre '+fmt(lo(bad))+' et '+fmt(bad.pu)+'.');
  const floor=sum(lines,i=>lo(i)*cart[i.id])+exTot;if(tt&&(due>total||due<floor||!(due>0)))return setErr(floor===total?'Aucune remise autorisée : laisse « Total convenu » vide.':'Total convenu autorisé : de '+fmt(floor)+' à '+fmt(total)+'.');
  const cut=total-due,head=i=>(price(i)-lo(i))*cart[i.id],H=sum(lines,head),red=lines.map(i=>H>0?Math.floor(cut*head(i)/H):0);let left=cut-sum(red,x=>x);lines.forEach((i,k)=>{const a=Math.min(left,head(i)-red[k]);red[k]+=a;left-=a});
  if(mm&&!acc)return setErr('Aucun numéro de réception actif : ajoute-le dans Caisse > Paramètres.');
  if(mm&&S.set.reqPhone&&!phone.trim())return setErr('Le numéro du client déposant est obligatoire.');
  if(mm&&S.set.reqRef&&!ref.trim())return setErr('La référence de transaction est obligatoire.');
  if(pm==='credit'&&!nm)return setErr('Indique le nom du client pour une vente à crédit.');
  if(mode!=='credit'&&part>due)return setErr('Le montant saisi dépasse le total de '+fmt(due)+'.');const cash=split?(mode==='cash'?part:due-part):0;
  const detail=[...lines.map(i=>cart[i.id]+' × '+i.n),...ex.map(x=>x.q+' × '+x.n)].join(', '),ts=Date.now(),pay=mm?{phone,ref,acct:acc,verified:!!ref.trim()}:{};
  const txs=[...lines.map((i,k)=>{const amt=price(i)*cart[i.id]-red[k];return{id:uid(),t:'v',mode:pm,item:i.id,qty:cart[i.id],amt,lp:i.pu,m:i.pa>0?amt-i.pa*cart[i.id]:0,ts,seller,client:nm,note:pm==='credit'?detail:'',...pay}}),
   ...ex.map(x=>({id:uid(),t:'v',mode:pm,qty:x.q,amt:x.p*x.q,m:0,ts,seller,client:nm,note:(pm==='credit'?detail:x.q+' × '+x.n)+' · hors liste : '+(x.why||'non précisé'),...pay}))];
  const all=cash?splitCash(txs,cash):txs;
  up(s=>{let debts=s.debts;if(pm==='credit'){const owed=due-cash,ex=debts.find(d=>d.k==='c'&&d.name.toLowerCase()===nm.toLowerCase());
    debts=ex?debts.map(d=>d===ex?{...d,amt:d.amt+owed,days:0,detail}:d):[...debts,{id:uid(),k:'c',name:nm,detail,amt:owed,days:0,phone:''}]}
   return{tx:[...s.tx,...all],debts,items:s.items.map(i=>cart[i.id]>0?{...i,q:i.q-cart[i.id]}:i)}});
  flash('Vente enregistrée : '+fmt(due));setCart({});setPr({});setEx([]);setTt('');setCp('');setQ('');setMode('cash');setClient('');setPhone('');setRef('')};
 const num=e=>e.target.value.replace(/\D/g,'');
 return h`<${F}>
 <${ScanBox} c=${c} add=${x=>set(x,(cart[x.id]||0)+1)}/>
 <input placeholder="Rechercher un article" value=${q} onChange=${e=>setQ(e.target.value)} style="margin-bottom:10px"/>
 <div class="card">${!list.length&&h`<div class="lb">Aucun article. Ajoute-les dans Stocks.</div>`}${list.map(i=>{const n=cart[i.id]||0;return h`<div class="it" key=${i.id}><div class="f1"><b>${i.n}</b><div class="lb">${fmt(price(i))} · stock ${i.q}${i.pmin>0?' · min. '+fmt(i.pmin):''}</div>${n>0&&(c.mgr||i.pmin>0)&&h`<input aria-label="Prix unitaire convenu" inputMode="numeric" value=${pr[i.id]!==undefined?pr[i.id]:i.pu} onChange=${e=>setPr({...pr,[i.id]:num(e)})} style="width:110px;padding:6px;margin-top:4px"/>`}</div>
  ${n>0&&h`<button class="chip" aria-label="Retirer un" onClick=${()=>set(i,n-1)}>−</button><input aria-label="Quantité" inputMode="numeric" value=${n} onChange=${e=>set(i,+num(e)||0)} style="width:56px;text-align:center;padding:8px 4px"/>`}
  <button class="chip on" aria-label="Ajouter un" disabled=${i.q<=n} style=${i.q<=n?'opacity:.4':''} onClick=${()=>set(i,n+1)}>+</button></div>`})}</div>
 <div class="card"><label>Article hors liste</label><select aria-label="Motif hors liste" value=${why} onChange=${e=>{setWhy(e.target.value);setErr('')}}><option value="">Motif (obligatoire)</option>${['Sans étiquette','Article pas encore créé','Code illisible','Autre'].map(x=>h`<option key=${x} value=${x}>${x}</option>`)}</select><input placeholder="Nom" value=${hn} onChange=${e=>setHn(e.target.value)}/><div style="display:flex;gap:8px;margin-top:8px"><input inputMode="numeric" placeholder="Prix unitaire" value=${hp} onChange=${e=>setHp(num(e))}/><input inputMode="numeric" aria-label="Quantité hors liste" value=${hq} onChange=${e=>setHq(num(e))} style="width:70px"/><button class="chip on" onClick=${addEx}>Ajouter</button></div>
  ${ex.map(x=>h`<div class="it" key=${x.id}><div class="f1">${x.q} × ${x.n} · ${fmt(x.p*x.q)}</div><button class="chip" onClick=${()=>setEx(ex.filter(y=>y!==x))}>Retirer</button></div>`)}</div>
 ${has&&h`<div class="card"><label>Total convenu (facultatif)</label><input inputMode="numeric" placeholder=${total} value=${tt} onChange=${e=>setTt(num(e))}/><label>Mode de paiement</label><${Chips} o=${MODE_OPTS} v=${mode} f=${m=>{setMode(m);setCp('');setErr('')}}/>
  ${mode!=='credit'&&h`<label>Montant payé en ${MODES[mode]} (vide = tout)</label><input inputMode="numeric" placeholder=${due} value=${cp} onChange=${e=>{setCp(num(e));setErr('')}}/>
  ${part>due&&h`<div class="er">Dépasse le total de ${fmt(due)}</div>`}
  ${split&&h`<div class="rest">Reste à payer : <b>${fmt(due-part)}</b></div>${mode==='cash'?h`<label>Payer le reste par</label><${Chips} o=${MODE_OPTS.filter(o=>o[0]!=='cash')} v=${mo2} f=${setMo2}/>`:h`<div class="lb">Le reste est payé en espèces.</div>`}`}`}
  ${mm&&h`<label>Numéro du client / déposant</label><input inputMode="tel" value=${phone} onChange=${e=>setPhone(e.target.value)}/><label>Référence SMS (facultatif)</label><input value=${ref} onChange=${e=>setRef(e.target.value)}/><label>Compte de réception</label><select value=${acc} onChange=${e=>setAcct(e.target.value)}>${accs.map(a=>h`<option key=${a.id} value=${a.id}>${MODES[a.op]} · ${a.num}</option>`)}</select>`}
  ${pm==='credit'&&h`<label>Nom du client</label><input value=${client} onChange=${e=>setClient(e.target.value)}/>`}
 <label>Vendeur</label><select disabled=${!c.mgr&&S.sellers.includes(c.me&&c.me.name)} value=${seller} onChange=${e=>setSeller(e.target.value)}>${S.sellers.map(x=>h`<option key=${x}>${x}</option>`)}</select></div>`}
 ${err&&h`<div class="er" style="margin-bottom:8px">${err}</div>`}
 <button class="btn" disabled=${!has} onClick=${save} style="position:sticky;bottom:0">Encaisser ${fmt(due)}</button><//>`}
let OPSTAB='p';
function Sales({c}){const[t,setT]=useState(()=>{const v=OPSTAB;OPSTAB='p';return v});if(!c.mgr&&c.S.counted!=null)return h`<${F}><div class="card"><b>Journée clôturée</b><div class="lb" style="margin-top:6px">Le patron doit rouvrir la journée pour que tu puisses saisir de nouveau.</div></div><//>`;return h`<${F}><div class="seg"><button class=${t==='p'?'on':''} onClick=${()=>setT('p')}>Panier</button><button class=${t==='o'?'on':''} onClick=${()=>setT('o')}>Dépense</button></div>${t==='p'?h`<${Cart} c=${c}/>`:h`<${Ops} c=${c}/>`}<//>`}

function Cash({c}){const{S,up,flash,T,bal,inn,out}=c;const[v,setV]=useState('main'),[m,setM]=useState(null),[ac,setAc]=useState({op:'mtn',num:''});
 const mmTx=T.filter(x=>(x.mode==='mtn'||x.mode==='om')&&(x.t==='v'||x.t==='e')).sort((a,b)=>b.ts-a.ts);
 const total=bal('cash')+bal('mtn')+bal('om'),ec=S.counted==null?0:S.counted-bal('cash');
 const toggle=f=>up(s=>({set:{...s.set,[f]:!s.set[f]}})),an=id=>(S.accts.find(a=>a.id===id)||{}).num||'—';
 const lst=()=>'📋 *Dépôts Mobile Money – '+dateStr+'*\n'+S.shop+'\n\n'+(mmTx.map((x,i)=>(i+1)+'. '+hm(x.ts)+' · '+MODES[x.mode]+' · '+fmt(x.amt)+'\n   Déposant : '+(x.phone||'—')+(x.client?' ('+x.client+')':'')+'\n   Compte : '+an(x.acct)+' · Réf : '+(x.ref||'—')+'\n   Vendeur : '+(x.seller||'—')+' · '+(x.verified?'✅ Vérifié':'⚠️ À vérifier')).join('\n')||'Aucun dépôt.')+'\n\nTotal MTN : '+fmt(bal('mtn'))+'\nTotal Orange : '+fmt(bal('om'))+'\n\n_Envoyé depuis ZyQR_';
 const ch=(t,rows,big)=>h`<div class="card"><div class="row sp"><b>${t}</b><span class="amt">${fmt(big)}</span></div>${rows.map(([a,b])=>h`<div class="row sp lb" key=${a} style="margin-top:6px"><span>${a}</span><span>${b}</span></div>`)}</div>`;
 const Move=({kind})=>{const[a,setA]=useState(''),[n,setN]=useState('');return h`<${Modal} t=${kind==='in'?'Entrée de caisse':kind==='own'?'Retrait du patron':'Retrait / dépense de caisse'} x=${()=>setM(null)}>
  <label>Montant (F CFA)</label><input inputMode="numeric" value=${a} onChange=${e=>setA(e.target.value.replace(/\D/g,''))}/><label>Motif</label><input value=${n} onChange=${e=>setN(e.target.value)}/>
  <div style="margin-top:14px"><button class="btn" onClick=${()=>{if(!(+a>0))return flash('Saisissez un montant');up(s=>({tx:[...s.tx,{id:uid(),t:kind==='in'?'e':kind==='own'?'s':'d',own:kind==='own'?true:undefined,mode:'cash',amt:+a,ts:Date.now(),note:n||(kind==='in'?'Entrée de caisse':kind==='own'?'Retrait du patron':'Retrait de caisse'),m:0}]}));flash('Mouvement enregistré');setM(null)}}>Valider</button></div><//>`};
 const Close=()=>{const[sure,setSure]=useState(false),[cn,setCn]=useState(String(bal('cash'))),e=(+cn||0)-bal('cash'),r=c.report(+cn||0);return h`<${Modal} t=${c.mgr?'Clôturer la journée':'Fin de service'} x=${()=>setM(null)}>
  <label>Espèces comptées dans la caisse (F CFA)</label><input inputMode="numeric" value=${cn} onChange=${x=>setCn(x.target.value.replace(/\D/g,''))}/>
  <div class="lb" style="margin-top:6px">Écart : <b style=${'color:'+(e===0?'#4ADE80':'#F87171')}>${e===0?'0 écart':(e>0?'+':'−')+fmt(Math.abs(e))}</b></div><pre>${r}</pre>
  <div class="gap"><button class="btn" onClick=${()=>{pdf('Clôture de caisse – '+S.shop,r)||flash('Autorise les fenêtres pop-up')}}>Exporter en PDF</button><a class="btn gh" href=${wa(r)} target="_blank" rel="noopener">Envoyer sur WhatsApp</a>
  <button class="btn gh" onClick=${()=>copy(r,flash)}>Copier le rapport</button><button class="btn nv" onClick=${()=>{if(c.mgr&&!sure)return setSure(true);if(c.mgr)up(()=>({counted:+cn||0}));flash(c.mgr?'Journée clôturée':'Fin de service : rapport prêt');setM(null)}}>${c.mgr?(sure?'Confirmer la clôture définitive':'Valider la clôture'):'Terminer le service'}</button></div><//>`};
 useEffect(()=>{const f=e=>{const o=['main','mm',...(c.mgr?['set']:[])],n=o.indexOf(v)+e.detail.dir;if(n>=0&&n<o.length){setV(o[n]);e.detail.h=true}};window.addEventListener('zswipe',f);return()=>window.removeEventListener('zswipe',f)},[v]);
 const SMove=useStable(Move);
 const SClose=useStable(Close);
 return h`<${F}>
 <${Chips} o=${[['main','Caisse'],['mm','Suivi MoMo'],...(c.mgr?[['set','Réglages caisse']]:[])]} v=${v} f=${setV}/>
 ${v==='main'&&h`<div class="card nvc"><div class="lb">Solde total théorique</div><div class="big lm">${fmt(total)}</div><div class="lb" style="margin-top:4px">${ec===0?'0 écart':(ec>0?'+':'−')+fmt(Math.abs(ec))+' d’écart sur les espèces'}</div></div>
 ${ch('Espèces (caisse physique)',[['Fond initial',fmt(S.fond)],['Entrées',fmt(inn('cash'))],['Dépenses',fmt(sum(T.filter(x=>x.mode==='cash'&&x.t==='d'),x=>x.amt))],['Retraits du patron',fmt(sum(T.filter(x=>x.mode==='cash'&&x.own),x=>x.amt))],...(sum(T.filter(x=>x.mode==='cash'&&x.t==='s'&&!x.own),x=>x.amt)?[['Autres sorties',fmt(sum(T.filter(x=>x.mode==='cash'&&x.t==='s'&&!x.own),x=>x.amt))]]:[])],bal('cash'))}
 ${ch(h`<${BrL} m="mtn" t="MTN Mobile Money"/>`,[['Transactions',T.filter(x=>x.mode==='mtn'&&(x.t==='v'||x.t==='e')).length]],bal('mtn'))}
 ${ch(h`<${BrL} m="om" t="Orange Money"/>`,[['Transactions',T.filter(x=>x.mode==='om'&&(x.t==='v'||x.t==='e')).length]],bal('om'))}
 ${c.mgr&&h`<button class="btn gh" style="margin-bottom:10px" onClick=${()=>setM('in')}>Entrée de caisse</button>`}${S.counted!=null&&h`<div class="card lb">Journée clôturée · saisie bloquée pour les vendeurs${c.mgr?'':' jusqu’à la réouverture par le patron'}</div>`}${S.counted!=null&&c.mgr?h`<button class="btn gh" onClick=${()=>{up(()=>({counted:null}));flash('Journée rouverte')}}>Rouvrir la journée</button>`:h`<button class="btn" onClick=${()=>setM('close')}>${c.mgr?'Clôturer la journée':'Fin de service (rapport)'}</button>`}`}
 ${v==='mm'&&h`<div class="card"><h3>Dépôts clients du jour</h3>${mmTx.length?mmTx.map(x=>h`<div class="it" key=${x.id} style="align-items:flex-start"><div><b>${fmt(x.amt)}</b> <${BrL} m=${x.mode}/>
 <div class="lb">${hm(x.ts)} · Déposant ${x.phone||'—'}${x.client?' · '+x.client:''}</div><div class="lb">Reçu sur ${an(x.acct)} · Réf ${x.ref||'—'} · ${x.seller||'—'}</div></div>
 ${x.verified?h`<span class="bdg ok">Vérifié</span>`:h`<button class="chip" onClick=${()=>up(s=>({tx:s.tx.map(z=>z.id===x.id?{...z,verified:true}:z)}))}>Vérifier</button>`}</div>`):h`<div class="lb">Aucun dépôt Mobile Money aujourd’hui.</div>`}</div>
 <button class="btn" onClick=${()=>setM('wa')}>Exporter le listing (PDF)</button>`}
 ${v==='set'&&h`<div class="card"><h3>Numéros de réception</h3>${S.accts.map(a=>h`<div class="it" key=${a.id}><div class="row"><${Br} m=${a.op}/><div><b>${a.num}</b><div class="lb">${MODES[a.op]} · ${a.on?'Actif':'Inactif'}</div></div></div><${Sw} on=${a.on} f=${()=>up(s=>({accts:s.accts.map(z=>z.id===a.id?{...z,on:!z.on}:z)}))}/></div>`)}
 <label>Ajouter un numéro</label><div class="row"><${Br} m=${ac.op}/><select style="width:42%" value=${ac.op} onChange=${e=>setAc({...ac,op:e.target.value})}><option value="mtn">MTN</option><option value="om">Orange</option></select><input placeholder="6XX XX XX XX" value=${ac.num} onChange=${e=>setAc({...ac,num:e.target.value})}/></div>
 <div style="margin-top:10px"><button class="btn sm" onClick=${()=>{if(ac.num.replace(/\D/g,'').length<9)return flash('Numéro invalide (9 chiffres)');up(s=>({accts:[...s.accts,{id:uid(),op:ac.op,num:ac.num,on:true}]}));setAc({...ac,num:''});flash('Numéro ajouté')}}>Ajouter</button></div></div>
 <div class="card"><h3>Options de contrôle</h3><div class="it"><span>Exiger le numéro du client déposant</span><${Sw} on=${S.set.reqPhone} f=${()=>toggle('reqPhone')}/></div><div class="it"><span>Saisie obligatoire de la référence transaction</span><${Sw} on=${S.set.reqRef} f=${()=>toggle('reqRef')}/></div></div>`}
 ${m==='in'&&h`<${SMove} kind="in"/>`}${m==='out'&&h`<${SMove} kind="out"/>`}${m==='own'&&h`<${SMove} kind="own"/>`}${m==='close'&&h`<${SClose}/>`}
 ${m==='wa'&&h`<${Modal} t="Aperçu du listing" x=${()=>setM(null)}><pre>${lst()}</pre><div class="gap"><button class="btn" onClick=${()=>pdf('Dépôts Mobile Money – '+S.shop,lst())||flash('Autorise les fenêtres pop-up')}>Exporter en PDF</button><a class="btn gh" href=${wa(lst())} target="_blank" rel="noopener">Ouvrir WhatsApp</a><button class="btn gh" onClick=${()=>copy(lst(),flash)}>Copier en 1 clic</button></div><//>`}<//>`}

function Rs({c,i}){const[v,setV]=useState('');const n=Math.max(0,parseInt(v,10)||0),adj=d=>setV(String(Math.max(0,n+d)));
 const add=()=>{if(n<1)return c.flash('Saisissez une quantité (1 ou plus)');c.up(s=>({items:s.items.map(z=>z.id===i.id?{...z,q:z.q+n}:z)}));c.flash('+'+n+' en stock : '+i.n);setV('')};
 const def=()=>{if(v==='')return c.flash('Saisissez la quantité exacte');c.up(s=>({items:s.items.map(z=>z.id===i.id?{...z,q:n}:z)}));c.flash('Stock défini à '+n+' : '+i.n);setV('')};
 const cmd='Bonjour, je souhaite commander '+(n>0?n+' × ':'')+i.n+' pour '+c.S.shop+'. Merci de confirmer la quantité disponible, le prix et le délai.';
 return h`<${F}><div class="row"><button type="button" class="chip" aria-label="Moins un" onClick=${()=>adj(-1)}>−1</button><input inputMode="numeric" placeholder="Quantité exacte" aria-label="Quantité" value=${v} onChange=${e=>setV(e.target.value.replace(/\D/g,''))} style="text-align:center;font-weight:700"/><button type="button" class="chip" aria-label="Plus un" onClick=${()=>adj(1)}>+1</button></div>
 <div class="row" style="margin-top:8px"><button class="btn sm" onClick=${add}>Ajouter au stock</button><button class="btn sm gh" onClick=${def}>Définir</button><a class="btn sm gh" href=${wa(cmd)} target="_blank" rel="noopener">Commander</a></div><//>`}
function Stocks({c}){const{S,up,flash}=c;const[q,setQ]=useState(''),[f,setF]=useState('all'),[m,setM]=useState(false);
 const st=i=>i.q===0?['En rupture','rd']:i.q<=i.min?['Stock bas','wa']:['OK','ok'];
 const L=S.items.filter(i=>i.n.toLowerCase().includes(q.toLowerCase())&&(f==='all'||(f==='low'&&i.q>0&&i.q<=i.min)||(f==='out'&&i.q===0)));
 const Adj=()=>{const[id,setId]=useState(''),[F,setFm]=useState({n:'',q:'',min:'',pu:'',pa:''}),set=(k,v)=>setFm({...F,[k]:v}),num=e=>e.target.value.replace(/\D/g,'');
  const sel=e=>{setId(e.target.value);const i=S.items.find(z=>z.id===e.target.value);setFm(i?{n:i.n,q:String(i.q),min:String(i.min),pu:String(i.pu),pa:String(i.pa),pm:String(i.pmin||'')}:{n:'',q:'',min:'',pu:'',pa:''})};
  const ok=()=>{if(!F.n.trim())return flash('Nom de l’article requis');const o={n:F.n.trim(),q:+F.q||0,min:+F.min||0,pu:+F.pu||0,pa:+F.pa||0,pmin:+F.pm||0};if(o.pmin>o.pu)return flash('Le prix minimum dépasse le prix de vente');up(s=>({items:id?s.items.map(i=>i.id===id?{...i,...o}:i):[...s.items,{id:uid(),...o}]}));flash(o.pmin&&o.pa&&o.pmin<o.pa?'Attention : prix minimum sous le prix d’achat':'Stock mis à jour');setM(false)};
  return h`<${Modal} t="Ajouter / ajuster un stock" x=${()=>setM(false)}><label>Article</label><select value=${id} onChange=${sel}><option value="">Nouvel article</option>${S.items.map(i=>h`<option key=${i.id} value=${i.id}>${i.n}</option>`)}</select>
  <label>Nom</label><input value=${F.n} onChange=${e=>set('n',e.target.value)}/><div class="row"><div class="f1"><label>Quantité en stock</label><input inputMode="numeric" value=${F.q} onChange=${e=>set('q',num(e))}/></div><div class="f1"><label>Seuil minimum</label><input inputMode="numeric" value=${F.min} onChange=${e=>set('min',num(e))}/></div></div>
  <div class="row"><div class="f1"><label>Prix de vente</label><input inputMode="numeric" value=${F.pu} onChange=${e=>set('pu',num(e))}/></div><div class="f1"><label>Prix d’achat</label><input inputMode="numeric" value=${F.pa} onChange=${e=>set('pa',num(e))}/></div></div>
  <label>Prix minimum de vente (plancher)</label><input inputMode="numeric" value=${F.pm||''} onChange=${e=>set('pm',num(e))}/>
  <div style="margin-top:14px"><button class="btn" onClick=${ok}>Enregistrer</button></div><//>`};
 const SAdj=useStable(Adj);
 return h`<${F}>
 <input placeholder="Rechercher un article" value=${q} onChange=${e=>setQ(e.target.value)} style="margin-bottom:10px"/>
 <${Chips} o=${[['all','Tout'],['low','Stock bas'],['out','Rupture']]} v=${f} f=${setF}/>
 <div style="height:12px"></div>
 ${L.map(i=>{const[l,cl]=st(i);
 return h`<div class="card" key=${i.id}><div class="row sp"><b>${i.n}</b><span class=${'bdg '+cl}>${l}</span></div><div class="lb" style="margin:4px 0 10px">En stock : <b style="color:var(--tx)">${i.q}</b> · Seuil min. : ${i.min} · ${fmt(i.pu)}</div>${c.mgr&&h`<${Rs} c=${c} i=${i}/>`}</div>`})}
 ${!L.length&&h`<div class="card lb">${S.items.length?'Aucun article trouvé.':'Aucun article pour l’instant. Ajoute le premier avec le bouton ci-dessous.'}</div>`}
 ${c.mgr&&h`<button class="btn nv" onClick=${()=>setM(true)}>+ Ajouter / Ajuster un stock</button>`}${m&&h`<${SAdj}/>`}${c.mgr&&c.me&&h`<${Codes} c=${c} sid=${c.me.shop_id} shop=${S.shop}/>`}<//>`}

function Pay({c,d,x}){const[a,setA]=useState(String(d.amt)),[md,setMd]=useState('cash');
 const go=()=>{const n=Math.min(+a,d.amt);if(!(n>0))return c.flash('Saisissez un montant');const acc=c.S.accts.find(z=>z.on&&z.op===md);if(md!=='cash'&&!acc)return c.flash('Aucun compte '+MODES[md]+' actif');
  c.up(s=>({debts:s.debts.map(z=>z.id===d.id?{...z,amt:z.amt-n}:z).filter(z=>z.amt>0),tx:[...s.tx,{id:uid(),debt:d.id,t:d.k==='c'?'e':'s',mode:md,amt:n,ts:Date.now(),note:(d.k==='c'?'Règlement ':'Paiement ')+d.name,acct:md==='cash'?'':acc.id,verified:false,m:0}]}));
  c.flash((n>=d.amt?'Solde réglé : ':'Acompte : ')+fmt(n));x()};
 return h`<${Modal} t=${(d.k==='c'?'Encaisser ':'Payer ')+d.name} x=${x}><div class="lb">Reste dû : <b>${fmt(d.amt)}</b></div><label>Montant (acompte ou solde)</label><input inputMode="numeric" value=${a} onChange=${e=>setA(e.target.value.replace(/\D/g,''))}/>
 <div class="chips" style="margin:8px 0"><button class="chip" onClick=${()=>setA(String(d.amt))}>Solde total</button><button class="chip" onClick=${()=>setA(String(Math.round(d.amt/2)))}>Moitié</button></div>
 <label>Mode</label><${Chips} o=${MODE_OPTS.slice(0,3)} v=${md} f=${setMd}/><div style="margin-top:14px"><button class="btn" onClick=${go}>Valider</button></div><//>`}

function Debts({c}){const{S}=c;const[k,setK]=useState('c'),[m,setM]=useState(null);
 const L=S.debts.filter(d=>d.k===k).sort((a,b)=>b.days-a.days),tot=sum(L,d=>d.amt);
 useEffect(()=>{const f=e=>{const o=['c','f'],n=o.indexOf(k)+e.detail.dir;if(n>=0&&n<o.length){setK(o[n]);e.detail.h=true}};window.addEventListener('zswipe',f);return()=>window.removeEventListener('zswipe',f)},[k]);
 return h`<${F}>
 <${Chips} o=${[['c','Clients'],['f','Fournisseurs']]} v=${k} f=${setK}/>
 <div class="card nvc" style="margin-top:12px"><div class="lb">${k==='c'?'Total à encaisser':'Total à payer'}</div><div class=${'big '+(k==='c'?'lm':'')}>${fmt(tot)}</div></div>
 ${L.map(d=>{const late=d.days>14,msg='Bonjour '+d.name+', ici '+S.shop+'. Petit rappel : il reste '+fmt(d.amt)+' à régler'+(d.detail?' ('+d.detail+')':'')+'. Vous pouvez payer en espèces, MTN MoMo ou Orange Money. Merci !';
 return h`<div class="card" key=${d.id}><div class="row sp"><b>${d.name}</b><span class=${'bdg '+(late?'wa':'ok')}>${late?'En retard':'En cours'}</span></div><div class="lb" style="margin:3px 0 8px">${d.detail}</div>
 <div class="amt" style="margin-bottom:10px">${fmt(d.amt)}</div><div class="row">${k==='c'&&h`<a class="btn sm gh" href=${wa(msg,d.phone)} target="_blank" rel="noopener">Relancer</a>`}${(k==='c'||c.mgr)&&h`<button class="btn sm" onClick=${()=>c.mgr||c.S.counted==null?setM(d):c.flash('Journée clôturée : demande au patron de rouvrir')}>Régler</button>`}</div></div>`})}
 ${!L.length&&h`<div class="card lb">Aucun dossier en cours.</div><button class="btn" style="margin-top:10px" onClick=${()=>{OPSTAB=k==='f'?'o':'p';c.go('ops')}}>${k==='f'?'+ Enregistrer un achat à crédit':'+ Enregistrer une vente à crédit'}</button>`}${m&&h`<${Pay} c=${c} d=${m} x=${()=>setM(null)}/>`}<//>`}

const fmtK=n=>n>=1e6?(n/1e6).toFixed(1).replace('.',',')+' M':n>=1e3?Math.round(n/1e3)+' k':String(Math.round(n));
const MC=['#2F7BF0','#FFCC00','#FF6600','#8B7CF6'];
function Spark({v}){const W=120,H=34,mx=Math.max(1,...v),p=v.map((y,i)=>[i*W/(v.length-1||1),H-2-(y/mx)*(H-6)]),d=p.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join('');
 return h`<svg viewBox=${'0 0 '+W+' '+H} width="100%" height=${H} preserveAspectRatio="none"><path d=${d+'L'+W+' '+H+'L0 '+H+'Z'} fill="#4C9AFF" opacity=".14"/><path d=${d} fill="none" stroke="#4C9AFF" strokeWidth="2" vectorEffect="non-scaling-stroke"/></svg>`}
function Chart({v,l}){const W=560,H=190,pl=34,pb=24,n=v.length,mx=Math.max(1000,...v)*1.1,x=i=>pl+i*(W-pl-10)/(n-1||1),y=q=>H-pb-q/mx*(H-pb-12);
 const d=v.map((q,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(q).toFixed(1)).join('');
 return h`<svg viewBox=${'0 0 '+W+' '+H} width="100%">${[0,.25,.5,.75,1].map(f=>h`<g key=${f}><line x1=${pl} x2=${W-8} y1=${y(f*mx)} y2=${y(f*mx)} stroke="#1B3050"/><text x="0" y=${y(f*mx)+4} fill="#8EA2BC" fontSize="10">${fmtK(f*mx)}</text></g>`)}
 <path d=${d+'L'+x(n-1)+' '+y(0)+'L'+x(0)+' '+y(0)+'Z'} fill="#2F7BF0" opacity=".16"/><path d=${d} fill="none" stroke="#4C9AFF" strokeWidth="2.5" strokeLinejoin="round"/>
 ${v.map((q,i)=>h`<circle key=${i} cx=${x(i)} cy=${y(q)} r="3.5" fill="#071321" stroke="#4C9AFF" strokeWidth="2"/>`)}${l.map((t,i)=>h`<text key=${i} x=${x(i)} y=${H-6} fill="#8EA2BC" fontSize="10" textAnchor="middle">${t}</text>`)}</svg>`}
function Donut({d,c,t}){const tot=sum(d,q=>q),R=52,C=2*Math.PI*R;let o=0;
 return h`<svg viewBox="0 0 140 140" width="140" height="140"><circle cx="70" cy="70" r=${R} fill="none" stroke="#12263F" strokeWidth="16"/>${tot>0&&d.map((q,i)=>{const L=q/tot*C,e=h`<circle key=${i} cx="70" cy="70" r=${R} fill="none" stroke=${c[i]} strokeWidth="16" strokeDasharray=${L+' '+(C-L)} strokeDashoffset=${-o} transform="rotate(-90 70 70)"/>`;o+=L;return e})}<text x="70" y="68" textAnchor="middle" fill="#E8EEF7" fontSize="22" fontWeight="800">${t[0]}</text><text x="70" y="86" textAnchor="middle" fill="#8EA2BC" fontSize="11">${t[1]}</text></svg>`}
function Pnl({t,r,cl,children}){return h`<section class=${'pn '+(cl||'')}><div class="row sp ph"><b>${t}</b>${r}</div>${children}</section>`}
function Kpi({l,v,s,sp,col}){return h`<div class="kp"><div class="lb">${l}</div><div class="kv">${v}</div><div class="lb" style=${'color:'+(col||'#8EA2BC')}>${s}</div>${sp&&h`<div style="margin-top:8px"><${Spark} v=${sp}/></div>`}</div>`}
function sampleShops(){const b=day0(),now=Date.now(),MD=['cash','cash','mtn','om','credit'],SL=['Armand','Josiane','Patron'];
 const mk=(id,name,active,items,plan,debts,quiet)=>{const I=items.map((i,k)=>({id:'i'+k,n:i[0],q:i[1],min:i[2],pu:i[3],pa:i[4]})),tx=[];
  plan.forEach(([k,u,n],pi)=>{const it=I[k];for(let j=0;j<n;j++){const day=(j*7+pi*3)%25+(quiet?5:0),q=Math.max(1,Math.round(u/n)),mode=MD[j%5];let ts=b-day*864e5+(8+j%9)*36e5;if(ts>now)ts=now-(j+pi+1)*9e5;
   tx.push({id:uid(),t:'v',mode,item:it.id,qty:q,amt:it.pu*q,m:(it.pu-it.pa)*q,ts,seller:SL[j%3],client:mode==='credit'?'Client '+(j%4+1):''})}});
  if(tx.length)for(let d=(quiet?5:0);d<(quiet?12:7);d++)tx.push({id:uid(),t:'d',mode:'cash',amt:2500+d*700,note:'Transport',ts:Math.min(now-6e5,b-d*864e5+13*36e5),m:0,seller:'Patron'});
  return{id,name,active,d:{items:I,tx,debts:debts.map((q,i)=>({id:'d'+i,k:q[0],name:q[1],detail:'',amt:q[2],days:q[3],phone:''})),read:[],fond:0,goal:0,counted:null,sellers:[],set:{},accts:[]}}};
 return[mk('p1','Quincaillerie du Coin',true,[['Ciment 50 kg',48,20,6500,5800],['Fer à béton 10 mm',14,30,5200,4600],['Fer à béton 8 mm',60,25,3600,3100],['Peinture 20 L',0,4,38000,32000],['Clous 4" (kg)',25,10,1200,900],['Cadenas laiton',40,5,2500,1800],['Carrelage 40×40',80,20,7500,6200]],[[0,140,14],[1,85,10],[2,48,8],[3,12,6],[4,34,12],[6,2,1]],[['c','Ets Nkolo Bâtiment',65000,2],['c','Mme Biloa Chantal',120000,18],['f','CIMENCAM',450000,5]]),
 mk('p2','Boutique Bella – Mokolo',true,[['Riz parfumé 25 kg',18,10,14500,13000],['Huile de palme 5 L',30,12,6500,5600],['Sucre 1 kg',90,40,900,780],['Savon de Marseille',12,30,350,280],['Lait concentré',55,24,600,500],['Café soluble',35,6,1800,1500],['Moutarde 250 g',48,8,700,520]],[[0,34,12],[1,40,15],[2,180,20],[3,120,20],[4,96,16],[5,1,1]],[['c','Mme Essomba',29000,9]]),
 mk('p3','Dépôt Boissons Bonabéri',true,[['Casier de bière 65 cl',40,15,7500,6900],['Casier de limonade',25,10,5200,4600],['Pack eau minérale',60,20,1800,1500],['Carton de vin rouge',22,5,24000,20500],['Sirop de grenadine',36,6,1500,1200]],[[0,210,21],[1,90,15],[2,120,15],[3,1,1]],[['c','Bar Le Relais',45000,20]],true),
 mk('p4','Kiosque Akwa',false,[['Cahier 200 p.',50,10,500,350]],[],[])]}
const credMsg=q=>'ZyQR - tes accès\nCODE : '+q.code+'\nNuméro : '+q.phone+(q.id?'\nZyQR-ID : '+q.id:'')+'\nAdresse : '+location.origin+location.pathname.replace(/index\.html$/,'')+'\n'+q.name+', ne partage ce code avec personne.';
function Cred({q,x}){return h`<div class="card cur"><b>Accès à transmettre</b><div class="lb" style="margin:6px 0">${q.shop?q.shop+' · ':''}${q.name}<br/>${q.id?h`ZyQR-ID : <b>${q.id}</b><br/>`:''}Numéro : ${q.phone}<br/>Code : <b style="color:var(--tx);letter-spacing:2px">${q.code}</b><br/>Ce code ne sera plus affiché une fois la carte fermée.</div><div class="row"><a class="btn sm" href=${wa(credMsg(q),q.wa||q.phone)} target="_blank" rel="noopener">Envoyer par WhatsApp</a><a class="chip" href=${'sms:+'+digits(q.phone)+'?body='+encodeURIComponent(credMsg(q))}>SMS</a>${q.email&&h`<a class="chip" href=${'mailto:'+encodeURIComponent(q.email)+'?subject='+encodeURIComponent('Tes accès ZyQR')+'&body='+encodeURIComponent(credMsg(q))}>E-mail</a>`}<button class="chip" onClick=${x}>Fermer</button></div></div>`}
function Zero({c,x,shop}){const[keep,setKeep]=useState(true),[fd,setFd]=useState('0'),[gl,setGl]=useState('0'),[cf,setCf]=useState(false),[bz,setBz]=useState(false);
 const num=e=>e.target.value.replace(/\D/g,'');
 const go=async()=>{if(!cf)return setCf(true);setBz(true);try{await c.api.resetShop(shop.id,keep,+fd||0,+gl||0);c.flash('Boutique remise à zéro');await c.reload();x()}catch(e){c.flash('Échec : '+(e.message||e));setBz(false)}};
 return h`<${Modal} t=${'Remettre à zéro : '+shop.name} x=${x}><div class="lb">Efface les ventes, dépenses, dettes et mouvements de caisse de cette boutique. Les comptes restent.</div>
 <label>Catalogue</label><${Chips} o=${[['keep','Garder les articles, stock à 0'],['none','Supprimer les articles']]} v=${keep?'keep':'none'} f=${v=>{setKeep(v==='keep');setCf(false)}}/>
 <div class="row"><div class="f1"><label>Fond de caisse initial</label><input inputMode="numeric" value=${fd} onChange=${e=>setFd(num(e))}/></div><div class="f1"><label>Objectif de ventes du jour</label><input inputMode="numeric" value=${gl} onChange=${e=>setGl(num(e))}/></div></div>
 <div style="margin-top:14px"><button class="btn" disabled=${bz} style=${cf?'background:#B91C1C':''} onClick=${go}>${cf?'Confirmer : tout effacer':'Remettre à zéro'}</button></div><//>`}
const shrink=file=>new Promise((ok,ko)=>{const u=URL.createObjectURL(file),i=new Image();i.onload=()=>{const s=Math.max(i.width,i.height),w=160*i.width/s,h2=160*i.height/s,v=document.createElement('canvas');v.width=v.height=160;const g=v.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,160,160);g.drawImage(i,(160-w)/2,(160-h2)/2,w,h2);URL.revokeObjectURL(u);ok(v.toDataURL('image/jpeg',.72))};i.onerror=()=>ko(new Error('Image illisible'));i.src=u});
function Photo({v,f,t,flash}){return h`<label class="ph1">${v?h`<img src=${v} alt=""/>`:h`<span>+</span>`}<b>${t}</b><input type="file" accept="image/*" onChange=${async e=>{const x=e.target.files[0];e.target.value='';if(x)try{f(await shrink(x))}catch(er){flash(er.message)}}}/></label>`}
const NOD={email:'',city:'',district:'',whatsapp:''};
const waNum=v=>{const d=String(v||'').replace(/\D/g,'');return d.length===9?'237'+d:d};
const badD=d=>!d.city.trim()||!d.district.trim()?'Ville et quartier obligatoires':!/^\d{8,15}$/.test(waNum(d.whatsapp))?'Numéro WhatsApp invalide':d.email.trim()&&!/^[^@ ]+@[^@ ]+\.[^@ ]+$/.test(d.email.trim())?'E-mail invalide':'';
const cleanD=d=>({...d,email:d.email.trim(),whatsapp:waNum(d.whatsapp)});
function Fields({d,f}){return h`${[['whatsapp','Numéro WhatsApp','tel'],['city','Ville','text'],['district','Quartier','text'],['email','E-mail (facultatif)','email']].map(([k,l,t])=>h`<div key=${k}><label>${l}</label><input type=${t} value=${d[k]||''} onChange=${e=>f({...d,[k]:e.target.value})}/></div>`)}`}
function Sheet({c,p,mine,done}){const{api,flash}=c;const[d,setD]=useState({...NOD,...Object.fromEntries(Object.keys(NOD).map(k=>[k,p[k]||'']))}),[open,setOpen]=useState(false),[bz,setBz]=useState(false);
 const save=async()=>{const m=badD(d);if(m)return flash(m);setBz(true);try{await api.setDetails(cleanD(d),mine?null:p.phone);flash('Fiche enregistrée');setOpen(false);await done()}catch(e){flash('Fiche non enregistrée : '+e.message)}setBz(false)};
 const msg='Bonjour '+(p.full_name||'')+', ton identifiant ZyQR est '+p.zyqr_id+'. Réponds OUI pour confirmer ce numéro WhatsApp.';
 return h`<div style="margin:8px 0"><div class="lb">ZyQR-ID : <b>${p.zyqr_id}</b><br/>WhatsApp : ${p.whatsapp?p.whatsapp+(p.whatsapp_confirmed_at?' · confirmé':' · à confirmer'):'non renseigné'}${p.city?h`<br/>${p.district}, ${p.city}`:''}${p.email?h`<br/>${p.email}`:''}</div>
 <div class="row" style="flex-wrap:wrap;margin-top:6px"><button class="chip" onClick=${()=>setOpen(!open)}>${open?'Fermer la fiche':'Modifier la fiche'}</button>${!mine&&p.whatsapp&&!p.whatsapp_confirmed_at&&h`<a class="chip" href=${'https://wa.me/'+p.whatsapp+'?text='+encodeURIComponent(msg)} target="_blank" rel="noopener">Demander OUI</a><button class="chip" onClick=${async()=>{try{await api.confirmWa(p.id);await done()}catch(e){flash(e.message)}}}>J’ai reçu OUI</button>`}</div>
 ${open&&h`<${Fields} d=${d} f=${setD}/><button class="btn" style="margin-top:8px" disabled=${bz} onClick=${save}>Enregistrer la fiche</button>`}</div>`}
function Staff({c,shop}){const[dt,setDt]=useState(NOD),[info,setInfo]=useState({});const[ph,setPh]=useState('');const{api,flash,reload}=c;const[open,setOpen]=useState(false),[f,setF]=useState({role:'seller',name:'',phone:'',code:genCode()}),[rc,setRc]=useState({}),[del,setDel]=useState(''),[cred,setCred]=useState(null),[bz,setBz]=useState(false);
 const load=async()=>{try{const r=await api.details('shop_id',shop.id);setInfo(Object.fromEntries(r.map(x=>[x.id,x])))}catch(e){}};
 useEffect(()=>{if(open)load()},[open,shop.staff.length]);
 const run=async(b,ok)=>{setBz(true);try{await api.manage(b);if(ok)flash(ok);await reload();setBz(false);return true}catch(e){flash('Échec : '+(e.message||e));setBz(false);return false}};
 const add=async()=>{if(!f.name.trim()||!f.phone.trim())return flash('Nom et numéro obligatoires');if(!/^\d{6}$/.test(f.code))return flash('Le code doit comporter 6 chiffres');
  const bad=badD(dt);if(bad)return flash(bad);
  if(await run({action:'create_user',role:f.role,shop_id:shop.id,full_name:f.name.trim(),phone:f.phone,code:f.code})){if(ph){try{await api.setPhoto(ph,f.phone);setPh('')}catch(e){flash('Compte créé, photo refusée : '+e.message)}}let zid='';try{zid=await api.setDetails(cleanD(dt),f.phone);setDt(NOD);await load()}catch(e){flash('Compte créé, fiche à compléter : '+e.message)}setCred({id:zid,wa:waNum(dt.whatsapp),email:dt.email.trim(),name:f.name.trim(),phone:f.phone,code:f.code,shop:shop.name});setF({role:'seller',name:'',phone:'',code:genCode()})}};
 const reset=async p=>{const code=rc[p.id];if(!/^\d{6}$/.test(code||''))return flash('Le code doit comporter 6 chiffres');if(await run({action:'reset_code',user_id:p.id,code})){setCred({name:p.full_name,phone:p.phone,code,shop:shop.name});const n={...rc};delete n[p.id];setRc(n)}};
 const RL={owner:'Patron',seller:'Vendeur',admin:'Administrateur ZyQR'};
 return h`<div style="margin-top:10px"><button class="chip" onClick=${()=>setOpen(!open)}>${open?'Masquer les comptes':'Comptes ('+shop.staff.length+')'}</button>
 ${open&&h`<div style="margin-top:8px">${cred&&h`<${Cred} q=${cred} x=${()=>setCred(null)}/>`}${shop.staff.map(p=>h`<div class="it" key=${p.id} style="display:block"><div class="row sp"><div><b>${p.full_name}</b><div class="lb">${RL[p.role]} · ${p.phone}</div></div><${Sw} on=${p.active} f=${()=>run({action:'set_active',user_id:p.id,active:!p.active})}/></div>${info[p.id]&&h`<${Sheet} c=${c} p=${info[p.id]} done=${load}/>`}
  <div class="row" style="margin-top:6px;flex-wrap:wrap">${rc[p.id]!==undefined?h`<input style="width:130px" inputMode="numeric" maxLength="6" value=${rc[p.id]} onChange=${e=>setRc({...rc,[p.id]:e.target.value.replace(/\D/g,'')})}/><button class="chip" onClick=${()=>reset(p)}>Valider</button>`:h`<button class="chip" onClick=${()=>setRc({...rc,[p.id]:genCode()})}>Nouveau code</button>`}
  <button type="button" class="chip" style=${del===p.id?'color:#F87171;border-color:#F87171':''} onClick=${()=>del===p.id?(setDel(''),run({action:'delete_user',user_id:p.id},'Compte supprimé')):setDel(p.id)}>${del===p.id?'Confirmer':'Supprimer'}</button></div></div>`)}
  <div class="card" style="margin:10px 0 0"><b>Ajouter un compte</b><${Photo} v=${ph} f=${setPh} t="Photo de profil (facultative)" flash=${flash}/><div style="margin:8px 0"><${Chips} o=${[['seller','Vendeur'],['owner','Patron']]} v=${f.role} f=${v=>setF({...f,role:v})}/></div>
  <label>Nom</label><input value=${f.name} onChange=${e=>setF({...f,name:e.target.value})}/><label>Numéro de téléphone</label><input inputMode="tel" value=${f.phone} onChange=${e=>setF({...f,phone:e.target.value})}/>
  <${Fields} d=${dt} f=${setDt}/><label>Code (6 chiffres)</label><div class="row"><input inputMode="numeric" maxLength="6" value=${f.code} onChange=${e=>setF({...f,code:e.target.value.replace(/\D/g,'')})}/><button class="chip" onClick=${()=>setF({...f,code:genCode()})}>Générer</button></div>
  <div style="margin-top:10px"><button class="btn" disabled=${bz} onClick=${add}>Créer le compte</button></div></div></div>`}</div>`}
function Login({go,bz,err}){const[p,setP]=useState(localStorage.getItem('zendo-last-phone')||''),[cd,setCd]=useState('');const sub=()=>go(p,cd);const[rl,setRl]=useState('');
 useEffect(()=>{if(!rl)return;const fn=()=>setRl('');NAV.push(fn);return()=>NAV.drop(fn)},[!rl]);
 if(!rl)return h`<div class="app pick"><div class="tile"><img src="zyqr-icon-192.png" alt=""/></div><div class="wm"><i>Z<small>y</small></i>QR</div><div class="sg">Beyond Imagination.</div>${[['Business Owner','o','store'],['Seller','s','home'],['Administrator','a','tune']].map(([t,k,i])=>h`<button key=${k} class=${'rb '+k} onClick=${()=>setRl(t)}><${Ic} n=${i}/>${t}</button>`)}${INSTALL&&h`<button class="chip" onClick=${()=>{INSTALL.prompt();INSTALL=null}}>Installer l’application</button>`}<div class="vr">Version ${VER}</div></div>`;
 return h`<div class="app lgn"><div class="card" style="margin:auto;width:92%;max-width:380px;padding:22px"><img class="lg2" src=${LOGO} alt="ZyQR"/><div class="sl">Beyond Imagination</div><h3 style="text-align:center">Connexion · ${rl}</h3><button class="chip" onClick=${()=>setRl('')}>Changer de profil</button>
 <label>Numéro de téléphone</label><input inputMode="tel" autoComplete="username" placeholder="6XX XX XX XX" value=${p} onChange=${e=>setP(e.target.value)}/>
 <label>Code à 6 chiffres</label><input type="password" inputMode="numeric" maxLength="6" autoComplete="current-password" value=${cd} onChange=${e=>setCd(e.target.value.replace(/\D/g,''))} onKeyDown=${e=>{if(e.key==='Enter')sub()}}/>
 ${err&&h`<div class="er">${err}</div>`}<div style="margin-top:14px"><button class="btn" disabled=${bz} onClick=${sub}>${bz?'Connexion…':'Se connecter'}</button></div>
 <div class="lb" style="text-align:center;margin-top:12px">Un souci d’accès ? Contactez l’assistance ZyQR${SUPPORT?' : '+SUPPORT:''}.</div><div class="lb" style="text-align:center;margin-top:6px;font-size:11px">Version ${VER}</div>${(()=>{try{if(navigator.onLine!==false)return null;const k=JSON.parse(localStorage.getItem('sb-dgqmucserptxhlspixdd-auth-token')),c=k&&k.user&&localStorage.getItem('zendo-cache-'+k.user.id),m=k?(c?'Pas de connexion Internet : ouvre ZyQR, tes données hors connexion sont disponibles.':'Ce compte n’a pas de données hors connexion. Connecte-toi une fois avec Internet.'):'Pas de connexion Internet. La première connexion demande Internet.';return h`<div class="lb" style="text-align:center;margin-top:8px;font-size:12px">${m}</div>`}catch(e){return null}})()}</div></div>`}
function Setup({done}){const[f,setF]=useState({token:'',name:'',phone:'',code:'',code2:''}),[bz,setBz]=useState(false),[err,setErr]=useState('');const s=(k,v)=>setF({...f,[k]:v});
 const go=async()=>{setErr('');if(!/^\d{6}$/.test(f.code))return setErr('Le code doit comporter 6 chiffres.');if(f.code!==f.code2)return setErr('Les deux codes sont différents.');setBz(true);try{await api.setup({token:f.token,name:f.name,phone:f.phone,code:f.code});done()}catch(e){setErr(e.message||'Échec')}setBz(false)};
 return h`<div class="app lgn" style="overflow-y:auto"><div class="card" style="margin:auto;width:92%;max-width:400px;padding:22px"><img class="lg2" src=${LOGO} alt="ZyQR"/><h3 style="text-align:center">Première configuration</h3><div class="lb" style="text-align:center">Création du compte administrateur ZyQR (une seule fois).</div>
 <label>Code de première configuration</label><input value=${f.token} onChange=${e=>s('token',e.target.value)} placeholder="XXXX-XXXX-XXXX"/>
 <label>Ton nom</label><input value=${f.name} onChange=${e=>s('name',e.target.value)}/><label>Ton numéro de téléphone</label><input inputMode="tel" value=${f.phone} onChange=${e=>s('phone',e.target.value)}/>
 <label>Ton code (6 chiffres)</label><input type="password" inputMode="numeric" maxLength="6" value=${f.code} onChange=${e=>s('code',e.target.value.replace(/\D/g,''))}/><label>Confirme ton code</label><input type="password" inputMode="numeric" maxLength="6" value=${f.code2} onChange=${e=>s('code2',e.target.value.replace(/\D/g,''))}/>
 ${err&&h`<div class="er">${err}</div>`}<div style="margin-top:14px"><button class="btn" disabled=${bz} onClick=${go}>${bz?'Création…':'Créer mon compte'}</button></div></div></div>`}
function Gate({c,t,m}){return h`<div class="card" style="text-align:center;padding:28px 16px;margin:auto;max-width:380px"><h3>${t}</h3><div class="lb" style="margin-bottom:12px">${m}</div><button class="btn gh sm" onClick=${c.logout}>Se déconnecter</button></div>`}
function Account({c,x}){const{me,syn,logout,api,flash}=c;const[my,setMy]=useState(null);const load=async()=>{try{const s=await api.session();setMy((await api.details('id',s.user.id))[0])}catch(e){}};useEffect(()=>{load()},[]);const chg=async d=>{try{await api.setPhoto(d);c.setPhoto(d);flash('Photo enregistrée')}catch(e){flash('Photo non enregistrée : vérifie ta connexion')}};const[a,setA]=useState(''),[b,setB]=useState(''),[o,setO]=useState(''),[nm,setNm]=useState(me.name||''),[bz,setBz]=useState(false),[ask,setAsk]=useState(false);
 const saveName=async()=>{const v=nm.trim();if(!v)return flash('Le nom est obligatoire');if(v===me.name)return flash('Rien à modifier');setBz(true);try{await api.setName(v);await c.refreshMe();flash('Nom modifié')}catch(e){flash('Échec : '+(e.message||e))}setBz(false)};
 const save=async()=>{if(!/^\d{6}$/.test(a))return flash('Le code doit comporter 6 chiffres');if(a!==b)return flash('Les deux codes sont différents');if(/^(\d)\1{5}$/.test(a)||'0123456789876543210'.includes(a))return flash('Code trop simple : évite 123456 ou 111111');if(!/^\d{6}$/.test(o))return flash('Saisis ton code actuel');setBz(true);try{await api.checkCode(o);await api.setCode(a);flash('Code modifié');setA('');setB('');setO('')}catch(e){flash('Échec : '+(e.message||e))}setBz(false)};
 const exp=async()=>{setBz(true);try{const r=await api.exportRows(me.role==='admin'?null:me.shop_id,30);saveCsv(buildCsv(r),'zyqr-operations-'+new Date().toLocaleDateString('en-CA')+'.csv');flash('Fichier téléchargé')}catch(e){flash('Échec : '+(e.message||e))}setBz(false)};
 return h`<${Modal} t="Mon compte" x=${x}><${Photo} v=${c.photo} f=${chg} t="Changer ma photo" flash=${flash}/>${my&&h`<${Sheet} c=${c} p=${my} mine=${true} done=${load}/>`}<div><b>${me.name}</b><div class="lb">${me.role==='admin'?'Administrateur ZyQR':me.role==='owner'?'Patron':'Vendeur'}${me.shop_name?' · '+me.shop_name:''}</div></div>
 ${me.role!=='admin'&&h`<div class="lb" style="margin:8px 0">${syn.n?syn.n+' opération(s) en attente d’envoi. ':'Tout est envoyé. '}${syn.f?syn.f+' opération(s) refusée(s) par le serveur.':''}</div>${syn.f>0&&h`<div class="row" style="margin-bottom:8px"><button class="chip" onClick=${c.retryFailed}>Réessayer</button><button class="chip" onClick=${c.dropFailed}>Ignorer</button></div>`}`}
 <div class="lb" style="margin:8px 0">${(()=>{if(me.role==='admin')return 'Ce compte a besoin d’Internet.';try{const k=JSON.parse(localStorage.getItem('sb-dgqmucserptxhlspixdd-auth-token')),q=JSON.parse(localStorage.getItem('zendo-cache-'+k.user.id));return q&&q.st&&q.st.shops&&q.st.shops.length?'Mode hors connexion : disponible'+(q.at?' (données du '+new Date(q.at).toLocaleString('fr-FR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})+')':''):'Mode hors connexion : pas encore disponible. Reste connecté un instant avec Internet.'}catch(e){return 'Mode hors connexion : pas encore disponible.'}})()}</div>${me.role==='admin'?h`<div class="card" style="margin:10px 0"><b>Mes informations</b><label>Nom</label><input value=${nm} onChange=${e=>setNm(e.target.value)}/><div style="margin-top:10px"><button class="btn" disabled=${bz} onClick=${saveName}>Enregistrer mon nom</button></div><div class="lb" style="margin-top:8px">Le numéro de téléphone pourra être modifié avec la gestion des identités.</div></div><label>Code actuel</label><input type="password" inputMode="numeric" maxLength="6" value=${o} onChange=${e=>setO(e.target.value.replace(/\D/g,''))}/><label>Nouveau code (6 chiffres)</label><input type="password" inputMode="numeric" maxLength="6" value=${a} onChange=${e=>setA(e.target.value.replace(/\D/g,''))}/><label>Confirmer le code</label><input type="password" inputMode="numeric" maxLength="6" value=${b} onChange=${e=>setB(e.target.value.replace(/\D/g,''))}/>
 <div style="margin-top:10px"><button class="btn" disabled=${bz} onClick=${save}>Modifier mon code</button></div>`:h`<div class="lb" style="margin:10px 0">Pour modifier ton code ou ton numéro, contacte l’assistance ZyQR.</div>`}
 ${me.role!=='seller'&&h`<${Reports} c=${c}/>`}<div class="lb" style="margin-top:12px">Pour l’installer comme une application : sur Android, menu du navigateur puis « Ajouter à l’écran d’accueil » ; sur iPhone, bouton Partager puis « Sur l’écran d’accueil ».</div>
 <div style="margin-top:14px"><button class="btn gh" onClick=${logout}>Se déconnecter</button></div><//>`}
function Admin({c}){const{ST,flash,api,reload}=c;const smp=useMemo(sampleShops,[]);
 const[vj,setVj]=useState(false),[cf,setCf]=useState(false),[dt,setDt]=useState(NOD),[ph,setPh]=useState(''),[view,setView]=useState('dash'),[sel,setSel]=useState('all'),[pv,setPv]=useState(false),[p1,setP1]=useState(''),[p2,setP2]=useState(''),[zo,setZo]=useState(false),[nn,setNn]=useState(''),[nf0,setNf0]=useState('0'),[ng,setNg]=useState('0'),[dl,setDl]=useState(''),[po,setPo]=useState({name:'',phone:'',code:genCode()}),[cred,setCred]=useState(null),[zs,setZs]=useState(null),[es,setEs]=useState(null),[hs,setHs]=useState(null),[bz,setBz]=useState(false);
 useEffect(()=>{if(view==='dash')return;const fn=()=>setView('dash');NAV.push(fn);return()=>NAV.drop(fn)},[view==='dash']);
 const SHOPS=pv?smp:ST.shops,selShop=SHOPS.find(z=>z.id===sel)||(SHOPS.length===1?SHOPS[0]:null),selV=selShop?selShop.id:'all',SH=selShop?[selShop]:SHOPS;
 const now=Date.now(),b=day0(),days=[0,1,2,3,4,5,6].map(i=>b-(6-i)*864e5),inDay=(ts,i)=>ts>=days[i]&&ts<days[i]+864e5,lab7=days.map(d=>new Date(d).toLocaleDateString('fr-FR',{weekday:'short'}));
 const allTx=SH.flatMap(z=>z.d.tx.map(x=>({...x,shop:z.name,k:!!x.item&&((z.d.items.find(i=>i.id===x.item)||{}).pa>0),lab:x.t==='v'?((z.d.items.find(i=>i.id===x.item)||{}).n||'Vente')+(x.qty?' × '+x.qty:''):(x.note||'Opération')})));
 const sales=allTx.filter(x=>x.t==='v'),exps=allTx.filter(x=>x.t==='d');
 const series=days.map((_,i)=>sum(sales.filter(x=>inDay(x.ts,i)),x=>x.amt)),profit=days.map((_,i)=>sum(sales.filter(x=>x.k&&inDay(x.ts,i)),x=>x.m)-sum(exps.filter(x=>inDay(x.ts,i)),x=>x.amt));
 const today=series[6],yest=series[5],delta=yest>0?Math.round((today-yest)/yest*100):null;
 const dc=SH.flatMap(z=>z.d.debts.filter(q=>q.k==='c')),debtsC=sum(dc,q=>q.amt),nLate=dc.filter(q=>q.days>14).length;
 const modes=['cash','mtn','om','credit'].map(m=>sum(sales.filter(x=>x.mode===m&&x.ts>=days[0]),x=>x.amt)),mTot=sum(modes,q=>q),MN=['Espèces','MTN MoMo','Orange Money','À crédit'];
 const last=z=>Math.max(0,...z.d.tx.map(x=>x.ts)),act=SHOPS.filter(z=>z.active),live=act.filter(z=>last(z)&&now-last(z)<3*864e5).length,idle=act.length-live,off=SHOPS.length-act.length;
 const alerts=[...SH.flatMap(z=>z.d.items.filter(i=>i.q<=i.min).map(i=>({k:z.id+i.id,lv:i.q===0?'rd':'wa',t:i.q===0?'Rupture de stock':'Stock bas',s:z.name+' · '+i.n+' ('+i.q+' en stock)'}))),
  ...SH.flatMap(z=>z.d.debts.filter(q=>q.k==='c'&&q.days>14).map(q=>({k:z.id+q.id,lv:'wa',t:'Dette en retard',s:z.name+' · '+q.name+' · '+fmt(q.amt)}))),
  ...SH.filter(z=>z.active).map(z=>{const l=last(z);return !l?{k:z.id+'n',lv:'in',t:'Aucune opération',s:z.name+' · aucune donnée enregistrée'}:now-l>=3*864e5?{k:z.id+'q',lv:'wa',t:'Boutique sans activité',s:z.name+' · depuis '+Math.floor((now-l)/864e5)+' jours'}:null}).filter(Boolean)].sort((a,b2)=>(a.lv==='rd'?0:1)-(b2.lv==='rd'?0:1));
 const t0=b-29*864e5,rows=selShop?selShop.d.items.map(i=>{const u=sum(selShop.d.tx.filter(x=>x.t==='v'&&x.item===i.id&&x.ts>=t0),x=>x.qty||0);return{k:i.id,n:i.n,q:i.q,min:i.min,u,val:i.q*i.pa,cov:u>0?i.q/(u/30):Infinity}}):[];
 const fast=rows.filter(r=>r.u>0).sort((a,b2)=>b2.u-a.u),mx=Math.max(1,...fast.map(r=>r.u)),slow=rows.filter(r=>r.q>0&&r.u<=2).sort((a,b2)=>b2.val-a.val),imm=sum(slow,r=>r.val);
 const recent=[...allTx].sort((a,b2)=>b2.ts-a.ts).slice(0,6);
 const toggle=async(id,on)=>{try{await api.shopUpdate(id,{active:!on});await reload()}catch(e){flash('Échec : '+(e.message||e))}};
 const addShop=async()=>{const n=nn.trim();if(!n||!po.name.trim()||!po.phone.trim())return flash('Nom de la boutique, nom et numéro du patron obligatoires');if(!/^\d{6}$/.test(po.code))return flash('Le code doit comporter 6 chiffres');const bad=badD(dt);if(bad)return flash(bad);setBz(true);let sid=null;
  try{sid=await api.createShop({name:n,opening_cash:+nf0||0,daily_goal:+ng||0});await api.manage({action:'create_user',role:'owner',shop_id:sid,full_name:po.name.trim(),phone:po.phone,code:po.code});if(ph){try{await api.setPhoto(ph,po.phone);setPh('')}catch(er){flash('Compte créé, photo refusée : '+er.message)}}let zid='';try{zid=await api.setDetails(cleanD(dt),po.phone);setDt(NOD)}catch(er){flash('Compte créé, fiche à compléter : '+er.message)}setCred({id:zid,wa:waNum(dt.whatsapp),email:dt.email.trim(),name:po.name.trim(),phone:po.phone,code:po.code,shop:n});setCf(false);setNn('');setNf0('0');setNg('0');setPo({name:'',phone:'',code:genCode()});await reload();flash('Boutique créée : tout est à 0')}
  catch(e){if(sid)await api.manage({action:'delete_shop',shop_id:sid}).catch(()=>{});flash('Échec : '+(e.message||e))}setBz(false)};
 const delShop=async id=>{if(dl!==id)return setDl(id);setDl('');try{await api.manage({action:'delete_shop',shop_id:id});await reload();flash('Boutique supprimée')}catch(e){flash('Échec : '+(e.message||e))}};
 const pct=q=>mTot?Math.round(q/mTot*100)+' %':'0 %';
 const fastRow=r=>{const rp=r.q<=r.min||r.cov<=7;return h`<div class="it" key=${r.k} style="display:block"><div class="row sp"><b>${r.n}</b><span class=${'bdg '+(r.q===0?'rd':rp?'wa':'ok')}>${r.q===0?'Rupture':rp?'Réapprovisionner':'OK'}</span></div><div class="tr" style="margin:6px 0"><i style=${'width:'+Math.round(r.u/mx*100)+'%'}/></div><div class="lb">${r.u} unité${r.u>1?'s':''} sorties · reste ${r.q}${isFinite(r.cov)?' · couverture ≈ '+Math.round(r.cov)+' j':''}</div></div>`};
 const slowRow=r=>h`<div class="it" key=${r.k}><div><b>${r.n}</b><div class="lb">${r.u===0?'Aucune sortie':r.u+' sortie'+(r.u>1?'s':'')} en 30 j · stock ${r.q}</div></div><div style="text-align:right"><div class="amt" style="font-size:15px">${fmt(r.val)}</div><div class="lb">${r.u===0?'Ne plus commander':'À écouler'}</div></div></div>`;
 const alertRow=a=>h`<div class="it" key=${a.k}><div><div style="font-weight:600">${a.t}</div><div class="lb">${a.s}</div></div><span class=${'bdg '+a.lv}>${a.lv==='rd'?'Urgent':a.lv==='in'?'Info':'À surveiller'}</span></div>`;
 const needShop=h`<div class="pn lb">Choisis une boutique dans la liste en haut : la rotation se calcule boutique par boutique, jamais en mélange.</div>`;
 const grid=h`<${F}>${!SHOPS.length&&h`<div class="card lb">Aucune boutique.</div>`}<div class="g3">${SHOPS.map(z=>{const t=z.d.tx.filter(x=>x.t==='v'&&isToday(x.ts)),l=last(z);return h`<div class="kp" key=${z.id}><div class="row sp"><b>${z.name}</b><span class=${'bdg '+(z.active?'ok':'rd')}>${z.active?'Active':'Inactive'}</span></div><div class="kv">${fmt(sum(t,x=>x.amt))}</div><div class="lb">Ventes du jour · ${t.length} vente${t.length>1?'s':''}</div><div class="lb">Dernière activité : ${l?new Date(l).toLocaleString('fr-FR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}):'aucune'}</div><div class="lb">Dettes clients : ${fmt(sum(z.d.debts.filter(q=>q.k==='c'),q=>q.amt))} · Alertes stock : ${z.d.items.filter(i=>i.q<=i.min).length}</div><button class="btn sm gh" style="margin-top:10px" onClick=${()=>setSel(z.id)}>Ouvrir</button></div>`})}</div><//>`;
 const dash0=h`<${F}><div class="kg">
  <${Kpi} l="Boutiques actives" v=${act.length+' / '+SHOPS.length} s=${off+' inactive'+(off>1?'s':'')}/>
  <${Kpi} l="Ventes du jour" v=${fmt(today)} s=${delta==null?'Pas de comparaison':(delta>=0?'+':'')+delta+' % vs hier'} col=${delta!=null&&delta<0?'#F87171':'#4ADE80'} sp=${series}/>
  <${Kpi} l="Bénéfice estimé du jour" v=${fmt(profit[6])} s="ventes moins dépenses" sp=${profit.map(q=>Math.max(0,q))}/>
  <${Kpi} l="Dettes clients" v=${fmt(debtsC)} s=${nLate+' en retard'} col=${nLate?'#FBBF24':'#8EA2BC'}/></div>
 <div class="g3 a"><${Pnl} t="Flux des ventes (7 jours)"><${Chart} v=${series} l=${lab7}/><//>
  <${Pnl} t="Modes de paiement (7 jours)"><div class="dn"><${Donut} d=${modes} c=${MC} t=${[fmtK(mTot),'F CFA']}/><div class="lgd">${MN.map((n,i)=>h`<div key=${n}><i style=${'background:'+MC[i]}/>${n} <b>${pct(modes[i])}</b></div>`)}</div></div><//>
  <${Pnl} t="Statut des boutiques"><div class="dn"><${Donut} d=${[live,idle,off]} c=${['#4ADE80','#FBBF24','#F87171']} t=${[String(SHOPS.length),'boutiques']}/><div class="lgd"><div><i style="background:#4ADE80"/>Actives <b>${live}</b></div><div><i style="background:#FBBF24"/>Sans activité récente <b>${idle}</b></div><div><i style="background:#F87171"/>Inactives <b>${off}</b></div></div></div><//></div>
 <div class="g3 b"><${Pnl} t="Dernières opérations">${recent.length?recent.map(x=>h`<div class="it" key=${x.id}><div><div style="font-weight:600">${x.lab}</div><div class="lb">${hm(x.ts)} · ${x.shop}${x.seller?' · '+x.seller:''}</div></div><div style="text-align:right"><div class="amt" style=${'font-size:14px;color:'+(x.t==='d'||x.t==='s'?'#F87171':'#4ADE80')}>${x.t==='d'||x.t==='s'?'−':'+'}${fmt(x.amt)}</div><div class="lb">${MODES[x.mode].split(' (')[0]}</div></div></div>`):h`<div class="lb">Aucune opération enregistrée.</div>`}<//>
  <${Pnl} t="Alertes récentes" r=${h`<button class="chip" onClick=${()=>setView('alerts')}>Voir tout</button>`}>${alerts.length?alerts.slice(0,4).map(alertRow):h`<div class="lb">Rien à signaler.</div>`}<//>
  <${Pnl} t="Rotation en bref">${selShop?h`<${F}><div class="lb">Sortent vite</div>${fast.length?fast.slice(0,3).map(fastRow):h`<div class="lb">Aucune sortie enregistrée.</div>`}<div class="lb" style="margin-top:8px">Peinent à sortir · ${fmt(imm)} immobilisés</div>${slow.length?slow.slice(0,3).map(slowRow):h`<div class="lb">Aucun stock dormant.</div>`}<//>`:h`<div class="lb">Choisis une boutique dans la liste en haut pour voir sa rotation.</div>`}<//></div><//>`;
 const shopsV=h`<${F}>${cred&&h`<${Cred} c=${c} q=${cred} x=${()=>setCred(null)}/>`}${ST.shops.map(x=>h`<div class="card" key=${x.id}><div class="row sp"><div><b>${x.name}</b><div class="lb">${x.d.items.length} articles · ${x.staff.length} compte(s)</div></div><span class=${'bdg '+(x.active?'ok':'rd')}>${x.active?'Actif':'Inactif'}</span></div>
  <div class="row sp" style="margin-top:10px"><div class="row"><${Sw} on=${x.active} f=${()=>toggle(x.id,x.active)}/><span class="lb">${x.active?'Actif':'Inactif'}</span></div><div class="row"><button class="chip" onClick=${()=>setEs(x)}>Modifier</button><button class="chip" onClick=${()=>setHs(x)}>Historique</button><button class="chip" onClick=${()=>setZs(x)}>Remettre à zéro</button><button type="button" class="chip" style=${dl===x.id?'color:#F87171;border-color:#F87171':''} onClick=${()=>delShop(x.id)}>${dl===x.id?'Confirmer la suppression':'Supprimer'}</button></div></div>
  <${Staff} c=${c} shop=${x}/></div>`)}
  ${!ST.shops.length&&h`<div class="card lb">Aucune boutique enregistrée. Crée la première avec le formulaire ci-dessous.</div>`}
  <div class="card"><h3 class="fh">Fiche d’inscription · Nouvelle boutique</h3><div class="steps">${['Boutique','Identité','Accès'].map((t,n)=>h`<span key=${t}><i>${n+1}</i>${t}</span>`)}</div><div class="lb" style="margin-bottom:6px">Une nouvelle boutique démarre entièrement à 0 : ventes, stock, dettes et caisse. Le compte du patron est créé en même temps.</div>
  <div class="sec"><div class="stp">1. Boutique</div><label>Nom de la boutique</label><input value=${nn} onChange=${e=>setNn(e.target.value)}/>
  </div><div class="sec"><div class="stp">2. Identité et contact du patron</div><${Photo} v=${ph} f=${setPh} t="Photo du patron ou de la boutique (facultative)" flash=${flash}/><label>Nom du patron</label><input value=${po.name} onChange=${e=>setPo({...po,name:e.target.value})}/>
  <label>Numéro de téléphone du patron</label><input inputMode="tel" placeholder="6XX XX XX XX" value=${po.phone} onChange=${e=>setPo({...po,phone:e.target.value})}/>
  <${Fields} d=${dt} f=${setDt}/><div class="lb" style="margin-top:8px">Le ZyQR-ID est créé automatiquement.</div></div><div class="sec"><div class="stp">3. Accès</div><label>Code d’accès (6 chiffres)</label><div class="row"><input inputMode="numeric" maxLength="6" value=${po.code} onChange=${e=>setPo({...po,code:e.target.value.replace(/\D/g,'')})}/><button class="chip" onClick=${()=>setPo({...po,code:genCode()})}>Générer</button></div>
  <div class="row"><div class="f1"><label>Fond de caisse initial</label><input inputMode="numeric" value=${nf0} onChange=${e=>setNf0(e.target.value.replace(/\D/g,''))}/></div><div class="f1"><label>Objectif de ventes du jour</label><input inputMode="numeric" value=${ng} onChange=${e=>setNg(e.target.value.replace(/\D/g,''))}/></div></div>
  </div><label class="cert"><input type="checkbox" checked=${cf} onChange=${e=>setCf(e.target.checked)}/> Je certifie l’exactitude de ces informations.</label><div style="margin-top:12px"><button class="btn sub" disabled=${bz||!cf} onClick=${addShop}>${bz?'Création…':'Créer la boutique et son compte'}</button></div></div><//>`;
 const stockV=selShop?h`<${F}><div class="lb" style="margin:0 2px 12px">Boutique : <b style="color:var(--tx)">${selShop.name}</b> · calcul automatique à partir des ventes enregistrées. Faible rotation : 2 unités sorties ou moins en 30 jours, avec du stock disponible.</div>
  <div class="g3"><${Pnl} t="Sortent vite" r=${h`<span class="bdg ok">Forte rotation</span>`}>${fast.length?fast.map(fastRow):h`<div class="lb">Aucune sortie enregistrée.</div>`}<//>
  <${Pnl} t="Peinent à sortir" r=${h`<span class="bdg wa">Stock dormant</span>`}><div class="lb" style="margin-bottom:6px">Capital immobilisé (prix d’achat) : <b style="color:var(--tx)">${fmt(imm)}</b></div>${slow.length?slow.map(slowRow):h`<div class="lb">Aucun stock dormant détecté.</div>`}<//></div><//>`:needShop;
 const alertsV=h`<${Pnl} t=${'Alertes ('+alerts.length+')'}>${alerts.length?alerts.map(alertRow):h`<div class="lb">Rien à signaler.</div>`}<//>`;
 const setV=h`<${F}><div class="card"><h3>Mon compte</h3><div class="lb">${c.me.name} · Administrateur ZyQR</div><div style="margin-top:10px"><button class="btn" onClick=${c.openAcc}>Changer mon code ou me déconnecter</button></div></div>
  <${AdminTools} c=${c}/><div class="card"><h3>Données</h3><div class="lb">Les chiffres viennent de la base centrale. Dernière actualisation : ${c.last?hm(c.last):'—'}. L’écran se met à jour tout seul chaque minute.</div></div><//>`;
 const MENU=[['dash','Tableau de bord','grid'],['shops','Boutiques','store'],['stock','Stocks et rotation','box'],['alerts','Alertes','bell'],['hist','Historique','ops'],['settings','Paramètres','tune']];
 return h`<div class="adm"><aside class="sb"><img class="lg" src=${LOGO} alt="ZyQR"/>${MENU.map(([k,l,i])=>h`<button key=${k} class=${view===k?'on':''} onClick=${()=>setView(k)}><${Ic} n=${i} s=${18}/>${l}${k==='alerts'&&alerts.length>0?h`<span class="dot2">${alerts.length}</span>`:null}</button>`)}<div class="gr"></div><button onClick=${c.openAcc}><${Ic} n="lock" s=${18}/>Mon compte</button></aside>
 <div class="ct"><img class="cov" src="zyqr-cover.jpg" alt="ZyQR, Command & Control. Manage. Monitor. Grow."/><header class="tb"><div><div class="lb">Espace administrateur ZyQR</div><b style="font-size:18px">${MENU.find(n=>n[0]===view)[1]}</b></div>
 <div class="row" style="flex-wrap:wrap"><select aria-label="Boutique" value=${selV} onChange=${e=>setSel(e.target.value)}><option value="all">Toutes les boutiques</option>${SHOPS.map(z=>h`<option key=${z.id} value=${z.id}>${z.name}</option>`)}</select><button class="chip" onClick=${c.reload}>Actualiser</button><label class="pvl"><${Sw} on=${pv} f=${()=>setPv(!pv)}/>Aperçu fictif</label></div></header>
 ${pv&&h`<div class="pvb">APERÇU : DONNÉES FICTIVES, non enregistrées. Elles servent uniquement à juger le style.</div>`}
 
 ${view==='dash'&&h`<${Dash} c=${c} fixed=${selV==='all'?'':selV} pick=${setSel}/><button class="btn gh" style="margin:10px 0" onClick=${()=>setVj(!vj)}>${vj?'Masquer':'Voir'} la vue du jour</button>`}
 ${view==='dash'?(!vj?null:selV==='all'?grid:dash0):view==='shops'?shopsV:view==='stock'?stockV:view==='alerts'?alertsV:view==='hist'?(selShop&&!pv?h`<${Hist} key=${selShop.id} api=${api} sid=${selShop.id} mgr=${true}/>`:needShop):setV}</div>${zs&&h`<${Zero} c=${c} shop=${zs} x=${()=>setZs(null)}/>`}${es&&h`<${EditShop} c=${c} shop=${es} x=${()=>setEs(null)}/>`}${hs&&h`<${Modal} t=${'Historique · '+hs.name} x=${()=>setHs(null)}><${Hist} api=${api} sid=${hs.id} mgr=${true}/><//>`}</div>`}
function Hist({api,sid,mgr,back}){
 const[tab,setTab]=useState('j'),[rows,setRows]=useState(null),[note,setNote]=useState(''),[err,setErr]=useState(''),[open,setOpen]=useState(''),[det,setDet]=useState({});
 const KEY='zendo-hist-'+sid,stamp=t=>new Date(t).toLocaleString('fr-FR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
 useEffect(()=>{let ok=true;const to=(p,ms)=>Promise.race([p,new Promise((_,x)=>setTimeout(()=>x(new Error('delai')),ms))]);
  to(api.history(sid,30),12000).then(q=>{if(!ok)return;setRows(q);setNote('');try{localStorage.setItem(KEY,JSON.stringify({at:Date.now(),rows:q}))}catch(e){}}).catch(()=>{if(!ok)return;try{const q=JSON.parse(localStorage.getItem(KEY));if(q&&q.rows){setRows(q.rows);setNote('Hors connexion : données du '+stamp(q.at));return}}catch(e){}setErr('Historique indisponible : vérifie ta connexion Internet.')});return()=>{ok=false}},[sid]);
 useEffect(()=>{const f=e=>{const o=['j','s','m'],n=o.indexOf(tab)+e.detail.dir;if(n>=0&&n<o.length){setTab(o[n]);e.detail.h=true}};window.addEventListener('zswipe',f);return()=>window.removeEventListener('zswipe',f)},[tab]);
 const ago=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.toLocaleDateString('en-CA')},by={};(rows||[]).forEach(x=>{by[x.r_day]=x});
 const DF=t=>new Date(t+'T12:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'short'}),DL=t=>new Date(t+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
 const agg=(a,b)=>{let v=0,e=0,o=0,n=0,p=0,cl=0,g=0,act=0,hp=false;for(let i=a;i<=b;i++){const x=by[ago(i)];if(!x)continue;act++;v+=+x.r_sales;e+=+x.r_expenses;o+=+x.r_draws;n+=x.r_ops;if(x.r_profit!=null){hp=true;p+=+x.r_profit}if(x.r_closed){cl++;g+=+(x.r_gap||0)}}return{v,e,o,n,p,hp,cl,g,act}};
 const KL={sale:'Vente',expense:'Dépense',owner_draw:'Retrait du patron',cash_in:'Entrée',cash_out:'Sortie',debt_in:'Règlement client',debt_out:'Paiement fournisseur'};
 const toggle=async d=>{if(open===d){setOpen('');return}setOpen(d);if(det[d])return;try{const x=await api.dayTx(sid,d);setDet(q=>({...q,[d]:x}))}catch(e){setDet(q=>({...q,[d]:'err'}))}};
 const card=(a,title,sub,key,onClick,extra)=>h`<div class="card" key=${key} onClick=${onClick}><div class="row sp"><b>${title}</b><span class="lb">${a.n} op.</span></div>${sub&&h`<div class="lb">${sub}</div>`}${a.n?h`<div class="lb">Ventes ${fmt(a.v)} · Dépenses ${fmt(a.e)} · Retraits du patron ${fmt(a.o)}</div>${mgr&&a.hp&&h`<div class="lb">Bénéfice estimé ${fmt(a.p)}</div>`}<div class="lb">${a.act} jour(s) d’activité · ${a.cl} clôturé(s)${a.cl?' · écart cumulé '+fmt(a.g):''}</div>`:h`<div class="lb">Aucune opération.</div>`}${extra}</div>`;
 const detail=d=>{const x=det[d];if(open!==d)return null;if(x==='err')return h`<div class="lb" style="margin-top:8px">Détail indisponible sans connexion.</div>`;if(!x)return h`<div class="lb" style="margin-top:8px">Chargement…</div>`;return x.map(t=>h`<div class="it" key=${t.id}><div class="f1">${new Date(t.occurred_at).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})} · ${KL[t.kind]||t.kind} · ${MODES[t.mode]||t.mode}<div class="lb">${t.note||t.party||''} ${t.seller||''}</div></div><b>${fmt(t.amount)}</b></div>`)};
 let body=null;
 if(rows){
  if(tab==='j')body=[0,1,2,3,4,5,6].map(i=>{const d=ago(i);return card(agg(i,i),DL(d),'',d,()=>by[d]&&toggle(d),detail(d))});
  else if(tab==='s')body=[0,1,2,3].map(w=>{const a=7*w,b=7*w+6;return card(agg(a,b),(w?'Semaine du ':'7 derniers jours : du ')+DF(ago(b))+' au '+DF(ago(a)),'','w'+w,null,null)});
  else{const a=agg(0,29);body=card(a,'30 derniers jours','Du '+DF(ago(29))+' au '+DF(ago(0))+(a.act?' · moyenne des ventes par jour d’activité : '+fmt(Math.round(a.v/a.act)):''),'m',null,null)}
 }
 return h`<${F}>${back&&h`<button class="chip" onClick=${back}>← Accueil</button>`}<h3 style="margin:12px 0">Historique</h3><${Chips} o=${[['j','7 jours'],['s','Semaines'],['m','Mois']]} v=${tab} f=${setTab}/>${note&&h`<div class="lb" style="margin:8px 0">${note}</div>`}${err&&h`<div class="card lb" style="margin-top:10px">${err}</div>`}${!rows&&!err&&h`<div class="card lb" style="margin-top:10px">Chargement…</div>`}<div style="margin-top:10px">${body}</div><//>`}
function HistPage({c}){return h`<${Hist} api=${c.api} sid=${c.me.shop_id} mgr=${c.mgr} back=${()=>c.go('home')}/>`}
function EditShop({c,shop,x}){const{api,flash,reload}=c,d=shop.d||{},[n,setN]=useState(shop.name),[f,setF]=useState(String(d.fond||'')),[g,setG]=useState(String(d.goal||'')),[rp,setRp]=useState(!!(d.set&&d.set.reqPhone)),[rr,setRr]=useState(!!(d.set&&d.set.reqRef)),[bz,setBz]=useState(false);
 const num=e=>e.target.value.replace(/\D/g,''),save=async()=>{if(!n.trim())return flash('Le nom est obligatoire');setBz(true);try{await api.updateShop(shop.id,{name:n.trim(),opening_cash:+f||0,daily_goal:+g||0,require_phone:rp,require_ref:rr});await reload();flash('Boutique modifiée');x()}catch(e){flash('Échec : '+(e.message||e))}setBz(false)};
 return h`<${Modal} t="Modifier la boutique" x=${x}><label>Nom de la boutique</label><input value=${n} onChange=${e=>setN(e.target.value)}/><label>Fond de caisse initial (F CFA)</label><input inputMode="numeric" value=${f} onChange=${e=>setF(num(e))}/><label>Objectif de ventes du jour (F CFA)</label><input inputMode="numeric" value=${g} onChange=${e=>setG(num(e))}/><label style="display:flex;gap:8px;align-items:center"><input type="checkbox" style="width:auto" checked=${rp} onChange=${e=>setRp(e.target.checked)}/>Numéro du client obligatoire (Mobile Money)</label><label style="display:flex;gap:8px;align-items:center"><input type="checkbox" style="width:auto" checked=${rr} onChange=${e=>setRr(e.target.checked)}/>Référence de transaction obligatoire</label><div style="margin-top:12px"><button class="btn" disabled=${bz} onClick=${save}>Enregistrer</button></div><//>`}
function App(){
 const[phase,setPhase]=useState('boot'),[me,setMe]=useState(null),[ST,setST]=useState({admin:false,cur:'',shops:[]}),[tab,setTab]=useState('home'),[toast,setToast]=useState(''),[nt,setNt]=useState(false),[nu,setNu]=useState([]),[acc,setAcc]=useState(false),[syn,setSyn]=useState({n:0,f:0}),[bz,setBz]=useState(false),[err,setErr]=useState(''),[online,setOnline]=useState(navigator.onLine!==false),[last,setLast]=useState(0),[setupMode,setSetupMode]=useState(location.hash==='#setup'),[photo,setPhotoS]=useState('');
 const setPhoto=d=>{setPhotoS(d);try{localStorage.setItem('zendo-photo-'+meRef.current.uid,d)}catch(e){}};
 useEffect(()=>{const m=meRef.current;if(phase!=='in'||!m){setPhotoS('');return}setPhotoS(localStorage.getItem('zendo-photo-'+m.uid)||'');api.myPhoto(m.uid).then(d=>{if(meRef.current&&meRef.current.uid===m.uid)setPhoto(d)}).catch(()=>{})},[phase]);
 const stRef=useRef(ST),ob=useRef([]),fl=useRef([]),negSeen=useRef(''),busy=useRef(false),meRef=useRef(null),act=useRef({});
 const setSt=n=>{stRef.current=n;setST(n)};
 const saveCache=()=>{const m=meRef.current;if(!m||m.role==='admin')return;try{localStorage.setItem('zendo-cache-'+m.uid,JSON.stringify({st:stRef.current,ob:ob.current,fl:fl.current,at:Date.now()}));if(ob.current.length||fl.current.length)localStorage.setItem('zpend-'+m.uid,JSON.stringify({ob:ob.current,fl:fl.current}));else localStorage.removeItem('zpend-'+m.uid)}catch(e){flash('Sauvegarde locale impossible : libère de la mémoire sur le téléphone')}};
 const sync=()=>{setSyn({n:ob.current.length,f:fl.current.length});saveCache()};
 const flash=t=>{setToast(t);setTimeout(()=>setToast(''),2400)};
 const refresh=async()=>{const m=meRef.current;if(!m||m.role==='admin'||ob.current.length)return;const r=await api.pullShop(m.shop_id,3);if(ob.current.length||!meRef.current||meRef.current.uid!==m.uid)return;r.d.read=((stRef.current.shops[0]||{d:{}}).d.read)||[];setSt({admin:false,cur:r.id,shops:[r]});const ng=(r.d.items||[]).filter(i=>i.q<0).map(i=>i.n).join(', ');if(ng&&ng!==negSeen.current&&m.role==='owner'){negSeen.current=ng;flash('Stock négatif après synchronisation : '+ng)}else if(!ng)negSeen.current='';sync()};
 const flush=async()=>{const m=meRef.current;if(!m||m.role==='admin'||busy.current)return;busy.current=true;
  try{const ss=await api.session();if(!ss||ss.expires_at*1000<=Date.now())throw 0;do{while(ob.current.length){const op=ob.current[0];try{await api.apply(op)}catch(e){if(transient(e))throw e;fl.current.push({...op,err:e.message||String(e)})}ob.current.shift();sync()}await refresh()}while(ob.current.length);setFe('')}catch(e){setFe(e===0?'Reconnecte-toi':'Envoi en échec')}
  busy.current=false};
 useEffect(()=>{const iv=setInterval(()=>{const m=meRef.current;if(m&&m.role!=='admin'&&ob.current.length&&navigator.onLine!==false&&document.visibilityState==='visible')act.current.flush()},20000);return()=>clearInterval(iv)},[]);
 const reload=async()=>{try{const r=await api.adminPull();setSt({admin:true,cur:'',shops:r});setLast(Date.now())}catch(e){flash('Actualisation impossible : '+(e.message||'hors connexion'))}};
 const up=f=>{const st=stRef.current,cur=st.shops.find(x=>x.id===st.cur)||st.shops[0];if(!cur)return;const nd={...cur.d,...f(cur.d)};setSt({...st,shops:st.shops.map(x=>x.id===cur.id?{...x,d:nd}:x)});const ops=diffOps(cur.id,cur.d,nd);if(ops.length){ob.current.push(...ops);sync();flush()}else saveCache()};
 const enter=async uid=>{let m=null;
  try{const c=JSON.parse(localStorage.getItem('zendo-cache-'+uid)),k=JSON.parse(localStorage.getItem('zendo-me-'+uid));
   if(c&&c.st.shops.length&&k&&k.role!=='admin'&&k.profile_active&&k.shop_active){setMe(k);meRef.current={...k,uid};setSt(c.st);ob.current=c.ob||[];fl.current=c.fl||[];setSyn({n:ob.current.length,f:fl.current.length});setPhase('in');
    (async()=>{if(!await api.session()){meRef.current=null;setPhase('out');return}const n=await api.me();if(!n||!n.role)return;localStorage.setItem('zendo-me-'+uid,JSON.stringify(n));setMe(n);meRef.current={...n,uid};if(!n.profile_active||!n.shop_active)setPhase('blocked');else act.current.flush()})().catch(()=>{});return}}catch(e){}
  try{m=await api.me();localStorage.setItem('zendo-me-'+uid,JSON.stringify(m))}catch(e){try{m=JSON.parse(localStorage.getItem('zendo-me-'+uid))}catch(_){}}
  if(!m||!m.role){setErr('Ce compte n’est pas encore configuré. Contactez l’assistance ZyQR.');await api.logout().catch(()=>{});setPhase('out');return}
  setMe(m);meRef.current={...m,uid};
  if(m.role==='admin'){await reload();setPhase('in');return}
  if(!m.profile_active||!m.shop_active){setPhase('blocked');return}
  let cached=null;try{cached=JSON.parse(localStorage.getItem('zendo-cache-'+uid))}catch(e){}
  if(cached&&cached.st&&cached.st.shops&&cached.st.shops.length){setSt(cached.st);ob.current=cached.ob||[];fl.current=cached.fl||[];setSyn({n:ob.current.length,f:fl.current.length});setPhase('in');flush();return}
  try{const z=JSON.parse(localStorage.getItem('zpend-'+uid));if(z&&z.ob&&z.ob.length&&!ob.current.length){ob.current=z.ob;fl.current=z.fl||[];sync()}}catch(e){}
  try{if(ob.current.length)await flush();await refresh();saveCache();setPhase('in')}catch(e){setErr('Une connexion Internet est nécessaire pour la première ouverture.');setPhase('out')}};
 const doLogin=async(p,cd)=>{setBz(true);setErr('');try{await api.login(p,cd);localStorage.setItem('zendo-last-phone',p);const s=await api.session();await enter(s.user.id)}catch(e){const t=e.message||'';setErr(/ban/i.test(t)?'Ce compte est désactivé. Contactez l’assistance ZyQR.':/fetch|network/i.test(t)?'Connexion impossible : vérifie ta connexion Internet.':/invalid|credentials/i.test(t)?'Numéro ou code incorrect.':(t||'Connexion impossible.'))}setBz(false)};
 const refreshMe=async()=>{const n=await api.me();if(n&&n.role){setMe(n);try{localStorage.setItem('zendo-me-'+meRef.current.uid,JSON.stringify(n))}catch(e){}meRef.current={...n,uid:meRef.current.uid}}};
 const reach=async()=>{try{const k=new AbortController(),t=setTimeout(()=>k.abort(),3000),q=await fetch(SB_URL+'/auth/v1/health',{headers:{apikey:SB_KEY},cache:'no-store',signal:k.signal});clearTimeout(t);return q.ok}catch(e){return false}};
 const[lo,setLo]=useState('');const[fe,setFe]=useState(''),[sq,setSq]=useState(false);
 useEffect(()=>{if(phase!=='in')return;let t,ch;const ids=new Set();try{ch=api.live(p=>{const s=(p.new&&p.new.shop_id)||(p.old&&p.old.shop_id);if(s)ids.add(s);clearTimeout(t);t=setTimeout(()=>{const m=meRef.current;if(!m)return;window.dispatchEvent(new CustomEvent('zyqr-live',{detail:[...ids]}));ids.clear();m.role==='admin'?act.current.reload():act.current.flush()},1500)})}catch(e){}
  return()=>{clearTimeout(t);if(ch)api.unlive(ch)}},[phase]);
 const wait=ms=>new Promise(r=>setTimeout(r,ms)),pending=()=>ob.current.length+fl.current.length;
 const finish=async keep=>{if(keep)saveCache();await api.logout().catch(()=>{});localStorage.removeItem('sb-dgqmucserptxhlspixdd-auth-token');
  if(!keep)Object.keys(localStorage).filter(k=>k.indexOf('zendo-')===0&&k!=='zendo-last-phone').forEach(k=>localStorage.removeItem(k));
  meRef.current=null;ob.current=[];fl.current=[];setSt({admin:false,cur:'',shops:[]});setSyn({n:0,f:0});setMe(null);setAcc(false);setTab('home');setLo('');setPhase('out')};
 const logout=async()=>{const up2=navigator.onLine!==false&&await reach();
  if(pending()){setLo('save');if(up2){const end=Date.now()+12000;while(busy.current&&Date.now()<end)await wait(200);if(ob.current.length)await Promise.race([flush(),wait(12000)])}
   if(pending()){setLo('fail');return}}
  if(!up2&&!(await reach())){setLo('');flash('Déconnexion impossible sans Internet : la consultation hors connexion serait perdue.');return}
  await finish(false)};
 useEffect(()=>{const s=document.getElementById('splash');if(!s)return;if(phase==='boot'||bz){s.hidden=false;return}const t=setTimeout(()=>{s.hidden=true},Math.max(0,1600-performance.now()));return()=>clearTimeout(t)},[phase,bz]);
 useEffect(()=>{act.current={flush,reload,refresh}});
 useEffect(()=>{(async()=>{const k=api.kept&&api.kept();const s=k&&k.user&&localStorage.getItem('zendo-cache-'+k.user.id)?k:await api.session().catch(()=>null);if(s)await enter(s.user.id);else setPhase('out')})()},[]);
 useEffect(()=>{const tick=()=>{const m=meRef.current;if(!m)return;m.role==='admin'?act.current.reload():act.current.flush()},on=()=>{setOnline(true);tick()},off=()=>setOnline(false),vis=()=>{if(document.visibilityState==='visible')tick()};
  window.addEventListener('online',on);window.addEventListener('offline',off);document.addEventListener('visibilitychange',vis);const iv=setInterval(()=>{if(document.visibilityState==='visible')tick()},60000);
  return()=>{window.removeEventListener('online',on);window.removeEventListener('offline',off);document.removeEventListener('visibilitychange',vis);clearInterval(iv)}},[]);
 useEffect(()=>{const f=()=>setSetupMode(location.hash==='#setup');window.addEventListener('hashchange',f);return()=>window.removeEventListener('hashchange',f)},[]);
 const sh=ST.shops.find(x=>x.id===ST.cur)||ST.shops[0]||{id:'',name:'ZyQR',active:true,d:EMPTY},S={...sh.d,shop:sh.name};
 const T=S.tx.filter(x=>isToday(x.ts)),sales=T.filter(x=>x.t==='v');
 const inn=m=>sum(T.filter(x=>x.mode===m&&(x.t==='v'||x.t==='e')),x=>x.amt),out=m=>sum(T.filter(x=>x.mode===m&&(x.t==='d'||x.t==='s')),x=>x.amt);
 const bal=m=>(m==='cash'?S.fond:0)+inn(m)-out(m),byc=m=>sum(sales.filter(x=>x.mode===m),x=>x.amt);
 const tot=sum(sales,x=>x.amt),exp=sum(T.filter(x=>x.t==='d'),x=>x.amt),known=x=>!!x.item&&((S.items.find(i=>i.id===x.item)||{}).pa>0),unkAmt=sum(sales.filter(x=>!known(x)),x=>x.amt),profit=sum(sales.filter(known),x=>x.m)-exp;
 const alerts=S.items.filter(i=>i.q<=i.min).length,dueC=sum(S.debts.filter(d=>d.k==='c'),d=>d.amt),lateD=S.debts.filter(d=>d.k==='c'&&d.days>14);
 const report=cn=>{const e=cn-bal('cash');return'🧾 *CLÔTURE DE CAISSE – '+S.shop+'*\n'+dateStr+'\n\n*Ventes : '+fmt(tot)+'*\n• Espèces : '+fmt(byc('cash'))+'\n• MTN MoMo : '+fmt(byc('mtn'))+'\n• Orange Money : '+fmt(byc('om'))+'\n• À crédit : '+fmt(byc('credit'))+'\n\nDépenses : '+fmt(exp)+(sum(T.filter(x=>x.own),x=>x.amt)?'\nRetraits du patron : '+fmt(sum(T.filter(x=>x.own),x=>x.amt)):'')+(mgr?'\nBénéfice estimé : '+fmt(profit)+(unkAmt>0?' (N/D sur '+fmt(unkAmt)+', prix d’achat manquant)':''):'')+'\n\n*Caisse espèces*\nFond initial : '+fmt(S.fond)+'\nThéorique : '+fmt(bal('cash'))+'\nCompté : '+fmt(cn)+'\nÉcart : '+(e===0?'0':(e>0?'+':'−')+fmt(Math.abs(e)))+(watch(T).length?'\n\n*À surveiller*\n'+watch(T).join('\n'):'')+'\n\nSolde MTN : '+fmt(bal('mtn'))+'\nSolde Orange : '+fmt(bal('om'))+'\nDettes clients : '+fmt(dueC)+'\nArticles en alerte : '+alerts+'\n\n_Envoyé depuis ZyQR_'};

 const mgr=!!me&&me.role==='owner';
 const c={photo,setPhoto,S,ST,me,mgr,pend:new Set(ob.current.map(o=>o&&o.row&&o.row.id)),refreshMe,api,up,flash,T,tot,exp,profit,unkAmt,byc,bal,inn,out,alerts,dueC,report,go:setTab,nm:id=>(S.items.find(i=>i.id===id)||{}).n,reload,logout,syn,last,openAcc:()=>setAcc(true),retryFailed:()=>{ob.current.unshift(...fl.current.map(({err,...o})=>o));fl.current=[];sync();flush()},dropFailed:()=>{fl.current=[];sync()}};
 const nf=[...S.items.filter(i=>i.q<=i.min).map(i=>({id:'s:'+i.id+(i.q===0?':o':':l'),t:i.n,b:i.q===0?'En rupture':'Stock bas : '+i.q,c:i.q===0?'rd':'wa'})),...lateD.map(d=>({id:'d:'+d.id,t:d.name,b:'En retard · '+fmt(d.amt),c:'wa'}))];
 useEffect(()=>{window.__zin=phase==='in';NAV.toast=flash;if(phase==='in'){NAV.arm();try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}}},[phase]);
 useEffect(()=>{if(tab==='home')return;const fn=()=>setTab('home');NAV.push(fn);return()=>NAV.drop(fn)},[tab==='home']);
 useEffect(()=>{let x0=0,y0=0,t0=0,ok=false;const ts=e=>{const t=e.touches[0];x0=t.clientX;y0=t.clientY;t0=Date.now();ok=!e.target.closest('input,textarea,select,table,.mo,.noswipe')};
  const te=e=>{if(!ok)return;const t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;if(Math.abs(dx)<70||Math.abs(dx)<Math.abs(dy)*2||Date.now()-t0>700)return;const d={dir:dx<0?1:-1,h:false};window.dispatchEvent(new CustomEvent('zswipe',{detail:d}));
   if(!d.h)setTab(cur=>{const o=['home','ops','caisse','stock','debt'],i=o.indexOf(cur),n=i+d.dir;return i<0||n<0||n>=o.length?cur:o[n]})};
  document.addEventListener('touchstart',ts,{passive:true});document.addEventListener('touchend',te,{passive:true});return()=>{document.removeEventListener('touchstart',ts);document.removeEventListener('touchend',te)}},[]);
 const RK='zyqr-read-'+((me&&me.uid)||''),rd=[...(S.read||[]),...JSON.parse(localStorage.getItem(RK)||'[]')],nb=nf.filter(n=>!rd.includes(n.id)).length,openN=()=>{setNu(nf.filter(n=>!rd.includes(n.id)).map(n=>n.id));localStorage.setItem(RK,JSON.stringify(nf.map(n=>n.id)));up(()=>({read:nf.map(n=>n.id)}));setNt(true)},Scr={home:Home,ops:Sales,caisse:Cash,stock:Stocks,debt:Debts,hist:HistPage,dash:Dash}[tab];

 const tabs=[['home','Accueil','home'],['ops','Opérations','ops'],['caisse','Caisse','cash'],['stock','Stocks','box'],['debt','Dettes','debt'],...(mgr?[['hist','Historique','ops']]:[])];

 if(phase==='boot')return h`<div class="app lgn"><div style="margin:auto;text-align:center"><img class="lg2" src=${LOGO} alt="ZyQR"/><div class="lb">Chargement…</div></div></div>`;
 if(phase==='out')return setupMode?h`<${Setup} done=${()=>{location.hash='';setErr('Compte administrateur ZyQR créé. Connecte-toi avec ton numéro et ton code.')}}/>`:h`<${Login} go=${doLogin} bz=${bz} err=${err}/>`;
 if(phase==='blocked')return h`<div class="app lgn"><${Gate} c=${c} t=${me&&!me.profile_active?'Compte désactivé':'Boutique désactivée'} m="L’accès est suspendu. Contactez l’assistance ZyQR pour le réactiver."/></div>`;
 const sTxt=!online?('Hors connexion'+(syn.n?' · '+syn.n+' en attente':'')):syn.f?syn.f+' refusée(s)':syn.n?syn.n+' en attente':'Synchronisé';
 const LO=lo&&h`<div key="lo" class="lo"><div>${lo==='save'?h`<b>Sauvegarde en cours…</b>`:h`<b>${pending()} opération(s) non envoyée(s)</b>
 ${lo==='fail'?h`<p>Elles restent sur ce téléphone.</p><button class="btn" onClick=${logout}>Réessayer</button><button class="btn gh" onClick=${()=>setLo('sure')}>Se déconnecter en gardant la file</button>`:h`<p>Elles partiront seulement quand ce même compte se reconnectera ici, avec Internet. Ne vide pas les données du navigateur.</p><button class="btn" onClick=${()=>finish(true)}>Confirmer la déconnexion</button>`}<button class="btn gh" onClick=${()=>setLo('')}>Annuler</button>`}</div></div>`;
 const SQ=sq&&h`<${Modal} key="sq" t="Synchronisation" x=${()=>setSq(false)}><div class="row sp"><span>En attente sur ce téléphone</span><b>${ob.current.length}</b></div><div class="row sp"><span>Refusées par le serveur</span><b>${fl.current.length}</b></div>${fe&&h`<div class="er">${fe}</div>`}<button class="btn" style="margin-top:10px" onClick=${()=>act.current.flush()}>Forcer l’envoi</button><//>`;
 return h`${LO}${SQ}<div class=${'app'+(ST.admin?' wide':'')}>${ST.admin?h`<${Admin} c=${c}/>`:h`<${F}><div class="hd"><img class="cov" src="zyqr-cover.jpg" alt="ZyQR, Command & Control. Manage. Monitor. Grow."/><div><div class="who">${photo?h`<img src=${photo} alt="Photo de profil"/>`:h`<span>${((me&&me.name)||'?').charAt(0).toUpperCase()}</span>`}<div><b class="nm">${S.shop}</b><small>${dateStr} <button type="button" onClick=${()=>setSq(true)} class=${'st '+(!online?'off':syn.f?'bad':syn.n?'wait':'ok')}>${fe&&syn.n?fe+' · '+syn.n+' sur le téléphone':sTxt}</button></small></div></div></div><div class="row"><button class="bell" onClick=${openN} aria-label="Notifications"><${Ic} n="bell"/>${nb>0&&h`<span class="dot">${nb}</span>`}</button><button class="bell" onClick=${()=>setAcc(true)} aria-label="Mon compte"><b>${((me&&me.name)||'?').charAt(0).toUpperCase()}</b></button></div></div>
 <main key=${tab}><${Scr} c=${c}/></main>
 <nav>${tabs.map(([k,l,i])=>h`<button key=${k} class=${tab===k?'on':''} onClick=${()=>setTab(k)}><${Ic} n=${i}/>${l}</button>`)}</nav><//>`}
 ${nt&&h`<${Modal} t="Notifications" x=${()=>setNt(false)}>${nf.map(n=>h`<div class="it" key=${n.id}><div><div style="font-weight:600">${n.t}</div>${nu.includes(n.id)&&h`<span class="bdg ok">Nouveau</span>`}</div><span class=${'bdg '+n.c}>${n.b}</span></div>`)}${!nf.length&&h`<div class="lb">Rien à signaler.</div>`}<div class="lb" style="margin:10px 0">Notifications marquées comme lues.</div><button class="btn" onClick=${()=>setNt(false)}>Fermer</button><//>`}
 ${acc&&h`<${Account} c=${c} x=${()=>setAcc(false)}/>`}
 ${toast&&h`<div class="tg">${toast}</div>`}</div>`}
ReactDOM.createRoot(document.getElementById('root')).render(h`<${App}/>`);

if('serviceWorker' in navigator&&location.protocol.indexOf('http')===0)navigator.serviceWorker.register('sw.js').catch(function(){});
