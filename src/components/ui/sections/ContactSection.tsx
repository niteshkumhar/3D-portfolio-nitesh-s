import { useState } from 'react'
import type { FormEvent } from 'react'

const email = 'niteshkumhar898@gmail.com'
const github = 'https://github.com/niteshkumhar'
const linkedin = 'https://www.linkedin.com/in/niteshkumhar14/'

type FormStatus = 'idle' | 'sending' | 'sent' | 'local' | 'error'

export default function ContactSection() {
  const [formStatus, setFormStatus] = useState<FormStatus>('idle')

  const submitContactForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget

    if (import.meta.env.DEV) {
      setFormStatus('local')
      return
    }

    setFormStatus('sending')
    const formData = new FormData(form)
    const encodedFields = Array.from(formData.entries()).map(([key, value]) => [key, String(value)] as [string, string])

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(encodedFields).toString(),
      })
      if (!response.ok) throw new Error(`Contact form request failed with status ${response.status}.`)
      form.reset()
      setFormStatus('sent')
    } catch (error) {
      console.error('Unable to submit the contact form.', error)
      setFormStatus('error')
    }
  }

  return (
    <section className="contact-section page-section content-section" id="contact">
      <div className="contact-shell reveal-item">
        <div className="contact-overline"><span className="terminal-dot" /> OPEN TO THE NEXT GOOD IDEA</div>
        <div className="contact-main">
          <div className="contact-intro">
            <span className="section-kicker">06 / CONTACT</span>
            <h2>Have a project<br />in <span>mind?</span></h2>
            <p>Tell me a little about it. I’m open to internships, collaborations, and conversations around data science and applied AI.</p>
            <a className="contact-phone" href="tel:+919909729725">+91 99097 29725 <span>↗</span></a>
          </div>
          <form
            className="contact-form"
            name="collaboration"
            method="POST"
            data-netlify="true"
            data-netlify-honeypot="bot-field"
            onSubmit={submitContactForm}
          >
            <input type="hidden" name="form-name" value="collaboration" />
            <div className="honeypot-field" aria-hidden="true">
              <label>
                Leave this field empty
                <input name="bot-field" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <div className="form-row">
              <label className="form-field">
                <span>Your name</span>
                <input name="name" type="text" autoComplete="name" placeholder="How should I address you?" required />
              </label>
              <label className="form-field">
                <span>Email address</span>
                <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
              </label>
            </div>
            <label className="form-field">
              <span>What would you like to discuss?</span>
              <select name="topic" defaultValue="" required>
                <option value="" disabled>Select a topic</option>
                <option>Internship</option>
                <option>Project collaboration</option>
                <option>AI / ML opportunity</option>
                <option>Something else</option>
              </select>
            </label>
            <label className="form-field">
              <span>Your message</span>
              <textarea name="message" rows={4} minLength={10} placeholder="Share a few details..." required />
            </label>
            <div className="form-submit-row">
              <button className="button button-primary form-submit" type="submit" disabled={formStatus === 'sending'}>
                {formStatus === 'sending' ? 'Sending…' : 'Send message'} <span aria-hidden="true">↗</span>
              </button>
              <span className="form-privacy">Delivered through Netlify Forms.</span>
            </div>
            <p className={`form-status ${formStatus}`} role="status" aria-live="polite">
              {formStatus === 'sent' && 'Thanks — your message has been sent.'}
              {formStatus === 'local' && <>Form delivery is enabled on the Netlify deployment. While developing locally, email <a href={`mailto:${email}`}>{email}</a>.</>}
              {formStatus === 'error' && <>Could not send your message. Please email <a href={`mailto:${email}`}>{email}</a>.</>}
            </p>
          </form>
        </div>
        <div className="contact-bottom">
          <span>© {new Date().getFullYear()} NITESH KUMHAR</span>
          <div className="social-links">
            <a href={github} target="_blank" rel="noreferrer">GITHUB ↗</a>
            <a href={linkedin} target="_blank" rel="noreferrer">LINKEDIN ↗</a>
          </div>
          <a className="resume-download" href="/Nitesh-Kumhar-Resume.pdf" download>DOWNLOAD MY RESUME ↓</a>
        </div>
      </div>
      <div className="contact-footer-note">BUILT WITH CURIOSITY <span>·</span> BENGALURU, INDIA</div>
    </section>
  )
}
