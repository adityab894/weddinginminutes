import { PageSection } from '@/components/layout/PageSection'
import { pageMetadata } from '@/lib/metadata'
import { Packages } from '@/components/home/Packages'
import { FAQ } from '@/components/home/FAQ'
import { pages } from '@/config/site'
const page = pages.packages
export const metadata = pageMetadata(page)
export default function Page() {
  return (
    <PageSection page={page}>
      <Packages />
      <FAQ />
    </PageSection>
  )
}
