import { useState } from 'react'

const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*'

function generate(length) {
  // Skip the top of the range so every character is equally likely.
  const limit = Math.floor(256 / CHARS.length) * CHARS.length
  let out = ''
  while (out.length < length) {
    const [n] = crypto.getRandomValues(new Uint8Array(1))
    if (n < limit) out += CHARS[n % CHARS.length]
  }
  return out
}

export default function Password() {
  const [length, setLength] = useState(14)
  const [password, setPassword] = useState(() => generate(14))
  const [note, setNote] = useState('')

  const renew = (n) => {
    setLength(n)
    setPassword(generate(n))
    setNote('')
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(password)
      setNote('Copied')
    } catch {
      setNote('Your browser blocked copying. Select the password instead.')
    }
  }

  return (
    <div className="stack">
      <output className="password">{password}</output>
      <label>
        Length: {length}
        <input id="password-length" type="range" min="8" max="28" value={length} onChange={(e) => renew(Number(e.target.value))} />
      </label>
      <div className="btns">
        <button type="button" className="btn" onClick={() => renew(length)}>New password</button>
        <button type="button" className="btn" onClick={copy}>Copy</button>
        <span aria-live="polite">{note}</span>
      </div>
    </div>
  )
}
