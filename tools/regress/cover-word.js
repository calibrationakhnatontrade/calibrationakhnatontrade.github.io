// v1034: the Word cover of 26 calipers is one page, as in the view (Ashraf – it came out in 3 pages)
const {chromium}=require('playwright');const fs=require('fs');const {execSync}=require('child_process');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
const b64=await p.evaluate(async()=>{const T=window.__T;const pr={id:'mp',company:{id:'C101',name:'Medical Packaging',code:'183'},depts:['QC'],info:{cal:'2026-12-02',rec:'2026-12-02',iss:'2026-12-14',wo:'2026-11-25'},items:[],machines:[],gen:{}};
 for(let i=0;i<26;i++){const it=T.newItem({code:String(11170+i*137),description:i%3?'Vernier Caliper':'Digital Caliper',manufacturer:i%4?'Mitutoyo':'G Uengly'});it.unit='mm';it.rMin=0;it.rMax=150;it.cMin=0;it.cMax=150;it.lim={type:'abs',val:'0.05',unit:'mm'};it.loc='Production';it.uut={name:'Caliper',manufacturer:'Mitutoyo'};it.old={status:'manual',fields:{},points:[{point:'50'}]};pr.items.push(it);}
 T.S.projects=[pr];const gr=T.coverGroups(pr)[0];gr.from='183-001-2026';gr.to='183-026-2026';let d=T.coverDoc(pr,gr,27);if(d&&d.then)d=await d;if(d instanceof Blob)d=new Uint8Array(await d.arrayBuffer());let s='';const u=new Uint8Array(d);for(let i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);return btoa(s);});
fs.writeFileSync('/tmp/cw/cover.docx',Buffer.from(b64,'base64'));execSync('cd /tmp/cw && soffice --headless --convert-to pdf cover.docx >/dev/null 2>&1');const info=execSync('pdfinfo /tmp/cw/cover.pdf').toString();const n=+(info.match(/Pages:\s+(\d+)/)||[])[1];
console.log('pages',n,errs.slice(0,2));console.log(n===1?'PASS cover-word':'FAIL cover-word');await b.close();process.exit(n===1?0:1)})();
