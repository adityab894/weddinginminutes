const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert')
;(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true})
try{
const p=await b.newPage()
const url=process.env.TEST_URL||'http://127.0.0.1:4201/'
p.on('pageerror',e=>console.error(e))
p.setDefaultTimeout(10000)
for(const width of [1440,390]){
await p.setViewportSize({width,height:width===390?844:900})
await p.goto(url)
await p.waitForTimeout(3300)
console.log('3D canvases',await p.locator('canvas').count());await p.screenshot({path:'check-'+width+'.jpg'})
if(await p.locator('.immersive').count()){await p.click('.rail button:nth-child(2)');await p.waitForSelector('.rail button:nth-child(2)[aria-current=step]');await p.click('.rail button:first-child');await p.waitForTimeout(1500)}else{await p.click('.invitation');await p.waitForTimeout(1400);await p.screenshot({path:'check-open-'+width+'.jpg'});await p.keyboard.press('Escape');await p.click('[aria-label="Next slide"]')}
await p.click('.hero .play')
await p.keyboard.press('Escape')
await p.click('.map #mh')
await p.waitForURL('**/tradition-0')
await p.click('.cta .btn')
await p.fill('[name=name]','Test User')
await p.fill('[name=phone]','1234567890')
await p.fill('[name=month]','2028-02')
await p.check('[name=consent]')
await p.click('#first button')
await p.waitForSelector('#second')
assert(await p.isChecked('[value="Marathi lagna"]'))
await p.click('#second .btn')
await p.waitForSelector('form',{state:'hidden'})
}
for(const f of Object.keys(require('./content.cjs').pages)){
assert.equal((await p.request.get(url+(f==='index'?'':f))).status(),200)
}
console.log('done')
}finally{await b.close()}
})()












