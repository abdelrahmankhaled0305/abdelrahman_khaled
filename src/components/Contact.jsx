import { useState } from 'react';

const EMAIL = 'abdelrahman.khaled0305@gmail.com';
const PHONE = '+201151715622';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const subject = encodeURIComponent(form.subject);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <section id="contact" className="contact-section">
        <div className="contact-container">
          <div className="contact-heading">
            <span className="section-label">LET'S WORK TOGETHER</span>
            <h2>Have a project in <span>mind?</span></h2>
            <p>I'm open to discussing front-end development projects, creative work, internship opportunities, and meaningful collaborations.</p>
          </div>

          <div className="contact-grid">
            <div className="contact-info">
              <h3>Get in touch</h3>
              <p className="contact-info-description">Feel free to reach out. I'd be happy to hear from you and discuss how we can work together.</p>

              <a href={`mailto:${EMAIL}`} className="contact-info-card">
                <span className="contact-icon">✉</span>
                <span><small>Email Me</small><strong>{EMAIL}</strong></span>
              </a>
              <a href={`tel:${PHONE}`} className="contact-info-card">
                <span className="contact-icon">☎</span>
                <span><small>Call Me</small><strong>+20 115 171 5622</strong></span>
              </a>
              <a href="https://wa.me/201151715622" target="_blank" rel="noreferrer" className="contact-info-card">
                <span className="contact-icon">◉</span>
                <span><small>WhatsApp</small><strong>Let's chat directly</strong></span>
              </a>

              <div className="contact-availability"><span className="availability-dot" />Open to Internship &amp; Freelance Opportunities</div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <h3>Send me a message</h3>
              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">Your Name</label>
                  <input id="contact-name" name="name" value={form.name} onChange={handleChange} placeholder="Enter your name" autoComplete="name" required />
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-email">Your Email</label>
                  <input id="contact-email" type="email" name="email" value={form.email} onChange={handleChange} placeholder="Enter your email" autoComplete="email" required />
                </div>
              </div>
              <div className="contact-field">
                <label htmlFor="contact-subject">Subject</label>
                <input id="contact-subject" name="subject" value={form.subject} onChange={handleChange} placeholder="What is this about?" required />
              </div>
              <div className="contact-field">
                <label htmlFor="contact-message">Message</label>
                <textarea id="contact-message" name="message" rows="5" value={form.message} onChange={handleChange} placeholder="Tell me about your project..." required />
              </div>
              <button type="submit" className="contact-submit">Send Message <span>↗</span></button>
              <p className="form-note">This form opens your email app with the message prepared.</p>
            </form>
          </div>
        </div>
      </section>

      <footer className="portfolio-footer">
        <a className="footer-brand" href="#home">ABDELRAHMAN<span>.</span></a>
        <p>© 2026 Abdelrahman Khaled. All Rights Reserved.</p>
        <span>Designed &amp; Developed with passion.</span>
      </footer>
    </>
  );
}
