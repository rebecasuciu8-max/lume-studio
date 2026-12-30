import { useState } from 'react'

const contact = {
  name: 'Szabo Rebeca',
  phone: '0773324312',
  email: 'rebecasuciu8@gmail.com',
  instagram: 'rebecaszabo.ph'
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', type: '', date: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  function update(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
    setErrors({ ...errors, [event.target.name]: '' })
  }

  function submit(event) {
    event.preventDefault()
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Please enter your name (at least 2 characters).'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid email address.'
    if (form.message.trim().length < 10) next.message = 'Please tell me a little more (at least 10 characters).'
    setErrors(next)
    if (!Object.keys(next).length) setSent(true)
  }

  return (
    <section className="page-section section-wrap contact-page" id="top">
      <div className="page-intro">
        <span className="eyebrow">LET'S CONNECT</span>
        <h1>Let's make it<br /><em>memorable.</em></h1>
        <p>Tell me what you are celebrating, planning or dreaming of photographing.</p>
      </div>

      <div className="contact-layout">
        <div className="contact-aside">
          <span className="eyebrow">YOUR PHOTOGRAPHER</span>
          <h2>{contact.name}</h2>
          <p>For bookings, collaborations and questions, reach out through any of the channels below.</p>
          <div className="contact-detail"><span>PHONE</span><a href={`tel:${contact.phone}`}>{contact.phone}</a></div>
          <div className="contact-detail"><span>EMAIL</span><a href={`mailto:${contact.email}`}>{contact.email}</a></div>
          <div className="contact-detail"><span>INSTAGRAM</span><a href={`https://www.instagram.com/${contact.instagram}/`} target="_blank" rel="noreferrer">@{contact.instagram} ↗</a></div>
          <div className="contact-detail"><span>LOCATION</span><p>Oradea, Romania</p></div>
        </div>

        <form className="contact-form" onSubmit={submit} noValidate>
          {sent ? (
            <div className="success-message"><span>✓</span><h2>Thank you, {form.name}.</h2><p>Your details passed the form checks. This website demo does not send the message to an inbox yet; please use the phone or email links to contact Rebeca directly.</p><button type="button" className="text-link" onClick={() => { setSent(false); setForm({ name: '', email: '', type: '', date: '', message: '' }) }}>Send another inquiry ↗</button></div>
          ) : (
            <>
              <div className="form-row">
                <label>YOUR NAME *<input name="name" value={form.name} onChange={update} placeholder="Name" />{errors.name && <small>{errors.name}</small>}</label>
                <label>EMAIL ADDRESS *<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" />{errors.email && <small>{errors.email}</small>}</label>
              </div>
              <div className="form-row">
                <label>PHOTOGRAPHY TYPE<select name="type" value={form.type} onChange={update}><option value="">Choose a category</option><option>Wedding</option><option>Baptism</option><option>Birthday / coming-of-age</option><option>Individual session</option><option>Event</option><option>Individual car shoot</option><option>Car meet coverage</option><option>Other</option></select></label>
                <label>YOUR DATE<input name="date" type="date" value={form.date} onChange={update} /></label>
              </div>
              <label>YOUR MESSAGE *<textarea name="message" rows="5" value={form.message} onChange={update} placeholder="Tell me a little about the occasion or session..." />{errors.message && <small>{errors.message}</small>}</label>
              <button className="button button-light submit-button" type="submit">Review your inquiry <span>↗</span></button>
              <p className="form-note">* Required fields. The form validates your details locally and does not send an email automatically.</p>
            </>
          )}
        </form>
      </div>
    </section>
  )
}
