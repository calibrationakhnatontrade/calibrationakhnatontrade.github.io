const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
const r=await p.evaluate(()=>{const T=window.__T,out=[];
 const mk=(cMin,cMax,pts,unit)=>{const it=T.newItem({code:'Centrifuge-1/TM',description:'TIMER',unit:unit||'Hr:Min:Sec'});it.res='1';it.resUnit='min';if(cMin!=null){it.cMin=cMin;it.cMax=cMax;}
  it.lim={val:'5',type:'%'};it.old={status:'found',fields:{description:'TIMER',range:'(39:00:00 : 00:00:00) Hr:Min:Sec',calRange:'(00:00:00 : 00:01:00) Hr:Min:Sec',resolution:'1 min'},points:pts.map(x=>({point:String(x),ref:(x/60).toFixed(4),reading:String(x)}))};it.nv={};pts.forEach((x,i)=>it.nv[i]={ref:(x/60).toFixed(4),reading:String(x)});T.isTimer(it);return it;};
 const pr={id:'x',company:{name:'T',code:'1'},info:{cal:'2026-12-01'},items:[],machines:[]};T.S.projects=[pr];
 [[null,null],['0','60'],['0','1'],['0','3600']].forEach(c=>{const it=mk(c[0],c[1],[5,10,15,20,30,60]);pr.items=[it];out.push('u='+it.unit+'/'+it.resUnit+' tmr='+T.isTimer(it)+' '+c.join('/')+' crt='+T.calRangeText(it)+' issues='+T.misList(it).map(x=>x.msg||x.pt).join(' | '));});
 const it=mk('0','60',[5,90]);pr.items=[it];out.push('true out: '+T.misList(it).map(x=>x.msg||x.pt).join(' | '));
 return out;});console.log(r.join('\n'));console.log(errs.slice(0,3));await b.close()})()
