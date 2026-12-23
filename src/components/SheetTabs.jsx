import { Link, useLocation } from 'react-router-dom'

const TABS = [
  { to: '/', label: 'Home' },
  { to: '/#skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '#contact', label: 'Contact' },
]

export default function SheetTabs() {
  const { pathname, hash } = useLocation()
  const here = hash === '#contact' ? '#contact' : pathname + (hash === '#skills' ? hash : '')
  return (
    <nav className="tabs" aria-label="Main">
      {TABS.map(({ to, label }) => (
        <Link key={to} to={to} aria-current={to === here ? 'page' : undefined}>
          {label}
        </Link>
      ))}
    </nav>
  )
}
