import { PageSection } from '@/components/layout/PageSection'
import { pageMetadata } from '@/lib/metadata'
import { Packages } from '@/components/home/Packages'
import { Feature } from '@/components/ui/Feature'
import { destinations, local } from '@/data/destinations'
import { notFound } from 'next/navigation'
type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export function generateStaticParams() {
  return destinations.map(({ slug }) => ({ slug: slug }))
}
async function getPage(params: Props['params']) {
  const { slug: id } = await params
  const item = destinations.find((entry) => entry.slug === id)
  if (!item) notFound()
  return { ...item, title: item.place + ' weddings' }
}
export async function generateMetadata({ params }: Props) {
  return pageMetadata(await getPage(params))
}
export default async function Page({ params }: Props) {
  const page = await getPage(params)
  const { place } = page
  return (
    <PageSection page={page}>
      <Feature
        label="Destination coverage"
        title={'Your celebrations in ' + place}
        copy={[
          local[place] ||
            'From the first arrivals to the final dance, choose the functions and moments you want us to film.',
          'Share your dates, venues and family customs. We’ll confirm travel, crew availability and the posting arrangements for your account.',
        ]}
        href={'/contact?for=' + place}
        action="Enquire for this destination"
      />
      <Packages />
    </PageSection>
  )
}
