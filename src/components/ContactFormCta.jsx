function ContactFormCta() {
  return (
    <section className="contact-form-cta-section">

      <div className="contact-form-layout">

        {/* Contact Form */}
        <div className="contact-form-card">
          <h2>Send Us a <span>Message</span></h2>

          <p className="contact-form-intro">
            Fill out the form below and we'll get back to you shortly.
          </p>

          <form className="contact-message-form">
            <div className="contact-form-fields">

              <input
                type="text"
                placeholder="👤  Your Name *"
                required
              />

              <input
                type="email"
                placeholder="✉  Your Email *"
                required
              />

              <input
                type="text"
                placeholder="◆  Subject *"
                required
                className="contact-subject-field"
              />

              <textarea
                placeholder="💬  Your Message *"
                rows="5"
                required
                className="contact-message-field"
              ></textarea>

            </div>

            <button type="button" className="contact-submit-button">
              <span>➤</span> Send Message
            </button>
          </form>
        </div>

      </div>

      {/* Support CTA */}
      <div className="contact-support-banner">

        <div className="contact-support-car">🚘</div>

        <div className="contact-support-content">
          <h2>Need Immediate Assistance?</h2>
          <p>Our support team is available 24/7 to help you.</p>
        </div>

        <a
          href="tel:+15551234567"
          className="contact-support-button"
        >
          <span>🎧</span> Call Now: +1 (555) 123-4567
        </a>

      </div>

    </section>
  )
}

export default ContactFormCta