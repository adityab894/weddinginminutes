import {readFileSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
import {handleEnquiry} from './lib/enquiries.mjs'

const origin='https://test.example'
const env={
  BREVO_SMTP_HOST:'smtp-relay.brevo.com',BREVO_SMTP_PORT:'587',
  BREVO_SMTP_USER:'user',BREVO_SMTP_PASS:'test-only',
  BREVO_SENDER_EMAIL:'studio@example.com',BREVO_SENDER_NAME:'Wedding studio',
  ENQUIRY_TO_EMAIL:'team@example.com'
}
const mail=[]
const transport=options=>({
  async sendMail(message){
    assert.equal(options.requireTLS,true)
    assert.equal(options.port,587)
    assert.equal(options.auth.user,env.BREVO_SMTP_USER)
    mail.push(message)
    return {accepted:[message.to],rejected:[]}
  }
})
const basic=[['name','Test'],['consent','on'],['phone','+91 1234567890']]
const wedding=[...basic,['source','/contact'],['month','2028-01'],['content','Ritual reels'],['content','Stories'],['message','Two days\nFamily gathering']]
const partner=[...basic,['source','partners'],['business','Studio']]
const submit=async(fields,{id=crypto.randomUUID(),headers={},send=transport,config=env}={})=>{
  const req=new Request(origin+'/api/enquiries',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json',...headers},body:JSON.stringify({id,fields})})
  return (await handleEnquiry(req,config,send)).status
}
assert.equal(await submit(wedding,{headers:{Origin:'https://other.example'}}),403)
assert.equal(await submit(wedding,{headers:{Host:'public.example','X-Forwarded-Proto':'https',Origin:'https://test.example'}}),403)
assert.equal(await submit(wedding,{headers:{'Content-Type':'text/plain'}}),415)
assert.equal(await submit(wedding,{headers:{'Content-Length':'40000'}}),413)
for(const fields of [basic,wedding.slice(2),[...wedding,['website','spam']],[...wedding,['to','other@example.com']],[...wedding,['name','Injected']],partner.slice(0,-1)]){
  assert.equal(await submit(fields),400)
}
const id=crypto.randomUUID()
assert.deepEqual(await Promise.all([submit(wedding,{id}),submit(wedding,{id})]),[204,204])
assert.equal(await submit(partner),204)
assert.equal(mail.length,2)
assert.equal(mail[0].from.address,env.BREVO_SENDER_EMAIL)
assert.equal(mail[0].to,env.ENQUIRY_TO_EMAIL)
assert.match(mail[0].text,/WhatsApp: \+911234567890/)
assert.match(mail[0].text,/Deliverables: Ritual reels, Stories/)
assert.match(mail[0].text,/Two days\nFamily gathering/)
assert.match(mail[1].subject,/Partnership/)
assert.match(mail[1].text,/Business and speciality: Studio/)
assert.equal(await submit(wedding,{headers:{Host:'public.example','X-Forwarded-Proto':'https',Origin:'https://public.example'}}),204)
assert.equal(await submit(wedding,{config:{...env,ENQUIRY_TO_EMAIL:''}}),503)
const retry=crypto.randomUUID()
assert.equal(await submit(partner,{id:retry,send:()=>({sendMail:async()=>({accepted:[],rejected:['team@example.com']})})}),502)
assert.equal(await submit(partner,{id:retry}),204)
const headers={'x-vercel-forwarded-for':'192.0.2.1'}
for(let i=0;i<5;i++)assert.equal(await submit(wedding,{headers}),204)
assert.equal(await submit(wedding,{headers}),429)
const paths=JSON.parse(readFileSync('.next/server/app-paths-manifest.json'))
assert(paths['/api/enquiries/route'])
const routes=Object.keys(JSON.parse(readFileSync('.next/prerender-manifest.json')).routes).filter(k=>!k.startsWith('/_'))
assert(routes.includes('/contact') && routes.includes('/partners'))
for(const route of routes){
  const html=readFileSync('.next/server/app'+(route==='/'?'/index':route)+'.html','utf8')
  assert.doesNotMatch(html,/ShipMyForm|xsmtpsib-/i)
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
  assert(!html.includes(env.ENQUIRY_TO_EMAIL))
  assert.doesNotMatch(html,/Which celebrations should we film|Stock footage by Pexels|Local preview|127\.0\.0\.1|sample information only/i)
  for(const [,file] of html.matchAll(/(?:src|poster|href)="(\/[^"?]+\.(?:mp4|webp|css|js|woff2))"/g)){
    const path = file.startsWith('/_next/') ? '.next'+file.slice(6) : 'public'+file
    assert(existsSync(decodeURIComponent(path)),file)
  }
}
console.log('Pages, asset references and enquiry submissions passed')
