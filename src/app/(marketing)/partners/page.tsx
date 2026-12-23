import { PageSection } from '@/components/layout/PageSection'
import { pageMetadata } from '@/lib/metadata'
import { PartnerForm } from '@/components/forms/PartnerForm'
import { pages } from '@/config/site'
const page = pages.partners
export const metadata = pageMetadata(page)
export default function Page() {
  return (
    <PageSection page={page} cta={false}>
      <PartnerForm />
    </PageSection>
  )
}
