import { PageSection } from '@/components/layout/PageSection'
import { pageMetadata } from '@/lib/metadata'
import { Hero } from '@/components/home/Hero'
import { Gallery } from '@/components/home/ReelGallery'
import { PhoneShowcase } from '@/components/home/PhoneShowcase'
import { Packages } from '@/components/home/Packages'
import { FAQ } from '@/components/home/FAQ'
import { Services } from '@/components/home/Services'
import { pages } from '@/config/site'
const page = pages.index
export const metadata = pageMetadata(page)
export default function Page() {
  return (
    <PageSection>
      <Hero />
      <Gallery />
      <PhoneShowcase />
      <Services />
      <Packages />
      <FAQ />
    </PageSection>
  )
}
