import { motion } from 'motion/react'
import Consent from '../demos/Consent'
import RiskMatrix from '../demos/RiskMatrix'
import CookieScan from '../demos/CookieScan'
import Approval from '../demos/Approval'

const BUILT = [
  {
    id: 'consent',
    title: 'Consent widget, live on 12 client websites',
    text: 'An embeddable React widget that a client adds with a single script tag, with no API work on their side. My REST APIs capture, fetch and update each choice, and PostgreSQL keeps every decision with a timestamp for audit.',
    stack: ['React', 'Python', 'REST APIs', 'PostgreSQL'],
    Demo: Consent,
  },
  {
    id: 'dpia',
    title: 'Risk scoring for privacy assessments',
    text: 'A DPIA module with a configurable risk matrix. It scores probability against impact and rates each assessment from Low to Very High. The questionnaire runs on Odoo Survey, with nested sub-questions.',
    stack: ['Odoo ERP', 'Python', 'JavaScript'],
    Demo: RiskMatrix,
  },
  {
    id: 'cookies',
    title: 'Cookie banner that knows the site',
    text: 'A plug-and-play React consent banner, backed by a Python and Selenium crawler that detects which cookies each website uses.',
    stack: ['React', 'Python', 'Selenium'],
    Demo: CookieScan,
  },
  {
    id: 'approvals',
    title: 'Approvals that move themselves along',
    text: 'Multi-stage approval workflows built as state machines, with an automatic email at every step.',
    stack: ['Odoo ERP', 'Python'],
    Demo: Approval,
  },
]

const ALSO = [
  { title: 'Vendor-risk integrations', text: 'Third-party APIs connected in Python, with authentication, retries and structured logging.' },
  { title: 'Database design', text: 'PostgreSQL schemas with constraints and indexes.' },
  { title: 'Odoo and client websites', text: 'Custom JavaScript components for the Odoo web interface, and websites built for clients.' },
]

export default function Built() {
  return (
    <section id="built" className="built">
      <div className="built-head">
        <h2>What I’ve built at DPDP Consultants</h2>
        <p>Try each one. These are small demos made for this page, with made-up data.</p>
      </div>
      {BUILT.map(({ id, title, text, stack, Demo }) => (
        <article key={id} className={id}>
          <div className="built-text">
            <h3>{title}</h3>
            <p>{text}</p>
            <ul className="stack-list" aria-label="Made with">{stack.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <motion.div className="demo" initial={{ y: 70 }} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ type: 'spring', stiffness: 120, damping: 20 }}>
            <Demo />
          </motion.div>
        </article>
      ))}
      <ul className="also">
        {ALSO.map((a) => <li key={a.title}><h3>{a.title}</h3><p>{a.text}</p></li>)}
      </ul>
    </section>
  )
}
