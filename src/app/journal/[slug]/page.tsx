import { PageSection } from '@/components/layout/PageSection'
import { pageMetadata } from '@/lib/metadata'
import { Feature } from '@/components/ui/Feature'
import { notes } from '@/data/journal'
import { notFound } from 'next/navigation'
type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export function generateStaticParams() {
  return notes.map(({ slug }) => ({ slug: slug }))
}
async function getPage(params: Props['params']) {
  const { slug: id } = await params
  const item = notes.find((entry) => entry.slug === id)
  if (!item) notFound()
  return item
}
export async function generateMetadata({ params }: Props) {
  return pageMetadata(await getPage(params))
}
export default async function Page({ params }: Props) {
  const page = await getPage(params)
  const { description: lead, paragraphs: text } = page
  return (
    <PageSection page={page}>
      <Feature title={lead} copy={text} label="Field notes" href="/journal" action="More stories" />
    </PageSection>
  )
}
