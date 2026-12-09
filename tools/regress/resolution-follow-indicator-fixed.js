const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:700}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
await p.evaluate(()=>{const T=window.__T;const mk=c=>{const it=T.newItem({code:c,description:'Pressure Transmitter',unit:'bar abs'});it.res='0.01';it.model='PTX 1400';it.old={status:'found',dirs:2,fields:{},points:[{point:'0.03'},{point:'1'}]};it.nv={0:{ref:'0.0350',reading:''},1:{ref:'1.0000',reading:''}};return it};
 const pr={id:'c',company:{id:'77',name:'Chemipharm'},info:{cal:'2026-12-01'},items:[mk('TP/9001'),mk('TP/9002')],machines:[]};T.S.projects=[pr];T.S.cur='c';window.__p=pr;T.readingsSheet(pr,pr.items[1]);});
await p.waitForTimeout(600);const inp=await p.$('input[data-rp="0"]');await inp.fill('0.035554');await inp.press('Tab');await p.waitForTimeout(500);
await p.screenshot({path:'/tmp/srv/res3.png'});
console.log('asked',await p.evaluate(()=>!!document.querySelector('.resask')));await p.click('#rsY');await p.waitForTimeout(300);
console.log(await p.evaluate(()=>JSON.stringify(window.__p.items[1].old.points.map(q=>q.point))+' '+JSON.stringify(window.__p.items[1].resPick)));await p.screenshot({path:'/tmp/srv/res4.png'});
console.log(errs.slice(0,3));await b.close()})()
