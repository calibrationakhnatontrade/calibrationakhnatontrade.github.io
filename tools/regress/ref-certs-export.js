// Reference certificates: each reference device of the job gets its certificate from ISO17025 › Akhnaton Lab Cert, exported in one zip folder, renamed by description and S/N (Bishoy, 14 Dec 2026)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
const r=await p.evaluate(async()=>{await new Promise((ok)=>{const s=document.createElement('script');s.src='/jszip.min.js';s.onload=ok;document.head.appendChild(s);});const T=window.__T;const D=await (await fetch('/rcdata.json')).json();
 T.S.data=T.S.data||{};T.S.data.devices=D.devs.map(d=>Object.assign({active:true},d));
 const L=T.LOC;L.on=true;L.setFiles(D.files.map((x,i)=>({id:'f'+i,name:x.split('/').pop(),path:'General/ISO17025/Akhnaton Lab Cert/'+x})));L.file=id=>Promise.resolve(new Blob(['pdf '+id],{type:'application/pdf'}));
 const it1=T.newItem({code:'A',description:'Temp'});it1.refs=['d2'];const it2=T.newItem({code:'B',description:'Mixer'});it2.refs=['d23'];const it3=T.newItem({code:'C',description:'Gauge'});it3.refs=['d17','d31'];
 const pr={id:'rc',company:{id:'C008',name:'EVA Pharma – Horus October (Insulin)'},info:{cal:'2026-11-26',refs:[]},items:[it1,it2,it3],machines:[]};T.S.projects=[pr];
 const rows=T.rcRows(pr,null).map(x=>[x.d.id,(x.fs[0]||{}).name||'-',x.sure?'sure':'check'].join(' '));
 let saved=null;const oc=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){saved={name:this.download,href:this.href};};
 const blobs=[];const ou=URL.createObjectURL;URL.createObjectURL=function(bl){blobs.push(bl);return ou.call(URL,bl)};
 T.rcExport(pr,null);await new Promise(r=>setTimeout(r,2500));HTMLAnchorElement.prototype.click=oc;
 let names=[];if(blobs.length){const z=await JSZip.loadAsync(blobs[blobs.length-1]);names=Object.keys(z.files);}
 T.rcSheet(pr,null);await new Promise(r=>setTimeout(r,300));return JSON.stringify({rows,saved:saved&&saved.name,names});});
console.log(r);await p.screenshot({path:'/tmp/srv/rc1.png'});const o=JSON.parse(r);
const ok=o.rows.some(x=>/^d2 Dry 29\.pdf/.test(x))&&o.rows.some(x=>/^d23 RPM 24\.pdf/.test(x))&&o.rows.some(x=>/^d17 DPI610 20 bar\.pdf/.test(x))&&o.names.some(n=>/Dry Heating Block – HART SCIENTIFIC 9140 – SN B25029\.pdf$/.test(n))&&o.names.some(n=>/Not found/.test(n));
console.log(ok?'PASS ref-certs-export':'FAIL ref-certs-export');console.log(errs.slice(0,3));await b.close()})()
