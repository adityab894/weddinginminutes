import { createTransport } from 'nodemailer'
import type { Environment, MailTransport } from '@/types/enquiry'
export function smtpOptions(env: Environment) {
  const host = env.BREVO_SMTP_HOST?.trim()
  const port = Number(env.BREVO_SMTP_PORT)
  const user = env.BREVO_SMTP_USER?.trim()
  const pass = env.BREVO_SMTP_PASS?.trim()
  if (host !== 'smtp-relay.brevo.com' || port !== 587 || !user || !pass) {
    throw new Error('Invalid Brevo SMTP configuration')
  }
  return {
    host,
    port,
    secure: false,
    requireTLS: true,
    auth: { user, pass },
    tls: { minVersion: 'TLSv1.2' as const },
    connectionTimeout: 6000,
    greetingTimeout: 5000,
    socketTimeout: 10000,
    disableFileAccess: true,
    disableUrlAccess: true,
  }
}
export type TransportFactory = (options: ReturnType<typeof smtpOptions>) => MailTransport
export const brevo: TransportFactory = (options) => createTransport(options)
