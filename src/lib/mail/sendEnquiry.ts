import { createHash } from 'node:crypto'
import { brevo, smtpOptions, type TransportFactory } from './brevo'
import { parseEnquiry } from '../validations/enquiry'
import type { Environment, EnquiryMessage } from '@/types/enquiry'
const respond = (status: number) =>
  new Response(null, { status, headers: { 'Cache-Control': 'no-store' } })
async function deliver(message: EnquiryMessage, env: Environment, transport: TransportFactory) {
  const sender = env.BREVO_SENDER_EMAIL?.trim()
  const name = env.BREVO_SENDER_NAME?.trim()
  const recipient = env.ENQUIRY_TO_EMAIL?.trim()
  const address = /^[^\s<>,;@]+@[^\s<>,;@]+\.[^\s<>,;@]+$/
  if (
    !sender ||
    !recipient ||
    !address.test(sender) ||
    !address.test(recipient) ||
    !name ||
    /[\r\n]/.test(name)
  )
    return 503
  const mail = transport(smtpOptions(env))
  const result = await mail.sendMail({ from: { name, address: sender }, to: recipient, ...message })
  return result.accepted?.length === 1 && !result.rejected?.length ? 204 : 502
}

// Bound abuse and coalesce double submissions on each warm server instance.
const recent = new Map<string, { result: Promise<number>; until: number }>()
const attempts = new Map<string, { count: number; until: number }>()
function prune<T extends { until: number }>(cache: Map<string, T>, now: number) {
  for (const [key, entry] of cache) if (entry.until <= now) cache.delete(key)
  if (cache.size >= 1000) cache.delete(cache.keys().next().value!)
}

export async function handleEnquiry(
  request: Request,
  env: Environment = process.env,
  transport: TransportFactory = brevo,
) {
  // Next may construct request.url from an internal hostname behind a proxy.
  const url = new URL(request.url)
  const host = request.headers.get('host') || url.host
  const protocol = request.headers.get('x-forwarded-proto') || url.protocol.slice(0, -1)
  if (
    !['http', 'https'].includes(protocol) ||
    request.headers.get('origin') !== protocol + '://' + host
  )
    return respond(403)
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json')
    return respond(415)
  if (Number(request.headers.get('content-length')) > 32768) return respond(413)
  const body = await request.text().catch(() => '')
  if (Buffer.byteLength(body) > 32768) return respond(413)
  let message
  try {
    message = parseEnquiry(JSON.parse(body))
  } catch {
    return respond(400)
  }
  if (!message) return respond(400)
  const now = Date.now()
  prune(recent, now)
  const key = createHash('sha256').update(message.text).digest('hex')
  const previous = recent.get(key)
  if (previous) return respond(await previous.result)
  const ip = request.headers.get('x-vercel-forwarded-for')?.split(',')[0].trim()
  if (ip) {
    prune(attempts, now)
    const entry = attempts.get(ip) || { count: 0, until: now + 60000 }
    if (++entry.count > 5) return respond(429)
    attempts.set(ip, entry)
  }
  const result = deliver(message, env, transport).catch((error) => {
    console.error('Enquiry delivery failed', error.code || 'SMTP_CONFIGURATION')
    return 502
  })
  recent.set(key, { result, until: now + 600000 })
  const status = await result
  if (status !== 204) recent.delete(key)
  return respond(status)
}
