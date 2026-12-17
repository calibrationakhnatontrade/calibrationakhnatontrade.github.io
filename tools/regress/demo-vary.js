// v1056: Fill readings – each certificate and point its own error (0 … 9/10 of the limit), a few points out of the limit, stable on redraw
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(3500);
const r=await p.evaluate(()=>{const T=window.__T,devs=[],per=[];let out=0,bad=0;
 for(let n=0;n<60;n++){const it={id:'it'+n,res:'0.1',rMin:'0',rMax:'100',unit:'°C',lim:{type:'abs',val:'1'},old:{status:'found',points:[{point:'20'},{point:'50'},{point:'80'}]}};const d=[];
  it.old.points.forEach((q,i)=>{const x=+T.demoVal(it,i,1,'reading');const dv=Math.round((x-+q.point)*10)/10;d.push(dv);devs.push(dv);if(Math.abs(dv)>1+1e-9)out++;});
  if(d.some(x=>Math.abs(x)>1))bad++;per.push(d.join('/'));}
 const again=+T.demoVal({id:'it5',res:'0.1',rMin:'0',rMax:'100',lim:{type:'abs',val:'1'},old:{status:'found',points:[{point:'20'},{point:'50'},{point:'80'}]}},0,1,'reading');
 const first=20+ +per[5].split('/')[0];
 const kinds=new Set(devs.map(x=>Math.abs(x)));return {kinds:[...kinds].sort(),sameSet:new Set(per).size,out,bad,stable:Math.abs(again-first)<1e-9,sample:per.slice(0,6)};});
const ok=r.kinds.length>=6&&r.sameSet>40&&r.bad>=1&&r.bad<=12&&r.out===r.bad&&r.stable;
console.log(JSON.stringify(r),errs.slice(0,2));console.log(ok?'PASS demo-vary':'FAIL demo-vary');await b.close();process.exit(ok?0:1)})()
