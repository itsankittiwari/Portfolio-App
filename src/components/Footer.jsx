import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa'
import { profile } from '../data/profile'

const LINKS = [
  { href: profile.linkedin, label: 'LinkedIn', Icon: FaLinkedin },
  { href: profile.github, label: 'GitHub', Icon: FaGithub },
  { href: profile.instagram, label: 'Instagram', Icon: FaInstagram },
]

export default function Footer() {
  return (
    <footer id="contact" className="contact">
      <h2>Have web work for me? Send a message.</h2>
      <ul>
        {LINKS.map(({ href, label, Icon }) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noreferrer">
              <Icon aria-hidden="true" />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  )
}
