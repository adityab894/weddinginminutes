import { PageSection } from '@/components/layout/PageSection'
import { pageMetadata } from '@/lib/metadata'
import { FAQ } from '@/components/home/FAQ'
import { Steps } from '@/components/home/Process'
import { pages } from '@/config/site'
const page = pages.process
export const metadata = pageMetadata(page)
export default function Page() {
  return (
    <PageSection page={page}>
      <Steps />
      <FAQ />
    </PageSection>
  )
}
