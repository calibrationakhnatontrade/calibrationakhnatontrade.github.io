// PDF for the customer: always asks blank / signed / signed+stamp; a cover alone offers blank / stamped (Bishoy, 14 Dec 2026)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
const r=await p.evaluate(async()=>{const T=window.__T,out={};const q=s=>document.querySelector(s);
 T.LSx.set('pvSig','0');
 const cover='<html><head></head><body data-lh="1"><section class="pg">COVER</section></body></html>';
 const cert='<html><head></head><body data-lh="1"><section class="pg"><table class="sig"><tr><td>Name:</td><td>Bishoy</td><td></td><td>Mina</td></tr><tr><td>Signature:</td><td></td><td></td><td></td></tr></table></section></body></html>';
 T.htmlPreview('20 certificates',cover);await new Promise(r=>setTimeout(r,200));q('#pvPdf').click();await new Promise(r=>setTimeout(r,200));
 out.coverAsk=!!q('#pmC')&&!!q('#pmSS')&&!q('#pmS'); out.coverLbl=q('#pmSS')&&q('#pmSS').textContent.slice(0,40); q('#pmX').click();
 T.htmlPreview('one',cert);await new Promise(r=>setTimeout(r,200));q('#pvPdf').click();await new Promise(r=>setTimeout(r,200));
 out.certAsk=!!q('#pmC')&&!!q('#pmS')&&!!q('#pmSS'); q('#pmX').click();
 const h=await T.sigApply(cover,'ss'); out.coverStampCss=/section\.pg::after/.test(h)||h===cover; return out;});
console.log(JSON.stringify(r));console.log(errs.slice(0,3));await b.close()})()
