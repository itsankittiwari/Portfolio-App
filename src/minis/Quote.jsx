import { useState } from 'react'

const QUOTES = [
  { text: 'Though this be madness, yet there is method in ’t.', by: 'William Shakespeare, Hamlet' },
  { text: 'The Analytical Engine weaves algebraical patterns just as the Jacquard loom weaves flowers and leaves.', by: 'Ada Lovelace, 1843' },
  { text: 'Where the mind is without fear and the head is held high.', by: 'Rabindranath Tagore, Gitanjali' },
  { text: 'It is a capital mistake to theorize before one has data.', by: 'Arthur Conan Doyle, A Scandal in Bohemia' },
]

export default function Quote() {
  const [i, setI] = useState(3)
  const { text, by } = QUOTES[i]
  const share = `https://twitter.com/intent/tweet?text=${encodeURIComponent(`“${text}” ${by}`)}`
  return (
    <div className="stack">
      <figure aria-live="polite">
        <blockquote>{text}</blockquote>
        <figcaption>{by}</figcaption>
      </figure>
      <div className="btns">
        <button type="button" className="btn" onClick={() => setI((i + 1) % QUOTES.length)}>New quote</button>
        <a className="btn" href={share} target="_blank" rel="noreferrer">Share on Twitter</a>
      </div>
    </div>
  )
}
