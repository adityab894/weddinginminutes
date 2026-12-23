import { imagePath } from '@/config/images'
import { CallToAction } from '../home/CallToAction'
import type { PageInfo } from '@/lib/metadata'
export function PageSection({
  page,
  children,
  cta = true,
}: {
  page?: PageInfo
  children: React.ReactNode
  cta?: boolean
}) {
  return (
    <>
      {page && (
        <section className="inner">
          <img
            alt=""
            className={'cover ' + page.image}
            src={imagePath(page.image)}
            fetchPriority="high"
          />
          <div>
            <small className="eyebrow">Wedding in Minutes</small>
            <h1>{page.title}</h1>
            <p>{page.description}</p>
          </div>
        </section>
      )}
      {children}
      {cta && <CallToAction />}
    </>
  )
}
