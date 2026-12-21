import {DatabaseSync} from 'node:sqlite'
import {readFileSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
import worker from './dist/server/index.js'

const db=new DatabaseSync(':memory:')
db.exec(readFileSync('drizzle/0000_enquiries.sql','utf8'))
db.exec(readFileSync('drizzle/0001_delivery.sql','utf8'))
const mail=[]
globalThis.fetch=async (url,req)=>{
  assert.equal(url,'https://shipmyform.com/to/studio@example.com')
  mail.push(Object.fromEntries(req.body))
  return Response.json({ok:true})
}
const env={ENQUIRY_INBOX:'studio@example.com',DB:{prepare:sql=>({bind:(...args)=>({run:()=>db.prepare(sql).run(...args)})})}}
const origin='https://test.example'
const call=(path,options)=>worker.fetch(new Request(origin+path,options),env)
const target='/api/enquiries'
assert.equal((await call(target)).status,405)
const payload={id:crypto.randomUUID(),fields:[['name','Test'],['consent','on'],['phone','1234567890'],['month','2028-01'],['content','Ritual reels'],['content','Stories']]}
const submit=async(originHeader=origin)=>{
  const body=JSON.stringify(payload)
  return (await call(target,{method:'POST',body,headers:{Origin:originHeader,'Content-Type':'application/json','Content-Length':String(Buffer.byteLength(body))}})).status
}
assert.equal(await submit('https://other.example'),403)
assert.equal(await submit(),204)
assert.equal(await submit(),204)
assert.equal(db.prepare('SELECT COUNT(*) n FROM enquiries').get().n,1)
assert.match(db.prepare('SELECT details FROM enquiries').get().details,/Ritual reels.*Stories/)
payload.fields.push(['website','spam'])
assert.equal(await submit(),400)
payload.fields=[['name','Test'],['phone','1234567890'],['business','Studio'],['consent','on']]
payload.id=crypto.randomUUID()
assert.equal(await submit(),204)
assert.equal(db.prepare("SELECT COUNT(*) n FROM enquiries WHERE form='partners'").get().n,1)
assert.equal(mail.length,2)
assert.equal(mail[0].Deliverables,'Ritual reels, Stories')
assert.equal(mail[1].Business,'Studio')
assert.equal(db.prepare("SELECT COUNT(*) n FROM enquiries WHERE notification='accepted'").get().n,2)
globalThis.fetch=async()=>new Response(null,{status:503})
payload.id=crypto.randomUUID()
assert.equal(await submit(),204)
assert.equal(db.prepare("SELECT COUNT(*) n FROM enquiries WHERE notification='failed'").get().n,1)
for(const route of Object.keys(JSON.parse(readFileSync('.next/prerender-manifest.json')).routes).filter(k=>!k.startsWith('/_'))){
  const result=await call(route)
  assert.equal(result.status,200,route)
  const html=await result.text()
  if(route==='/'){
    assert.match(html,/<button [^>]*aria-haspopup="dialog"[^>]*aria-controls="wedding-films"/)
    assert.match(html,/<dialog [^>]*id="wedding-films"[^>]*closedby="any"/)
    assert.doesNotMatch(html,/Where are you|All destinations|Watch reel|class="slider"|class="progress"|background reel/)
    for(const item of ['Explore packages','Scroll to explore','The entrance','/iphone-wedding.webp','/sangeet-couple.mp4','/sangeet-stage.mp4','/sangeet-party.mp4','/wedding_in_minutes/reel/Dg9LVxjo_YY/'])assert(html.includes(item),item)
    assert.doesNotMatch(html,/\/(celebration|mandap|courtyard)\.(mp4|webp)|Stock footage · Pexels/)
  }
  assert.match(html,/© 2026 Wedding In Minutes\. All rights reserved\./)
  assert.match(html,/href="\/policies">Privacy Policy/)
  assert.match(html,/href="\/terms">Terms of Service/)
  assert.match(html,/href="#top" aria-label="Back to top"/)
  assert(html.includes('href="https://www.instagram.com/wedding_in_minutes/"'))
  assert(html.includes('href="https://api.whatsapp.com/send/?phone=918080505396&amp;text&amp;type=phone_number&amp;app_absent=0"'))
  assert(!html.includes('/creator.webp'))
  assert(!html.includes(env.ENQUIRY_INBOX))
  assert.doesNotMatch(html,/Which celebrations should we film|Stock footage by Pexels|Local preview|127\.0\.0\.1|sample information only/i)
  for(const [,file] of html.matchAll(/(?:src|poster|href)="(\/[^"?]+\.(?:mp4|webp|css|js|woff2))"/g))assert(existsSync('dist/client'+decodeURIComponent(file)),file)
}
console.log('Pages, asset references and enquiry submissions passed')
