
import contactBg from '../assets/contact-cta-bg.png'

function ContactCTA() {
  return (
    <section className="contact-cta-section" id="contact-cta">

      <div
        className="contact-cta-banner"
        style={{
          backgroundImage: `url(${contactBg})`
        }}
      >

        <div className="contact-cta-overlay"></div>

        <div className="contact-cta-content">

          <span className="contact-cta-label">
            READY FOR YOUR NEXT JOURNEY?
          </span>

          <h2>
            Contact Urban Car Rental Today!
          </h2>

          <p>
            Let's make your journey extraordinary.
          </p>

        </div>

        <a
          href="tel:+18668823446"
          className="contact-cta-btn"
        >
          <span className="contact-cta-phone">☎</span>

          <span className="contact-cta-btn-text">
            <strong>BOOK YOUR CAR</strong>
            <small>Call Now: +1 (866) 882-3446</small>
          </span>

          <span className="contact-cta-arrow">➜</span>
        </a>

      </div>

    </section>
  )
}

export default ContactCTA
