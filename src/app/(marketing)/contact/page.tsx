import { PageSection } from '@/components/layout/PageSection'
import { pageMetadata } from '@/lib/metadata'
import { EnquiryForm } from '@/components/forms/EnquiryForm'
import { pages } from '@/config/site'
const page = pages.contact
export const metadata = pageMetadata(page)
export default function Page() {
  return (
    <PageSection page={page} cta={false}>
      <EnquiryForm />
    </PageSection>
  )
}
