export function FormSuccess({
  brief,
  phone,
  reset,
  setStatus,
}: {
  brief: string
  phone: string
  reset: () => void
  setStatus: (message: string) => void
}) {
  return (
    <>
      <pre>{brief}</pre>
      <div className="filters">
        <button onClick={reset}>Send another enquiry</button>
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(brief)
              setStatus('Brief copied.')
            } catch {
              setStatus('Select the text above to copy it.')
            }
          }}
        >
          Copy brief
        </button>
        {phone && (
          <a className="btn" href={'https://wa.me/' + phone + '?text=' + encodeURIComponent(brief)}>
            Share on WhatsApp
          </a>
        )}
      </div>
    </>
  )
}
