import {handleEnquiry} from '../../../lib/enquiries.mjs'

export const runtime = 'nodejs'
export const maxDuration = 30

export function POST(request) {
  return handleEnquiry(request)
}
