import { PageSection } from '@/components/layout/PageSection'
import { pageMetadata } from '@/lib/metadata'
import { Gallery } from '@/components/home/ReelGallery'
import { Feature } from '@/components/ui/Feature'
import { pages } from '@/config/site'
const page = pages.about
export const metadata = pageMetadata(page)
export default function Page() {
  return (
    <PageSection page={page}>
      <Feature
        label="Backed by Reels In Minutes"
        title="You know the people. We learn the details."
        copy={[
          'Who will start the dancing? Who’s flying in as a surprise? Which family tradition happens before the guests arrive? Those are the questions we ask before a shoot.',
          'We’re a team of content creators and editors working across India. We join you at the celebration, shoot in vertical format and share the edits with you or publish them on your behalf.',
          'Your wedding stays yours. You decide what we film, who approves the content and what goes online.',
        ]}
        href="/process"
        action="See how it works"
      />
      <Gallery />
    </PageSection>
  )
}
