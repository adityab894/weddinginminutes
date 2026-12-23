import { PageSection } from '@/components/layout/PageSection'
import { pageMetadata } from '@/lib/metadata'
import { Feature } from '@/components/ui/Feature'
import { pages } from '@/config/site'
const page = pages.terms
export const metadata = pageMetadata(page)
export default function Page() {
  return (
    <PageSection page={page} cta={false}>
      <Feature
        label="Wedding in Minutes"
        title="Booking and coverage"
        copy={[
          'An enquiry starts a conversation. It does not reserve a date. Before you book, we confirm availability and agree with you on the events, travel, fees and deliverables.',
          'Your package sets the number of reels and Stories, the editing schedule and the delivery times. Tell us which moments to prioritise and which to keep private.',
          'We only post to your accounts with your permission. You choose who approves the edits and when we can publish. We ask separately before featuring your wedding in our portfolio.',
          'The reels and images on this site include Pexels footage and AI-generated illustrations. They show ideas for your coverage. Your booking determines what we create for you.',
        ]}
        href="/contact"
        action="Contact us"
      />
    </PageSection>
  )
}
