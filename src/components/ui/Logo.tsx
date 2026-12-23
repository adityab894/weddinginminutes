export function Logo() {
  return (
    <a href="/" className="brand" aria-label="Wedding in Minutes home">
      <svg
        width="48"
        height="50"
        viewBox="0 0 56 54"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        aria-hidden="true"
      >
        <path d="M28 47Q6 31 28 7Q50 31 28 47ZM28 47Q5 45 6 16Q26 21 28 47ZM28 47Q51 45 50 16Q30 21 28 47ZM28 47Q8 52 1 29Q15 31 28 47ZM28 47Q48 52 55 29Q41 31 28 47Z" />
        <path d="m28 18 2.8 8-2.8 8-2.8-8Z" fill="currentColor" />
        <circle cx="28" cy="2" r="1" fill="currentColor" />
      </svg>
      <span>
        Wedding<small>IN MINUTES</small>
      </span>
    </a>
  )
}
