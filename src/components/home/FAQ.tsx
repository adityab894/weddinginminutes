import { questions } from '@/data/faqs'
export function FAQ() {
  return (
    <section className="section faq">
      <h2>
        Before <em>you book</em>
      </h2>
      <div>
        {questions.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
