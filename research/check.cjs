const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const output=process.env.WILDCAR_EVIDENCE_DIR||path.resolve(__dirname,'../../wildcar-polish-evidence');
fs.mkdirSync(output,{recursive:true});
const axePath=process.env.WILDCAR_AXE_PATH||path.join(output,'axe.min.js');
const base=process.env.WILDCAR_TEST_URL||'http://127.0.0.1:3000/';
const stage=process.env.WILDCAR_TEST_STAGE||'after-local';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox']});const p=await b.newPage({ignoreHTTPSErrors:true});const errors=[],badResponses=[];p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)badResponses.push({status:r.status(),url:r.url()})});let report=[];
for(const [width,height,label] of [[1440,1040,'desktop'],[390,844,'mobile'],[320,700,'small-mobile'],[768,1024,'tablet']]){
 await p.setViewportSize({width,height});let response=await p.goto(base,{waitUntil:'networkidle'});assert.equal(response.status(),200);await p.evaluate(()=>document.fonts.ready);
 assert.equal(await p.locator('h1').count(),1);assert.equal(await p.locator('meta[name=robots]').getAttribute('content'),'noindex,nofollow');
 assert.equal(await p.locator('img').evaluate(i=>i.complete&&i.naturalWidth>0),true);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 assert.equal(await p.locator('form,dialog,button').count(),0);assert.equal(await p.locator('.demo-caption').count(),0);assert.match(await p.locator('.footer').textContent(),/Site neoficial/);
 await p.locator('.button-primary').click();assert.equal(await p.evaluate(()=>location.hash),'#servicii');await p.waitForFunction(()=>document.querySelector('#servicii').getBoundingClientRect().top<innerHeight);
 for(const selector of ['.header-action','.services-source a']){assert.equal(await p.locator(selector).getAttribute('href'),'https://www.instagram.com/wildcar_detailing.md/');assert.equal(await p.locator(selector).getAttribute('rel'),'noopener noreferrer');}
 await p.locator('.wordmark').click();await p.evaluate(()=>scrollTo(0,0));
 await p.locator('.footer a').click();assert.match(p.url(),/credits.html#fotografie/);assert.equal(await p.locator('#fotografie').textContent(),'Fotografia');await p.locator('.credits>a').click();
 await p.keyboard.press('Tab');assert.match(await p.evaluate(()=>document.activeElement.textContent),/Sari/);await p.keyboard.press('Enter');assert.equal(await p.evaluate(()=>location.hash),'#continut');
 await p.addScriptTag({path:axePath});const audit=await p.evaluate(async()=>axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','best-practice']}}));
 report.push({viewport:label,violations:audit.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)})),image:await p.locator('img').evaluate(i=>({src:i.currentSrc,width:i.naturalWidth})),pageStatus:response.status()});assert.deepEqual(report.at(-1).violations,[]);
 await p.locator('.wordmark').click();await p.evaluate(()=>scrollTo(0,0));
 if(label==='desktop'||label==='mobile')await p.screenshot({path:path.join(output,`wild-${stage}-${label}.png`),fullPage:true});
 await p.locator('.footer a').click();assert.match(await p.title(),/Surse/);await p.locator('.credits>a').click();
 console.log(label,'passed with no axe violations');
}
assert.deepEqual(errors,[]);assert.deepEqual(badResponses,[]);fs.writeFileSync(path.join(output,`${stage}-results.json`),JSON.stringify({base,report,errors,badResponses},null,2));await b.close()})();
