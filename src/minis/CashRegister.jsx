import { useState } from 'react'

const NOTES = [500, 200, 100, 50, 20, 10, 5, 2, 1]

function change(amount) {
  return NOTES.map((note) => {
    const count = Math.floor(amount / note)
    amount -= count * note
    return { note, count }
  }).filter((n) => n.count)
}

export default function CashRegister() {
  const [bill, setBill] = useState('263')
  const [cash, setCash] = useState('1000')
  const whole = (v) => /^\d{1,7}$/.test(v)
  const due = Number(cash) - Number(bill)

  let message
  if (!whole(bill) || !whole(cash)) message = 'Enter whole rupees in both boxes.'
  else if (due < 0) message = `₹${-due} short.`
  else if (due === 0) message = 'Nothing to hand back.'
  else message = `Hand back ₹${due}`

  return (
    <div className="stack">
      <div className="fields">
        <label>Bill (₹)<input id="bill" inputMode="numeric" value={bill} onChange={(e) => setBill(e.target.value)} /></label>
        <label>Cash given (₹)<input id="cash" inputMode="numeric" value={cash} onChange={(e) => setCash(e.target.value)} /></label>
      </div>
      <p className="due" aria-live="polite">{message}</p>
      {message.startsWith('Hand') && (
        <ul className="notes">
          {change(due).map(({ note, count }) => (
            <li key={note}><b>₹{note}</b> × {count}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
