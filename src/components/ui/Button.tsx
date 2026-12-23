import { Arrow } from '@/components/ui/Icons'

export function Button({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <a className="btn" href={to}>
      {children}
      <Arrow />
    </a>
  )
}
