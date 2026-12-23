import { PageSection } from '@/components/layout/PageSection'
import { pageMetadata } from '@/lib/metadata'
import { Gallery } from '@/components/home/ReelGallery'
import { pages } from '@/config/site'
const page = pages.stories
export const metadata = pageMetadata(page)
export default function Page() {
  return (
    <PageSection page={page}>
      <Gallery full />
    </PageSection>
  )
}
