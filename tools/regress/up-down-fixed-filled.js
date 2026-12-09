const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:640}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
for (const m of ['']){
await p.evaluate((m)=>{const T=window.__T;const it=T.newItem({code:'TP/9002',description:'Pressure Transmitter',unit:'bar abs'});it.res='0.01';it.lim={val:'0.25',type:'abs'};if(m)it.updn=m;
 it.old={status:'found',dirs:2,fields:{description:'Pressure Transmitter',range:'(0 : 4) bar abs',resolution:'0.01 bar'},points:[{point:'0.04',ref:'0.0350',ref2:'0.0350',reading:'0.04',reading2:'0.04'},{point:'1.00',ref:'1.0000',reading:'1.00',reading2:'1.00'},{point:'3.16',ref:'3.1651',reading:'3.16',reading2:'3.16'}]};
 it.nv={0:{ref:'0.0350',reading:'0.04'},'0d':{ref:'0.0352'},1:{ref:'1.0000',reading:'1.00'},'1d':{ref:'1.0010'},2:{ref:'3.1651',reading:'3.16'},'2d':{ref:'3.1640'}};
 const pr={id:'u',company:{id:'77',name:'Chemipharm'},info:{cal:'2026-12-01'},items:[it],machines:[]};T.S.projects=[pr];T.S.cur='u';window.__pr=pr;window.__it=it;document.getElementById('sheet-root').innerHTML='';T.readingsSheet(pr,it);},m);
await p.waitForTimeout(700);await p.screenshot({path:'/tmp/srv/ud_'+(m||'fx')+'.png'});
console.log('down',await p.evaluate(()=>[...document.querySelectorAll('input[data-rc$="|reading|2"]')].map(e=>e.value).join(' ')));console.log(m||'fx',await p.evaluate(()=>[...document.querySelectorAll('[data-rd]')].map(e=>e.textContent).join(' ')));}
await p.evaluate(()=>{const T=window.__T;document.getElementById('sheet-root').innerHTML='';document.body.insertAdjacentHTML('beforeend','<div id="pm"></div><div id="cf"></div>');T.tCertEd(window.__pr);});await p.waitForTimeout(1200);
await p.evaluate(()=>{const h=document.querySelector('#shf');const r=h.shadowRoot;const t=[...r.querySelectorAll('h4')].find(x=>/Calibration Results/i.test(x.textContent));t.scrollIntoView();});await p.waitForTimeout(400);await p.screenshot({path:'/tmp/srv/ud_cert.png'});
console.log(errs.slice(0,4));await b.close()})()
