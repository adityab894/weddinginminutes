const reply=status=>new Response(null,{status,headers:{'Cache-Control':'no-store'}})
const site='https://wedding-in-minutes.soaringimpala32.chatgpt.site'
const labels={event:'Event',month:'Month',city:'City',traditions:'Traditions',package:'Collection',content:'Deliverables',publishing:'Publishing',inspiration:'Inspiration',message:'Message',business:'Business'}

async function notify(db,id,name,phone,kind,details,inbox){
  let result='failed'
  try{
    if(!inbox)throw new Error('Missing ENQUIRY_INBOX binding')
    const form=new URLSearchParams({_gotcha:'',name,WhatsApp:phone,Enquiry:kind,Reference:id})
    for(const [key,value] of details){
      if(!Object.hasOwn(labels,key))continue
      const field=labels[key]
      form.set(field,form.has(field)?form.get(field)+', '+value:value)
    }
    const response=await fetch('https://shipmyform.com/to/'+inbox,{
      method:'POST',headers:{Origin:site,Referer:site+'/contact',Accept:'application/json'},
      body:form,signal:AbortSignal.timeout(12000)
    })
    if(response.ok&&(await response.json()).ok===true)result='accepted'
  }catch{/* The private enquiry remains available even during a mail outage. */}
  await db.prepare('UPDATE enquiries SET notification=? WHERE id=?').bind(result,id).run()
  if(result!=='accepted')console.warn('Email relay unavailable for saved enquiry')
}

async function submit(request,db,ctx,inbox){
  if(request.method!=='POST')return reply(405)
  if(request.headers.get('Origin')!==new URL(request.url).origin)return reply(403)
  if(request.headers.get('Content-Type')!=='application/json')return reply(415)
  const length=Number(request.headers.get('Content-Length'))
  if(!length||length>32768)return reply(413)
  const payload=await request.json().catch(()=>null)
  const {id,fields}=payload||{}
  if(typeof id!=='string'||!/^[a-f0-9-]{36}$/.test(id)||!Array.isArray(fields)||fields.length>55)return reply(400)
  if(!fields.every(p=>Array.isArray(p)&&p.length===2&&p.every(v=>typeof v==='string'&&v.length<=2500)))return reply(400)
  const data=Object.fromEntries(fields)
  const name=data.name?.trim(), phone=data.phone?.replace(/[ ()-]/g,'')
  if(!name||name.length>90||data.website||data.consent!=='on'||!/^\+?\d{8,15}$/.test(phone)||!(data.month||data.business?.trim()))return reply(400)
  const details=fields.filter(([k,v])=>v&&!['name','phone','website','source'].includes(k))
  const kind=data.business?'partners':'wedding'
  const saved=await db.prepare("INSERT INTO enquiries (id,submitted_at,name,whatsapp,form,details,notification) VALUES (?,?,?,?,?,?,'pending') ON CONFLICT(id) DO NOTHING")
    .bind(id,new Date().toISOString(),name,phone,kind,JSON.stringify(details)).run()
  if(saved.meta?.changes??saved.changes){
    const delivery=notify(db,id,name,phone,kind,details,inbox)
    if(ctx)ctx.waitUntil(delivery)
    else await delivery
  }
  return reply(204)
}
export default {
  async fetch(request,env,ctx){
    const path=new URL(request.url).pathname.replace(/\/$/,'')||'/'
    if(path==='/api/enquiries')return submit(request,env.DB,ctx,env.ENQUIRY_INBOX)
    if(!['GET','HEAD'].includes(request.method))return reply(405)
    if(Object.hasOwn(pages,path))return new Response(request.method==='HEAD'?null:pages[path],{headers:{'Content-Type':'text/html; charset=utf-8'}})
    if(env.ASSETS)return env.ASSETS.fetch(request)
    return reply(404)
  }
}
