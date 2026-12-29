const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const base=process.env.WILDCAR_TEST_URL || 'http://127.0.0.1:3000/';
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
 const p=await b.newPage({ignoreHTTPSErrors:true}); const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 for(const [width,height,label] of [[1440,1040,'desktop'],[390,844,'mobile'],[320,700,'small-mobile'],[768,1024,'tablet']]){
 await p.setViewportSize({width,height});await p.goto(base);await p.evaluate(()=>document.fonts.ready);
 assert.equal(await p.locator('h1').count(),1);assert.equal(await p.locator('img').evaluate(i=>i.complete&&i.naturalWidth>0),true);
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,`${label}: no horizontal overflow`);
 await p.locator('.button-primary[data-demo]').click();assert.equal(await p.locator('dialog').evaluate(d=>d.open),true);
 await p.keyboard.press('Escape');assert.equal(await p.locator('dialog').evaluate(d=>d.open),false);
 await p.locator('.header-action').click();await p.locator('.dialog-done').click();assert.equal(await p.locator('dialog').evaluate(d=>d.open),false);
 await p.locator('.header-action').click();await p.locator('.close-button').click();
 await p.locator('.header-action').click();await p.mouse.click(1,1);assert.equal(await p.locator('dialog').evaluate(d=>d.open),false);
 await p.locator('.header-action').focus();await p.keyboard.press('Enter');
 for(let i=0;i<6;i++){await p.keyboard.press('Tab');assert.equal(await p.evaluate(()=>!!document.activeElement.closest('dialog')),true)}
 await p.keyboard.press('Escape');assert.equal(await p.locator('.header-action').evaluate(e=>e===document.activeElement),true);
 await p.locator('.stock-label').click();assert.match(p.url(),/credits.html#fotografie/);await p.locator('.credits>a').click();
 await p.locator('.text-link').click();assert.equal(await p.evaluate(()=>location.hash),'#servicii');
 await p.locator('.wordmark').click();await p.evaluate(()=>scrollTo(0,0));
 if(label==='desktop'||label==='mobile')await p.screenshot({path:path.join(__dirname,'..',`${label}.png`),fullPage:true});
 await p.locator('.footer a').click();assert.match(await p.title(),/Surse/);assert.equal(await p.locator('h1').textContent(),'Surse și fotografie');
 await p.locator('.credits>a').click(); assert.match(await p.title(),/WILD/);
 console.log(label,'passed');
 }
 assert.deepEqual(errors,[]);console.log('No JavaScript errors');await b.close();
})();
