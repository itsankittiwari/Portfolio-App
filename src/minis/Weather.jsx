import { useState } from 'react'

// Open-Meteo is free and needs no key: https://open-meteo.com/en/docs
const GEO = 'https://geocoding-api.open-meteo.com/v1/search?count=1&name='
const API = 'https://api.open-meteo.com/v1/forecast'

function describe(code) {
  if (code === 0) return 'Clear sky'
  if (code <= 3) return 'Some cloud'
  if (code <= 48) return 'Fog'
  if (code <= 57) return 'Drizzle'
  if (code <= 67) return 'Rain'
  if (code <= 77) return 'Snow'
  if (code <= 82) return 'Showers'
  if (code <= 86) return 'Snow showers'
  return 'Thunderstorm'
}

async function getJson(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Weather service answered ${res.status}`)
  return res.json()
}

export default function Weather() {
  const [city, setCity] = useState('')
  const [state, setState] = useState({ note: 'Type a city to fetch its weather.' })

  const search = async (e) => {
    e.preventDefault()
    const name = city.trim()
    if (!name) return
    setState({ note: 'Fetching…', busy: true })
    try {
      const { results } = await getJson(GEO + encodeURIComponent(name))
      if (!results?.length) return setState({ note: `No city found for “${name}”. Check the spelling.` })
      const { latitude, longitude, name: found, country } = results[0]
      const data = await getJson(
        `${API}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&forecast_days=3&timezone=auto`,
      )
      setState({ place: [found, country].filter(Boolean).join(', '), ...data })
    } catch {
      setState({ note: 'The weather service didn’t answer. Try again in a minute.' })
    }
  }

  const { note, busy, place, current, daily } = state
  return (
    <div className="stack">
      <form onSubmit={search} className="search">
        <label>City<input id="city" value={city} autoComplete="off" onChange={(e) => setCity(e.target.value)} /></label>
        <button type="submit" className="btn" disabled={busy}>Get weather</button>
      </form>
      <div aria-live="polite">
        {note ? (
          <p>{note}</p>
        ) : (
          <>
            <p className="temp">{Math.round(current.temperature_2m)}°C</p>
            <p>{describe(current.weather_code)} in {place}</p>
            <ul className="notes">
              {daily.time.map((day, i) => (
                <li key={day}>
                  <b>{new Date(`${day}T12:00`).toLocaleDateString('en-GB', { weekday: 'short' })}</b>{' '}
                  {Math.round(daily.temperature_2m_min[i])}° to {Math.round(daily.temperature_2m_max[i])}°
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
      <p className="fine">Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a></p>
    </div>
  )
}
