// v1054: Mars job 59 (Eva 227 files) – each old cover keeps its own items (a cover of many AHUs' sensors is one group), a cover with an empty Item No. column is read, same-number certificates are flagged
const fs=require('fs');const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.route(/jszip/,r=>r.fulfill({path:'/opt/node-tools/node_modules/jszip/dist/jszip.min.js',contentType:'application/javascript'}));const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
const real=fs.existsSync('/tmp/srv/fx59/Cover_8_Items.docx');
const r=await p.evaluate(async(real)=>{const T=window.__T,out={};
 const cv1={fname:'Cover_227-12_to_227-47-2026.docx',mach:{man:'Schneider',name:'AHU',code:'AHU-L01',sn:'006902381',loc:'Coridorr FPL'},items:[{code:'AHU-L01-01/TRH2'},{code:'AHU-L01-02/TRH1'},{code:'FAHU-L01-01/DP'}]};
 const cv2={fname:'Cover_227-47_to_227-89-2026 (1).docx',mach:{man:'Schneider',name:'AHU',code:'AHU-L01',sn:'006902381',loc:'Coridorr FPL'},items:[{code:'AHU-L01-19/TRH1'},{code:'AHU-L01-05/DP'}]};
 const one={fname:'70-001-2025 cover page.doc',mach:{name:'Autoclave',code:'AC-01'},items:[{code:'AC-01/TS1'},{code:'AC-01/TS2'}]};
 out.batch=[T.cvBatch(cv1),T.cvBatch(cv2),T.cvBatch(one)];
 const P={machines:[{id:'old',name:'AHU',code:'AHU-L01-05'}],items:[{id:'i1',code:'AHU-L01-05/DP',machineId:'old'}],depts:['U']};
 const m1=T.cvMach(P,cv1),m2=T.cvMach(P,cv2),m1b=T.cvMach(P,cv1);
 out.mach=[m1.id!==m2.id,m1.id===m1b.id,m1.serial,m1.manufacturer,T.cvKey(cv2)];
 if(real){const F=async n=>{const bl=await fetch('/fx59/'+n).then(x=>x.blob());return new File([bl],n);};
  const c8=await T.coverRead(await F('Cover_8_Items.docx'));out.c8=[c8.items.length,c8.mach&&c8.mach.code,c8.mach&&c8.mach.loc,T.cvBatch(c8)];
  const r8=await T.oldFileItems(await F('Certificates_8.docx'));out.r8=[r8.length,r8.filter(x=>x.sameNo).length,(r8[0].sameNo||{}).no];}
 out.ok=out.batch.join()==='true,true,false'&&out.mach[0]&&out.mach[1]&&out.mach[2]==='006902381'&&out.mach[3]==='Schneider'&&out.mach[4]==='cover_227-47_to_227-89-2026'&&(!real||(out.c8[0]===8&&out.c8[1]==='AHU-L0'&&out.c8[2]==='Coridorr FPL'&&out.c8[3]&&out.r8[0]===8&&out.r8[1]===8&&out.r8[2]==='227-2546-2026'));return out;},real);
let ok=r.ok;if(real){const names=['Cover_227-12_to_227-47-2026.docx','Certificates_227-12_to_227-47-2026.docx','Cover_227-47_to_227-89-2026.docx','Certificates_227-47_to_227-89-2026.docx','Cover_8_Items.docx','Certificates_8.docx'];
 await p.evaluate(async(names)=>{const fs=[];for(const n of names){const bl=await fetch('/fx59/'+n).then(x=>x.blob());fs.push(new File([bl],n));}
  window.__P={id:'t59',items:[{id:'a',code:'AHU-L01-05/DP',machineId:'m5',kind:'machine-item'},{id:'b',code:'AHU-L01-05/TRH1',machineId:'m5',kind:'machine-item'}],machines:[{id:'m5',name:'AHU',code:'AHU-L01-05'},{id:'m0',name:'AHU',code:'AHU-L0'}],depts:['Utilities']};window.__T.oldCertSheet(window.__P,fs);},names);
 await p.waitForTimeout(9000);const w=await p.evaluate(()=>[...document.querySelectorAll('.warnbox .small')].length);await p.click('#ocGo');await p.waitForTimeout(800);
 const g=await p.evaluate(()=>{const P=window.__P;return P.machines.map(m=>m.code+':'+P.items.filter(i=>i.machineId===m.id).length).join(' ')});r.flow=[w,g];ok=ok&&w===3&&g==='AHU-L0:8 AHU-L01:36 AHU-L01:43';}
console.log(JSON.stringify(r),errs.slice(0,2));console.log(ok?'PASS cert-cover-groups':'FAIL cert-cover-groups');await b.close();process.exit(ok?0:1)})()
