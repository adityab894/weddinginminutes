const {chromium}=require('playwright'),fs=require('fs')
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const p=await b.newPage()
p.on('pageerror',e=>console.error(e))
p.on('console',e=>{if(e.type()==='error')console.log(e.text().slice(0,200))})
const {pages,header}=require('./content.cjs')
if(!process.env.TEST_URL)await p.route('http://local/**',route=>{
const name=route.request().url().slice(13)
if(!name)return route.fulfill({contentType:'text/html',body:'<meta charset=utf-8><style>'+['style','invitation','palace'].map(x=>fs.readFileSync('app/'+x+'.css')).join('')+'</style><body class="index">'+header+pages.index.body+'<script type=module>import {mount} from "/palace.js";mount(document.querySelector(".hero"))</script>'})
if(name==='palace.js'||name==='couple.js'||name==='tailoring.js'||name==='gathering.js')return route.fulfill({contentType:'text/javascript',body:fs.readFileSync('app/'+name,'utf8').replace("'three'","'/three.module.js'")})
return route.fulfill({path:(name.startsWith('three.')?'node_modules/three/build/':'public/')+name})
})
await p.goto(process.env.TEST_URL||'http://local/')
await p.waitForSelector('.immersive',{timeout:15000})
for(const width of [1050,390]){
await p.setViewportSize({width,height:width===390?844:660})
for(const [i,stop] of [.365,.455,.545,.635,.725,.815,.905,1].entries()){
await p.evaluate(t=>window.scrollTo({top:(document.querySelector('.tour').offsetHeight-document.querySelector('.hero').clientHeight)*t,behavior:'instant'}),stop)
await p.waitForFunction(index=>document.querySelector('.rounds [aria-current=step]')?.textContent===String(Math.min(7,index+1)),i,{timeout:10000})
await p.waitForTimeout(750)
await p.screenshot({path:'tour-'+width+'-'+i+'.jpg'})
console.log(width,i,await p.locator('.rail [aria-current=step]').textContent())
}
await p.getByRole('button',{name:'Replay',exact:true}).click()
await p.waitForFunction(()=>document.querySelector('.rounds span').textContent==='Phera 1 of 7')
await p.locator('.auto').click()
await p.waitForFunction(()=>document.querySelector('.auto').textContent==='Play')
await p.getByRole('button',{name:'Phera 4',exact:true}).click()
await p.waitForFunction(()=>document.querySelector('.rounds span').textContent==='Phera 4 of 7')
console.log('Replay, pause and jump passed')
}
}finally{await b.close()}
})()






