import { PageSection } from '@/components/layout/PageSection'
import { pageMetadata } from '@/lib/metadata'
import { Gallery } from '@/components/home/ReelGallery'
import { Feature } from '@/components/ui/Feature'
import { pages } from '@/config/site'
const page = pages.engagements
export const metadata = pageMetadata(page)
export default function Page() {
  return (
    <PageSection page={page}>
      <Feature
        label="The first celebration"
        title="Start with the ring exchange."
        copy={[
          'We’ll film the hands, the faces and the moment the families come together. If you want a trend with your friends, send us the reference and tell us who’s in.',
          'Choose a private first edit or let us share the announcement from your account once you approve it.',
        ]}
        href="/contact?for=Engagement"
        action="Enquire about an engagement"
      />
      <Gallery full />
    </PageSection>
  )
}
