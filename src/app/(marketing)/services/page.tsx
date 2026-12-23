import { PageSection } from '@/components/layout/PageSection'
import { pageMetadata } from '@/lib/metadata'
import { Packages } from '@/components/home/Packages'
import { FAQ } from '@/components/home/FAQ'
import { Services } from '@/components/home/Services'
import { pages } from '@/config/site'
const page = pages.services
export const metadata = pageMetadata(page)
export default function Page() {
  return (
    <PageSection page={page}>
      <Services />
      <Packages />
      <FAQ />
    </PageSection>
  )
}
