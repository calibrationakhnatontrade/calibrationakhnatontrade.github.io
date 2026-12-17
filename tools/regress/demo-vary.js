// v1056: Fill readings – each certificate and point its own error (0 … 9/10 of the limit), never out of the limit, stable on redraw
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(3500);
const r=await p.evaluate(()=>{const T=window.__T,devs=[],per=[];let out=0,bad=0;
 for(let n=0;n<60;n++){const it={id:'it'+n,res:'0.1',rMin:'0',rMax:'100',unit:'°C',lim:{type:'abs',val:'1'},old:{status:'found',points:[{point:'20'},{point:'50'},{point:'80'}]}};const d=[];
  it.old.points.forEach((q,i)=>{const x=+T.demoVal(it,i,1,'reading');const dv=Math.round((x-+q.point)*10)/10;d.push(dv);devs.push(dv);if(Math.abs(dv)>1+1e-9)out++;});
  if(d.some(x=>Math.abs(x)>1))bad++;per.push(d.join('/'));}
 const again=+T.demoVal({id:'it5',res:'0.1',rMin:'0',rMax:'100',lim:{type:'abs',val:'1'},old:{status:'found',points:[{point:'20'},{point:'50'},{point:'80'}]}},0,1,'reading');
 const first=20+ +per[5].split('/')[0];
 const kinds=new Set(devs.map(x=>Math.abs(x)));return {kinds:[...kinds].sort(),sameSet:new Set(per).size,out,bad,stable:Math.abs(again-first)<1e-9,sample:per.slice(0,6)};});
r.qs=await p.evaluate(()=>{const T=window.__T;const mk=id=>({id,code:'AHU-L01-05/'+id,description:'Temperature & Humidity Return Sensor',res:'0.1',qs:[{res:'0.1',unit:'%R.H.',old:{status:'found',points:[{point:'55.0',limit:'±5'},{point:'55.0',limit:'±5'},{point:'55.0',limit:'±5'}]}},{res:'0.1',unit:'°C',old:{status:'found',points:[{point:'22.0',limit:'±2'},{point:'22.0',limit:'±2'},{point:'22.0',limit:'±2'}]}}],old:{status:'found',points:[]}});
 const C=T.demoClone({id:'dq',items:[mk('TRH1'),mk('TRH2'),mk('TRH3')],machines:[]});return C.items.map(it=>it.qs.map((q,qi)=>Object.keys(q.nv).map(k=>{const v=+q.nv[k].reading;return Math.abs(v-(qi?22:55))<=(qi?2:5)+1e-9?v:'OUT';}).join(',')).join('|'));});
const okQ=new Set(r.qs).size===3&&!r.qs.join().includes('OUT');
const ok=r.kinds.length>=6&&r.sameSet>40&&r.out===0&&r.bad===0&&r.stable&&okQ;
console.log(JSON.stringify(r),errs.slice(0,2));console.log(ok?'PASS demo-vary':'FAIL demo-vary');await b.close();process.exit(ok?0:1)})()
