import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { IoMail, IoDownload } from 'react-icons/io5'
import { SiLeetcode } from 'react-icons/si'
import { profile } from '../data/profile'

const LINKS = [
  { href: `mailto:${profile.email}`, label: profile.email, Icon: IoMail },
  { href: profile.resume, label: 'Download resume', Icon: IoDownload, download: true },
  { href: profile.linkedin, label: 'LinkedIn', Icon: FaLinkedin },
  { href: profile.github, label: 'GitHub', Icon: FaGithub },
  { href: profile.leetcode, label: 'LeetCode', Icon: SiLeetcode },
]

// The fill slides in from whichever edge the pointer crossed.
const edge = (e) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--from', e.clientY < r.top + r.height / 2 ? 'top' : 'bottom')
}

export default function Contact() {
  return (
    <footer id="contact" className="contact">
      <div>
        <h2>Get in touch</h2>
        <p>I’m based in Noida, Uttar Pradesh.</p>
      </div>
      <ul>
        {LINKS.map(({ href, label, Icon, download }) => (
          <li key={label}>
            <a href={href} {...(download ? { download: true } : { target: '_blank', rel: 'noreferrer' })} onPointerEnter={edge} onPointerLeave={edge}>
              <span>{label}</span>
              <Icon aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </footer>
  )
}
