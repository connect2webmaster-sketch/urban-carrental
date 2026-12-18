
import disclaimerBg from '../assets/disclaimer-hero-bg.jpg'

function DisclaimerHero() {
  return (
    <section
      className="disclaimer-hero-section"
      style={{
        backgroundImage: `url(${disclaimerBg})`
      }}
    >
      <div className="disclaimer-hero-overlay"></div>

      <div className="disclaimer-hero-container">
        <div className="disclaimer-hero-content">

          <div className="disclaimer-hero-label">
            DISCLAIMER
            <span></span>
          </div>

          <h1>
            Important Information
            <span>& Legal Disclaimer</span>
          </h1>

          <p>
            Please review the information on this page to
            understand the terms, limitations, and important
            details associated with using Urban Car Rental's
            website and services.
          </p>

          <a
            href="tel:+18668823446"
            className="disclaimer-hero-btn"
          >
            <span className="disclaimer-hero-phone">☎</span>

            <span className="disclaimer-hero-btn-text">
              <strong>BOOK YOUR CAR</strong>
              <small>Call Now: +1 (866) 882-3446</small>
            </span>

            <span className="disclaimer-hero-arrow">➜</span>
          </a>

        </div>
      </div>
    </section>
  )
}

export default DisclaimerHero
