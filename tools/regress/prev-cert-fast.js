// Regression: last year's certificate for real codes, on the real files (fake linked folder served over http)
const {chromium}=require('playwright');
const CASES=[
 {co:'Jamjoom Pharma',id:'65',code:'S-SS-33',prev:'66-341-2025',want:'66-341-2025'},
 {co:'Al Ahram Beverages',id:'70',code:'18349069',prev:'70-001-2025',want:'70-001-2025'},
];const XX=[
 {co:'Jamjoom Pharma',id:'65',code:'S-SS-08',want:'66-237-2025'},
 {co:'Jamjoom Pharma',id:'65',code:'S-SS-11',want:'66-239-2025'},
 {co:'Jamjoom Pharma',id:'65',code:'S-SS-09',want:'66-327-2025'},
 {co:'Jamjoom Pharma',id:'65',code:'S-SS-13',want:'66-329-2025'},
 {co:'Jamjoom Pharma',id:'65',code:'S-SS-32',want:'66-331-2025'},
 {co:'Jamjoom Pharma',id:'65',code:'S-SS-33',want:'66-341-2025'},
 {co:'Al Ahram Beverages',id:'70',code:'18349069',want:'70-001-2025'},
];
(async()=>{const b=await chromium.launch();const p=await b.newPage();const logs=[];p.on('console',m=>{if(/REG/.test(m.text()))logs.push(m.text())});
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(2500);
const res=await p.evaluate(async(CASES)=>{const man=(await (await fetch('/data/manifest.txt')).text()).trim().split('\n');
  const mkDir=(name,prefix)=>{const kids={};man.forEach(m=>{if(!m.startsWith(prefix))return;const rest=m.slice(prefix.length);const k=rest.split('/')[0];kids[k]=rest.includes('/')?'d':'f';});
    return {kind:'directory',name,entries(){const a=Object.keys(kids);let i=0;return {next:async()=>i<a.length?{done:false,value:[a[i],kids[a[i]]==='d'?mkDir(a[i],prefix+a[i++]+'/'):mkFile(a[i],prefix+a[i++])]}:{done:true}};},
      getDirectoryHandle:async(n)=>{if(kids[n]!=='d')throw new Error('nf');return mkDir(n,prefix+n+'/')},getFileHandle:async(n)=>{if(kids[n]!=='f')throw new Error('nf');return mkFile(n,prefix+n)}};};
  const mkFile=(name,path)=>({kind:'file',name,getFile:async()=>{const b=await (await fetch('/data/'+path.split('/').map(encodeURIComponent).join('/'))).blob();return new File([b],name,{lastModified:1700000000000});}});
  const T=window.__T,L=T.LOC;L.h=mkDir('General','General/');L.kv=async()=>null;L.start();
  for(let k=0;k<200&&(L.scanning||!(L.files||[]).length);k++)await new Promise(r=>setTimeout(r,100));
  const out=[];for(const c of CASES){const p={id:'t'+c.code,company:{name:c.co,code:c.id},info:{cal:'2026-12-01'},items:[]};const it={id:'i'+c.code,code:c.code,prevCert:c.prev,description:'',kind:'unit'};const t0=Date.now();p.items.push(it);T.S.projects=[p];
    let r=null,err='';try{r=await Promise.race([T.findOldCert(p,it),new Promise(rs=>setTimeout(()=>rs({status:'timeout'}),120000))]);}catch(e){err=e.message}
    const got=r&&r.fields?r.fields.certNo:'';out.push({code:c.code,want:c.want,got,status:r&&r.status,file:r&&r.file&&r.file.name,ok:got===c.want,st:it._st+' '+(Date.now()-t0)+'ms',err});}
  return {files:L.files.length,out};},CASES);
let bad=0;console.log('files',res.files);res.out.forEach(o=>{if(!o.ok)bad++;console.log((o.ok?'PASS':'FAIL'),o.code,'want',o.want,'got',o.got||'-',o.status,o.file||'','· '+o.st+' '+o.err);});
console.log(bad?('FAILED '+bad):'PASS prev-cert-fast');await b.close();process.exit(bad?1:0)})();
