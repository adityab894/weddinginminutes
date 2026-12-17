const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const base=process.env.TEST_URL||'http://127.0.0.1:4204'
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  for(const width of [1440,390]){
   const page=await browser.newPage({viewport:{width,height:width===390?844:900},hasTouch:width===390})
   const errors=[]
   page.on('pageerror',e=>{console.error(e);errors.push(e.message)})
   page.setDefaultTimeout(15000)
   const playing=pic=>page.waitForFunction(name=>{
     const video=document.querySelector('.cinema .live.'+name+' video')
     return video&&video.muted&&!video.paused&&video.currentTime>.35
   },pic)
   const paused=()=>page.waitForFunction(()=>document.querySelector('.cinema .live video').paused)
   const shot=label=>page.screenshot({path:'films-'+width+'-'+label+'.jpg',quality:88})
   await page.goto(base)
   await playing('celebration')
   await page.waitForTimeout(900)
   await shot('hero')
   assert(await page.evaluate(()=>document.querySelector('.place').getBoundingClientRect().left-
     document.querySelector('.slider').getBoundingClientRect().right>12))
   await page.click('[aria-label="Pause background reel"]')
   await paused()
   await page.click('[aria-label="Play background reel"]')
   await playing('celebration')
   await page.locator('.cinema .live video').evaluate(v=>{v.currentTime=v.duration-1.3})
   await page.waitForFunction(()=>{
     const incoming=document.querySelector('.cinema .portrait.live')
     const outgoing=document.querySelector('.cinema .celebration.outgoing')
     return incoming&&outgoing&&getComputedStyle(outgoing).opacity==='1'&&
       +getComputedStyle(incoming).opacity>0&&+getComputedStyle(incoming).opacity<1
   })
   await playing('portrait')
   await page.waitForSelector('.cinema .outgoing',{state:'detached'})
   await shot('portrait')
   await page.click('.preview')
   await paused()
   await page.waitForFunction(()=>document.querySelector('dialog[open] .live video')?.currentTime>.5)
   await shot('viewer')
   assert(await page.locator('.screening').evaluate(d=>d.clientHeight-
     Array.from(d.children).reduce((height,child)=>height+child.offsetHeight,0)<5))
   await page.click('[aria-label="Next reel"]')
   await page.waitForFunction(()=>document.querySelector('dialog[open] .live video')?.currentSrc.includes('ritual.mp4'))
   await page.waitForSelector('.projection .outgoing',{state:'detached'})
   await page.keyboard.press('Escape')
   await playing('ritual')
   await page.waitForTimeout(1150)
   await shot('ritual')
   if(width===390){
     await page.evaluate(()=>{
       const target=document.querySelector('.hero')
       for(const [type,clientX] of [['touchstart',300],['touchend',20]]){
         const touch=new Touch({identifier:1,target,clientX,clientY:235})
         target.dispatchEvent(new TouchEvent(type,{bubbles:true,touches:type==='touchstart'?[touch]:[],changedTouches:[touch]}))
       }
     })
     await playing('celebration')
   }
   await page.evaluate(()=>document.querySelector('#reels').scrollIntoView())
   await paused()
   await page.waitForFunction(()=>getComputedStyle(document.querySelector('.gallery .moment')).opacity==='1')
   await page.waitForTimeout(600)
   await shot('gallery')
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}))
   await playing(width===390?'celebration':'ritual')
   await page.emulateMedia({reducedMotion:'reduce'})
   await paused()
   assert.equal(await page.locator('.awaiting').count(),0)
   await page.reload()
   await page.waitForTimeout(750)
   assert(await page.locator('.cinema .live video').evaluate(v=>v.paused&&v.currentTime===0))
   await page.click('[aria-label="Play background reel"]')
   await playing('celebration')
   await page.emulateMedia({reducedMotion:'no-preference'})
   await page.goto(base+'/packages')
   await page.locator('.packages article').last().scrollIntoViewIfNeeded()
   await page.waitForFunction(()=>getComputedStyle(document.querySelector('.packages article:last-child')).opacity==='1')
   assert.deepEqual(errors,[])
   if(width===1440){
     let unblock
     const release=new Promise(resolve=>{unblock=resolve})
     await page.route('**/portrait.mp4',async route=>{await release;await route.continue()})
     await page.goto(base,{waitUntil:'domcontentloaded'})
     await playing('celebration')
     await page.click('[aria-label="Next background reel"]')
     await page.waitForTimeout(1300)
     assert.equal(await page.locator('.cinema .celebration.live').count(),1)
     unblock()
     await playing('portrait')
     await page.click('[aria-label="Previous background reel"]')
     await playing('celebration')
     await page.click('[aria-label="Previous background reel"]')
     await playing('ritual')
     await page.locator('.cinema .ritual video').evaluate(v=>v.currentTime=v.duration-.4)
     await playing('celebration')
     console.log('Delayed media, reverse transitions and wraparound passed')
   }
   await page.close()
   console.log('Playback and motion passed',width)
  }
 }finally{await browser.close()}
})()
