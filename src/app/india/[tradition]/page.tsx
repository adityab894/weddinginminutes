import { PageSection } from '@/components/layout/PageSection'
import { pageMetadata } from '@/lib/metadata'
import { Feature } from '@/components/ui/Feature'
import { traditions } from '@/data/traditions'
import { notFound } from 'next/navigation'
type Props = { params: Promise<{ tradition: string }> }
export const dynamicParams = false
export function generateStaticParams() {
  return traditions.map(({ slug }) => ({ tradition: slug }))
}
async function getPage(params: Props['params']) {
  const { tradition: id } = await params
  const item = traditions.find((entry) => entry.slug === id)
  if (!item) notFound()
  return item
}
export async function generateMetadata({ params }: Props) {
  return pageMetadata(await getPage(params))
}
export default async function Page({ params }: Props) {
  const page = await getPage(params)
  const { title: name, rituals } = page
  return (
    <PageSection page={page}>
      <Feature
        label="Traditions to discuss"
        title={rituals.join(' · ')}
        copy={[
          'Every family celebrates differently. Walk us through the order of your ceremonies, including smaller rituals at home, and tell us what to keep off camera.',
          'We’ll tailor the shoot, the tone of each reel and the posting schedule to both families.',
        ]}
        href={'/contact?for=' + encodeURIComponent(name)}
        action="Share your traditions"
      />
    </PageSection>
  )
}
