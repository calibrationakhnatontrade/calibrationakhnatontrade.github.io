// v1059: two old covers with one UUT stay two groups (machHeal); humidity + temperature certificate – each table its range from last year's "(0:95) % R. H. & (-10:60) ⁰C" (field cut at "&"), a pressure gauge never keeps another certificate's two tables
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(3500);
const r=await p.evaluate(()=>{const T=window.__T,Q=(s,u)=>({bi:s==='Humidity'?0:1,title:'Calibration Results – '+(s==='Humidity'?'Relative Humidity Indicator':'Temperature Indicator'),short:s,unit:u,res:'0.1',rMin:'',rMax:'',old:{points:[]},nv:{}});
 const a={id:'a',old:{status:'found',gen:{blocks:[]},fields:{range:'(0:95) %'},raw:['Code | AHU-L01-09/TRH1','Range | (0:95) % R. H. & (-10:60) ⁰C','Cal. Range | Environmental']},qs:[Q('Humidity','%R.H.'),Q('Temperature','°C')]};
 const c={id:'c',old:{status:'found',gen:{blocks:[]},fields:{range:'(0:50) °C'},raw:['Range | (0:50) oC & (0:100) % R.H.']},qs:[Q('Humidity','%R.H.'),Q('Temperature','°C')]};
 const d={id:'d',description:'Differential pressure Guage',rMin:'0',rMax:'500',unit:'Pa',old:{status:'found',fields:{range:'(0 : 500) Pa'},points:[{point:'0'}]},qs:[Q('Humidity','%R.H.'),Q('Temperature','°C')]};
 const Qu=(sh,u)=>({bi:0,title:'Calibration Results – '+sh,short:sh,unit:u,res:'0.01',rMin:'',rMax:'',old:{points:[]},nv:{}});
 const ph={id:'ph',old:{status:'found',gen:{blocks:[]},fields:{range:'(0:14) pH & (0:100) °C'},raw:[]},qs:[Qu('pH','pH'),Qu('Temperature','°C')]};
 const cn={id:'cn',old:{status:'found',gen:{blocks:[]},fields:{range:'(0 : 2000) µS/cm & (0 : 80) oC'},raw:[]},qs:[Qu('Conductivity','µS/cm'),Qu('Temperature','°C')]};
 const orp={id:'orp',old:{status:'found',gen:{blocks:[]},fields:{range:'(-1000 : 1000) mV & (0:60) °C'},raw:[]},qs:[Qu('ORP','mV'),Qu('Temperature','°C')]};
 T.qsRangeFill(ph);T.qsRangeFill(cn);T.qsRangeFill(orp);T.qsRangeFill(a);T.qsRangeFill(c);T.mqSetup(d);
 const P={items:[{id:'1',machineId:'A',oldCover:'c1'},{id:'2',machineId:'A',oldCover:'c2'},{id:'3',machineId:'A',oldCover:'c2'}],machines:[{id:'A',name:'AHU',code:'AHU-L01',serial:'006902381',cvSrc:'c1'}]};T.machHeal(P);T.machHeal(P);
 return {o:[ph,cn,orp].map(x=>x.qs.map(q=>q.rMin+':'+q.rMax).join(',')).join(' | '),mh:P.machines.map(m=>m.cvSrc+':'+P.items.filter(i=>i.machineId===m.id).length).join(' '),a:a.qs.map(q=>q.rMin+':'+q.rMax),af:a.old.fields.range,c:c.qs.map(q=>q.rMin+':'+q.rMax),d:(d.qs||[]).length,dr:T.rangeText(d)};});
const ok=r.o==='0:14,0:100 | 0:2000,0:80 | -1000:1000,0:60'&&r.mh==='c1:1 c2:2'&&r.a.join()==='0:95,-10:60'&&/-10:60/.test(r.af)&&r.c.join()==='0:100,0:50'&&r.d===0&&/500/.test(r.dr);
console.log(JSON.stringify(r),errs.slice(0,2));console.log(ok?'PASS qs-range':'FAIL qs-range');await b.close();process.exit(ok?0:1)})()
