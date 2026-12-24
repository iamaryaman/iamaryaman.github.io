import { useState } from 'react'
import { SOCIAL_LINKS } from '../content/site'
import Glass from './Glass'
import './contact.css'

// Web3Forms access keys are meant to be public; they only identify the inbox.
const ACCESS_KEY = '7ee3b780-3a68-4036-b087-56781f0de587'

const FIELDS = [
  { name: 'name', label: "What's your name?", type: 'text', autoComplete: 'name', required: true },
  { name: 'email', label: "What's your email?", type: 'email', autoComplete: 'email', required: true },
  { name: 'phone', label: "What's your phone number? (optional)", type: 'tel', autoComplete: 'tel' },
]

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle, sending, sent, failed

  const submit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    data.append('access_key', ACCESS_KEY)
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data })
      const body = await res.json()
      if (!body.success) throw new Error(body.message)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <Glass className="contact">
      <div className="contact-form">
        <h3>Hello, nice to meet you!</h3>
        {status === 'sent' ? (
          <p className="contact-sent" role="status">Message sent! I'll be in touch soon.</p>
        ) : (
          <form onSubmit={submit}>
            {FIELDS.map(({ label, ...f }) => (
              <label key={f.name}>{label}<input {...f} /></label>
            ))}
            <label>Talk to me<textarea name="message" rows={4} required /></label>
            <button className="button" disabled={status === 'sending'}>{status === 'sending' ? 'Sending' : 'Send'}</button>
            {status === 'failed' && (
              <p className="contact-failed" role="alert">
                Your message didn't go through. Try again, or email <a href={SOCIAL_LINKS[0].href}>aryamansharma2511@gmail.com</a>.
              </p>
            )}
          </form>
        )}
      </div>
      <dl className="contact-info">
        <div><dt>Based in</dt><dd>New Delhi, India</dd></div>
        <div><dt>Phone</dt><dd><a href="tel:+919667669912">+91 96676 69912</a></dd></div>
        <div><dt>Email</dt><dd><a href={SOCIAL_LINKS[0].href}>aryamansharma2511@gmail.com</a></dd></div>
        <div>
          <dt>Find me on</dt>
          <dd className="contact-social">
            {SOCIAL_LINKS.filter((l) => l.external).map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
            ))}
          </dd>
        </div>
      </dl>
    </Glass>
  )
}
