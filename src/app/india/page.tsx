import { PageSection } from '@/components/layout/PageSection'
import { pageMetadata } from '@/lib/metadata'
import { Traditions } from '@/components/home/Traditions'
import { pages } from '@/config/site'
const page = pages.india
export const metadata = pageMetadata(page)
export default function Page() {
  return (
    <PageSection page={page}>
      <section className="section prose">
        <h2>Find your traditions</h2>
        <Traditions />
      </section>
    </PageSection>
  )
}
