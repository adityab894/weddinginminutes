import { steps } from '@/data/process'
export function Steps() {
  return (
    <section className="section prose">
      <small className="eyebrow">From first call to first post</small>
      {steps.map(([name, copy], i) => (
        <article key={name}>
          <small>0{i + 1}</small>
          <h3>{name}</h3>
          <p>{copy}</p>
        </article>
      ))}
    </section>
  )
}
