import { useState } from 'react'
import emailjs from 'emailjs-com'
import ImageBand from '../components/ui/ImageBand'
import { inquiryOptions } from '../content/siteContent'

const initialFormState = {
  fullName: '',
  email: '',
  phone: '',
  businessName: '',
  serviceNeeded: inquiryOptions[0],
  message: '',
}

const emailJsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
}

export default function ContactPage() {
  const [formState, setFormState] = useState(initialFormState)
  const [submitState, setSubmitState] = useState({ status: 'idle', message: '' })
  const locations = [
    {
      name: 'Leopards Hill Mall',
      address: 'Leopards Hill Mall, Lusaka, Zambia',
      embedSrc: 'https://maps.google.com/maps?q=Leopards%20Hill%20Mall%20Lusaka&t=&z=14&ie=UTF8&iwloc=&output=embed',
      mapLink: 'https://www.google.com/maps/search/?api=1&query=Leopards+Hill+Mall+Lusaka',
    },
    {
      name: 'Bauleni Mall',
      address: 'Bauleni Mall, Lusaka, Zambia',
      embedSrc: 'https://maps.google.com/maps?q=Bauleni%20Mall%20Lusaka&t=&z=14&ie=UTF8&iwloc=&output=embed',
      mapLink: 'https://www.google.com/maps/search/?api=1&query=Bauleni+Mall+Lusaka',
    },
  ]

  function handleChange(event) {
    const { name, value } = event.target
    setFormState((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (!emailJsConfig.serviceId || !emailJsConfig.templateId || !emailJsConfig.publicKey) {
      setSubmitState({
        status: 'error',
        message: 'Email setup is not complete yet. Please add the EmailJS keys or use WhatsApp/email below.',
      })
      return
    }

    setSubmitState({ status: 'submitting', message: 'Sending your message...' })

    try {
      await emailjs.send(
        emailJsConfig.serviceId,
        emailJsConfig.templateId,
        formState,
        emailJsConfig.publicKey,
      )

      setFormState(initialFormState)
      setSubmitState({
        status: 'success',
        message: "Message sent successfully. We'll get back to you shortly.",
      })
    } catch {
      setSubmitState({
        status: 'error',
        message: 'We could not send the form just now. Please try again or use WhatsApp/email below.',
      })
    }
  }

  return (
    <main className="page">
      <section className="contact-hero">
        <div className="container contact-hero-shell">
          <ImageBand
            className="contact-hero-content contact-hero-band hero-full-bleed"
            contentClassName="contact-hero-band-content"
            eyebrow="Get In Touch"
            title="Get In Touch"
            titleTag="h1"
            text="Let&apos;s talk about the right solution for your business, whether that&apos;s BizOps, a custom system, a website, AI tools, automation, or consulting."
            image="/NETWORK ROOM.jpg"
            imageAlt="Communication setup representing direct contact with Digital Fingers"
          />
        </div>
      </section>

      <section className="section">
        <div className="container split-panel">
          <div className="contact-card contact-conversion-card contact-info-panel">
            <p className="eyebrow">Let&apos;s Talk</p>
            <h2>Let&apos;s Talk</h2>
            <p className="section-text">
              Whether you want a BizOps demo or need help with one of our services, we&apos;re ready to help.
            </p>

            <div className="contact-links contact-detail-list">
              <div className="form-field">
                <span className="contact-label">Email</span>
                <a href="mailto:digitalfingerszm@gmail.com">digitalfingerszm@gmail.com</a>
              </div>
              <div className="form-field">
                <span className="contact-label">Phone</span>
                <a href="tel:+260765851974">+260 765 851 974</a>
              </div>
              <div className="form-field">
                <span className="contact-label">Location</span>
                <span className="contact-value">Lusaka, Leopards Hill Mall / Bauleni Mall</span>
              </div>
            </div>

            <div className="contact-benefits">
              <div className="glass-card">
                <strong>Fast response promise</strong>
                <p>We typically respond within 24 hours.</p>
              </div>
              <div className="glass-card">
                <strong>Quick Contact</strong>
                <p>Prefer a faster conversation? Start with WhatsApp and we can guide the next step from there.</p>
              </div>
            </div>

            <div className="contact-actions">
              <a href="https://wa.me/260765851974" target="_blank" rel="noreferrer" className="btn btn-primary">
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="glass-panel contact-form-panel contact-form-shell">
            <p className="eyebrow">Send Message</p>
            <h2>Tell us what you need</h2>
            <p className="section-text">
              Use the form below to send your inquiry directly to our inbox through EmailJS.
            </p>

            <form className="demo-form contact-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="fullName">Full Name *</label>
                <input id="fullName" name="fullName" type="text" value={formState.fullName} onChange={handleChange} required />
              </div>

              <div className="form-field">
                <label htmlFor="email">Email Address *</label>
                <input id="email" name="email" type="email" value={formState.email} onChange={handleChange} required />
              </div>

              <div className="form-field">
                <label htmlFor="phone">Phone Number</label>
                <input id="phone" name="phone" type="tel" value={formState.phone} onChange={handleChange} />
              </div>

              <div className="form-field">
                <label htmlFor="businessName">Business Name</label>
                <input id="businessName" name="businessName" type="text" value={formState.businessName} onChange={handleChange} />
              </div>

              <div className="form-field form-field-full">
                <label htmlFor="serviceNeeded">Service Needed</label>
                <select id="serviceNeeded" name="serviceNeeded" value={formState.serviceNeeded} onChange={handleChange}>
                  {inquiryOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field form-field-full">
                <label htmlFor="message">Message *</label>
                <textarea id="message" name="message" rows="5" value={formState.message} onChange={handleChange} required />
              </div>

              <button type="submit" className="btn btn-primary form-submit" disabled={submitState.status === 'submitting'}>
                {submitState.status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>

              {submitState.message ? (
                <p
                  className={`form-status ${submitState.status === 'success' ? 'is-success' : submitState.status === 'error' ? 'is-error' : ''}`}
                  role="status"
                >
                  {submitState.message}
                </p>
              ) : null}
            </form>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <p className="eyebrow">Find Us</p>
          <h2>Visit us in Lusaka</h2>
          <p className="section-text">
            You can find Digital Fingers around Leopards Hill Mall and Bauleni Mall.
          </p>

          <div className="card-grid card-grid-2 contact-map-grid">
            {locations.map((location) => (
              <article key={location.name} className="glass-card contact-map-card">
                <div className="contact-map-frame">
                  <iframe
                    src={location.embedSrc}
                    title={`${location.name} map`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="contact-map-copy">
                  <h3>{location.name}</h3>
                  <p>{location.address}</p>
                  <a href={location.mapLink} target="_blank" rel="noreferrer" className="btn btn-secondary">
                    Open in Maps
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

    </main>
  )
}
