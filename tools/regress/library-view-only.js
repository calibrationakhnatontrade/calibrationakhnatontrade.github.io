const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:700}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
for (const who of [{id:'u1',name:'Mohamed Ashraf',role:'engineer'},{id:'u0',name:'Bishoy Ghobrial',role:'superadmin'}]){
 const r=await p.evaluate((who)=>{const T=window.__T;T.S.me=who;T.S.cur=null;document.getElementById('libPop')&&document.getElementById('libPop').remove();T.libPop();T.dsLibSheet('co');const R=document.getElementById('sheet-root');return JSON.stringify({ed:T.libEd(),see:T.libSee(),inputs:R.querySelectorAll('input:not([disabled]),select:not([disabled])').length,dis:R.querySelectorAll('[disabled]').length,ro:!!R.querySelector('.libro')});},who);
 console.log(who.name,r);await p.waitForTimeout(400);await p.screenshot({path:'/tmp/srv/lib_'+who.id+'.png'});}
try{await p.evaluate(()=>{const T=window.__T;T.S.me={id:'u0',name:'Bishoy Ghobrial',role:'superadmin'};document.getElementById('sheet-root').innerHTML='';T.renderLaunch();});await p.waitForTimeout(1500);await p.screenshot({path:'/tmp/srv/lnch.png'});}catch(e){console.log('ln',e.message)}
console.log(errs.slice(0,4));await b.close()})()
