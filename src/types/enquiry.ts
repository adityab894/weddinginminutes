export type Environment = Record<string, string | undefined>
export interface EnquiryMessage {
  subject: string
  text: string
}
export interface OutgoingMail extends EnquiryMessage {
  from: { name: string; address: string }
  to: string
}
export interface MailTransport {
  sendMail(message: OutgoingMail): Promise<{ accepted: unknown[]; rejected?: unknown[] }>
}
