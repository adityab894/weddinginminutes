const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert')
;(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true})
try{
const p=await b.newPage()
const url=process.env.TEST_URL||require('url').pathToFileURL(process.cwd()+'/public/').href
p.on('pageerror',e=>console.error(e))
p.setDefaultTimeout(3500)
for(const width of [1440,390]){
await p.setViewportSize({width,height:width===390?844:900})
await p.goto(url+"index.html")
await p.waitForTimeout(3300)
await p.screenshot({path:'check-'+width+'.jpg'})
await p.click('.invitation');await p.waitForTimeout(1400);await p.screenshot({path:'check-open-'+width+'.jpg'});await p.keyboard.press('Escape');await p.click('[aria-label="Next slide"]')
await p.click('.hero .play')
await p.keyboard.press('Escape')
await p.click('.map #mh')
await p.waitForURL('**/tradition-0.html')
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
for(const f of fs.readdirSync('public').filter(f=>f.endsWith('.html'))){
await p.goto(url+f)
let errors=await p.evaluate(()=>[document.documentElement.scrollWidth>innerWidth,...Array.from(document.links).filter(a=>!a.href).map(a=>a.textContent)].filter(Boolean))
if(errors.length)console.log(f,errors)
}
console.log('done')
}finally{await b.close()}
})()




