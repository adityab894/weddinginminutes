import { PageSection } from '@/components/layout/PageSection'
import { pageMetadata } from '@/lib/metadata'
import { Arrow } from '@/components/ui/Icons'
import { notes } from '@/data/journal'
import { pages } from '@/config/site'
const page = pages.journal
export const metadata = pageMetadata(page)
export default function Page() {
  return (
    <PageSection page={page}>
      <section className="section prose">
        {notes.map(({ title, slug }) => (
          <a key={title} className="row" href={'/journal/' + slug}>
            {title}
            <Arrow />
          </a>
        ))}
      </section>
    </PageSection>
  )
}
