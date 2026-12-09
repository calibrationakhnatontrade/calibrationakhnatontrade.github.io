const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:640}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
const r=await p.evaluate(()=>{const T=window.__T;const D=[['FIC 150','Flow Meter'],['PISL50/7A','Pressure transmitter'],['PT15-11A','Pressure Transmitter'],['TE11','Industrial Steam Temperature Transmitter'],['TE15-15','WFI Return Loop Temperature']];
 const pr={id:'s',company:{id:'129',name:'Sanofi'},info:{cal:'2026-12-01'},orderType:'po',items:D.map((d,i)=>{const it=T.newItem({code:d[0],description:d[1]});it.certNo='129-15'+i+'-2026';return it}),machines:[],order:{number:'E006469444',date:'29/11/2026',items:[{no:'1',desc:'Calibration For 3 Flow meter,4 Pressure and 8 Temp',qty:1,price:12000,total:12000,cur:'EGP'}]}};
 pr.items[3].poLine='1';T.S.projects=[pr];T.S.cur='s';window.__p=pr;T.poHeal(pr);T.poSheet(pr);return JSON.stringify({mode:T.prMode(pr),tot:pr.prTotal,lines:pr.items.map(i=>i.poLine),prices:T.genDefaults(pr).prices});});
console.log(r);await p.waitForTimeout(600);await p.screenshot({path:'/tmp/srv/pot1.png'});
await p.click('#poMI');await p.waitForTimeout(400);console.log(await p.evaluate(()=>JSON.stringify({mode:window.__T.prMode(window.__p),lines:window.__p.items.map(i=>i.poLine)})));
await p.click('#poMT');await p.waitForTimeout(400);console.log(await p.evaluate(()=>JSON.stringify({mode:window.__T.prMode(window.__p),tot:window.__p.prTotal})));
console.log(errs.slice(0,3));await b.close()})()
