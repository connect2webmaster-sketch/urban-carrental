
import '../App.css'

function PrivacyHero() {
  return (
    <section className="privacy-hero-section">

      <div className="privacy-hero-overlay"></div>

      <div className="privacy-hero-content">

        {/* LABEL */}

        <div className="privacy-hero-label">
          <span>PRIVACY POLICY</span>
          <i></i>
        </div>

        {/* HEADING */}

        <h1>
          Your Privacy
          <br />
          <span>Our Priority</span>
        </h1>

        {/* DESCRIPTION */}

        <p>
          We value your trust. This Privacy Policy
          <br className="privacy-desktop-break" />
          explains how we collect, use and protect your information.
        </p>

        {/* BOOKING BUTTON */}

        <a
          href="tel:+18668823446"
          className="privacy-hero-btn"
        >
          <span className="privacy-hero-phone">☎</span>

          <span className="privacy-hero-btn-text">
            <strong>BOOK YOUR CAR</strong>
            <small>Call Now: +1 (866) 882-3446</small>
          </span>

          <span className="privacy-hero-arrow">➜</span>
        </a>

      </div>

    </section>
  )
}

export default PrivacyHero
