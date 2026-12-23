import { PageSection } from '@/components/layout/PageSection'
import { pageMetadata } from '@/lib/metadata'
import { Places } from '@/components/home/Places'
import { pages } from '@/config/site'
const page = pages.destinations
export const metadata = pageMetadata(page)
export default function Page() {
  return (
    <PageSection page={page}>
      <Places />
    </PageSection>
  )
}
