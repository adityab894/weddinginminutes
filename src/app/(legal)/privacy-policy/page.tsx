import { PageSection } from '@/components/layout/PageSection'
import { pageMetadata } from '@/lib/metadata'
import { Feature } from '@/components/ui/Feature'
import { pages } from '@/config/site'
const page = pages.policies
export const metadata = pageMetadata(page)
export default function Page() {
  return (
    <PageSection page={page} cta={false}>
      <Feature
        label="Privacy Policy"
        title="Your information"
        copy={[
          'When you submit an enquiry, our website sends your contact details and brief to our team by email through Brevo. We use these details to respond and plan your coverage. To request a correction or deletion, use the enquiry form and mention your request in the message.',
          'Please leave passwords out of your enquiry. If you contact us through Instagram or WhatsApp, those services also process your messages under their own privacy policies.',
          'The homepage opens with excerpts from a Wedding in Minutes sangeet reel. The gallery includes Pexels footage and generated illustrations for reel ideas. Posting from a couple’s account requires their permission. We seek separate approval before showing client content here.',
        ]}
        href="/contact"
        action="Contact us"
      />
    </PageSection>
  )
}
