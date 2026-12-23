import { handleEnquiry } from '@/lib/mail/sendEnquiry'

export const runtime = 'nodejs'
export const maxDuration = 30

export function POST(request: Request) {
  return handleEnquiry(request)
}
