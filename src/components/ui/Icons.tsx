export function Arrow({ back = false }) {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="16"
      viewBox="0 0 24 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      style={{ rotate: back ? '180deg' : '0deg' }}
    >
      <path d="M1 8H22M15 1l7 7-7 7" />
    </svg>
  )
}
export function Play() {
  return (
    <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true">
      <path d="M2 1.9q0-1 1-.4l10 6q.8.5 0 1l-10 6q-1 .6-1-.4Z" />
    </svg>
  )
}
