'use client'
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="section ink">
      <h1>This page couldn’t load.</h1>
      <button className="btn" onClick={reset}>
        Try again
      </button>
    </section>
  )
}
