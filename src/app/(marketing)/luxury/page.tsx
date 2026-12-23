import { PageSection } from '@/components/layout/PageSection'
import { pageMetadata } from '@/lib/metadata'
import { Feature } from '@/components/ui/Feature'
import { pages } from '@/config/site'
const page = pages.luxury
export const metadata = pageMetadata(page)
export default function Page() {
  return (
    <PageSection page={page}>
      <Feature
        label="Private coverage"
        title="Some moments belong to your family."
        copy={[
          'Let us know which guests prefer to stay off camera. Choose a private handover, or name the person who can approve content for posting.',
          'Permission to post from your account is separate from permission to feature your content in our portfolio. We ask before sharing any client work.',
        ]}
        href="/packages"
        action="See packages"
      />
    </PageSection>
  )
}
