import type { EnquiryMessage } from '@/types/enquiry'
const labels = {
  business: 'Business and speciality',
  event: 'Event',
  month: 'Month',
  city: 'Destination',
  traditions: 'Traditions',
  package: 'Package',
  content: 'Deliverables',
  publishing: 'Publishing preference',
  inspiration: 'First reel',
  message: 'Message',
}
const allowed = new Set(['name', 'phone', 'website', 'consent', 'source', ...Object.keys(labels)])
export function parseEnquiry(payload: unknown): EnquiryMessage | undefined {
  if (!payload || typeof payload !== 'object' || !('id' in payload) || !('fields' in payload))
    return
  const { id, fields } = payload
  if (
    typeof id !== 'string' ||
    !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(id) ||
    !Array.isArray(fields) ||
    fields.length > 25
  )
    return
  const data: Record<string, string> = Object.create(null)
  for (const pair of fields) {
    if (!Array.isArray(pair) || pair.length !== 2) return
    const [key, raw] = pair
    if (!allowed.has(key) || typeof raw !== 'string' || raw.length > 2500 || raw.includes('\0'))
      return
    if (key !== 'content' && key in data) return
    if (key !== 'message' && /[\r\n]/.test(raw)) return
    data[key] = data[key] ? data[key] + ', ' + raw.trim() : raw.trim()
  }
  const phone = data.phone?.replace(/[ ()-]/g, '')
  if (
    !data.name ||
    data.name.length > 90 ||
    !/^\+?\d{8,15}$/.test(phone) ||
    data.website ||
    data.consent !== 'on'
  )
    return
  const partner = data.source === 'partners'
  if (partner ? !data.business : !/^\d{4}-(0[1-9]|1[0-2])$/.test(data.month)) return
  const kind = partner ? 'Partnership' : 'Wedding'
  const details = Object.entries(labels)
    .filter(([key]) => data[key])
    .map(([key, label]) => label + ': ' + data[key])
  return {
    subject: 'Wedding In Minutes | ' + kind + ' enquiry',
    text: ['Name: ' + data.name, 'WhatsApp: ' + phone, ...details, '', 'Reference: ' + id].join(
      '\n',
    ),
  }
}
