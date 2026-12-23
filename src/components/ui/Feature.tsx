import { Button } from '@/components/ui/Button'

export function Feature({
  label,
  title,
  copy,
  href,
  action,
}: {
  label: string
  title: string
  copy: string[]
  href: string
  action: string
}) {
  return (
    <section className="section prose">
      <small className="eyebrow">{label}</small>
      <h2>{title}</h2>
      {copy.map((t) => (
        <p key={t}>{t}</p>
      ))}
      {href && <Button to={href}>{action}</Button>}
    </section>
  )
}
