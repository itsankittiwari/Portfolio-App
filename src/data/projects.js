// Recent work, shown first and biggest. Only add what is true and public.
// To feature a screenshot, add image: { src, alt }.
export const featured = [
  { slug: 'manotrack', name: 'ManoTrack', summary: 'Built recently.' },
  { slug: 'document-tool', name: 'Document tool', summary: 'Built recently.' },
  { slug: 'news-app', name: 'News app', summary: 'Built with React, while I was learning React.' },
]

// Oldest first, like the sheet it is.
export const projects = [
  {
    slug: 'quote-generator',
    name: 'Quote Generator',
    year: 2022,
    month: 11,
    summary: 'Get a new quote, then share it on Twitter.',
    demo: 'https://golden-dieffenbachia-3ed8ff.netlify.app/',
    source: 'https://github.com/itsankittiwari/quote-generator',
  },
  {
    slug: 'cash-register',
    name: 'Cash Register',
    year: 2022,
    month: 11,
    summary: 'Enter the bill and the cash you were given. It tells you what to hand back, and in how many notes.',
    demo: 'https://main--tubular-cendol-7b63db.netlify.app/',
    source: 'https://github.com/itsankittiwari/Cash-Register',
  },
  {
    slug: 'weather-app',
    name: 'Weather App',
    year: 2023,
    month: 6,
    summary: 'Search for a city and get its current conditions and forecast, fetched from a weather service over a REST API.',
    // No demo link: weather-m1d7tk1i0-itsankittiwaris-projects.vercel.app asks visitors to log in to Vercel.
    // Add the project's public address here as `demo`.
    source: 'https://github.com/itsankittiwari/WeatherApp',
  },
  {
    slug: 'password-generator',
    name: 'Password Generator',
    year: 2023,
    month: 9,
    summary: 'Choose a length, get a new password, copy it.',
    demo: 'https://main--heartfelt-starlight-c26e07.netlify.app/',
    source: 'https://github.com/itsankittiwari/Password_generator',
  },
  {
    slug: 'tic-tac-toe',
    name: 'Tic-Tac-Toe',
    year: 2024,
    month: 3,
    summary: 'Two players take turns on a 3×3 grid. The game spots the winning line, or calls a draw.',
    demo: 'https://tic-tac-toe-pi-vert.vercel.app/',
    source: 'https://github.com/itsankittiwari/tic-tac-toe',
  },
]

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
export const made = (p) => `${MONTHS[p.month - 1]} ${p.year}`
export const YEARS = [...new Set(projects.map((p) => p.year))]
