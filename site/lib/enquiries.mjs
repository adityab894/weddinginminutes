import {createTransport} from 'nodemailer'
import {createHash} from 'node:crypto'

const labels = {
  business:'Business and speciality', event:'Event', month:'Month', city:'Destination',
  traditions:'Traditions', package:'Package', content:'Deliverables',
  publishing:'Publishing preference', inspiration:'First reel', message:'Message'
}
const allowed = new Set(['name','phone','website','consent','source',...Object.keys(labels)])
const respond = status => new Response(null,{status,headers:{'Cache-Control':'no-store'}})

export function smtpOptions(env) {
  const host = env.BREVO_SMTP_HOST?.trim()
  const port = Number(env.BREVO_SMTP_PORT)
  const user = env.BREVO_SMTP_USER?.trim()
  const pass = env.BREVO_SMTP_PASS?.trim()
  if (host !== 'smtp-relay.brevo.com' || port !== 587 || !user || !pass) {
    throw new Error('Invalid Brevo SMTP configuration')
  }
  return {host,port,secure:false,requireTLS:true,auth:{user,pass},
    tls:{minVersion:'TLSv1.2'},connectionTimeout:6000,greetingTimeout:5000,
    socketTimeout:10000,disableFileAccess:true,disableUrlAccess:true}
}

function parseEnquiry(payload) {
  const {id,fields} = payload || {}
  if (typeof id !== 'string' || !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(id)
      || !Array.isArray(fields) || fields.length > 25) return
  const data = Object.create(null)
  for (const pair of fields) {
    if (!Array.isArray(pair) || pair.length !== 2) return
    const [key,raw] = pair
    if (!allowed.has(key) || typeof raw !== 'string' || raw.length > 2500 || raw.includes('\0')) return
    if (key !== 'content' && key in data) return
    if (key !== 'message' && /[\r\n]/.test(raw)) return
    data[key] = data[key] ? data[key]+', '+raw.trim() : raw.trim()
  }
  const phone = data.phone?.replace(/[ ()-]/g,'')
  if (!data.name || data.name.length > 90 || !/^\+?\d{8,15}$/.test(phone)
      || data.website || data.consent !== 'on') return
  const partner = data.source === 'partners'
  if (partner ? !data.business : !/^\d{4}-(0[1-9]|1[0-2])$/.test(data.month)) return
  const kind = partner ? 'Partnership' : 'Wedding'
  const details = Object.entries(labels).filter(([key])=>data[key])
    .map(([key,label])=>label+': '+data[key])
  return {
    subject:'Wedding In Minutes | '+kind+' enquiry',
    text:['Name: '+data.name,'WhatsApp: '+phone,...details,'','Reference: '+id].join('\n')
  }
}

async function deliver(message,env,transport) {
  const sender = env.BREVO_SENDER_EMAIL?.trim()
  const name = env.BREVO_SENDER_NAME?.trim()
  const recipient = env.ENQUIRY_TO_EMAIL?.trim()
  const address = /^[^\s<>,;@]+@[^\s<>,;@]+\.[^\s<>,;@]+$/
  if (!address.test(sender) || !address.test(recipient) || !name || /[\r\n]/.test(name)) return 503
  const mail = transport(smtpOptions(env))
  const result = await mail.sendMail({from:{name,address:sender},to:recipient,...message})
  return result.accepted?.length === 1 && !result.rejected?.length ? 204 : 502
}

// Bound abuse and coalesce double submissions on each warm server instance.
const recent = new Map()
const attempts = new Map()
function prune(cache,now) {
  for (const [key,entry] of cache) if (entry.until <= now) cache.delete(key)
  if (cache.size >= 1000) cache.delete(cache.keys().next().value)
}

export async function handleEnquiry(request,env=process.env,transport=createTransport) {
  // Next may construct request.url from an internal hostname behind a proxy.
  const url = new URL(request.url)
  const host = request.headers.get('host') || url.host
  const protocol = request.headers.get('x-forwarded-proto') || url.protocol.slice(0,-1)
  if (!['http','https'].includes(protocol) || request.headers.get('origin') !== protocol+'://'+host) return respond(403)
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') return respond(415)
  if (Number(request.headers.get('content-length')) > 32768) return respond(413)
  const body = await request.text().catch(()=>'')
  if (Buffer.byteLength(body) > 32768) return respond(413)
  let message
  try { message = parseEnquiry(JSON.parse(body)) } catch { return respond(400) }
  if (!message) return respond(400)
  const now = Date.now()
  prune(recent,now)
  const key = createHash('sha256').update(message.text).digest('hex')
  const previous = recent.get(key)
  if (previous) return respond(await previous.result)
  const ip = request.headers.get('x-vercel-forwarded-for')?.split(',')[0].trim()
  if (ip) {
    prune(attempts,now)
    const entry = attempts.get(ip) || {count:0,until:now+60000}
    if (++entry.count > 5) return respond(429)
    attempts.set(ip,entry)
  }
  const result = deliver(message,env,transport).catch(error=>{
    console.error('Enquiry delivery failed',error.code || 'SMTP_CONFIGURATION')
    return 502
  })
  recent.set(key,{result,until:now+600000})
  const status = await result
  if (status !== 204) recent.delete(key)
  return respond(status)
}
