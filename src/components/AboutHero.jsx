
import '../App.css'

function AboutHero() {
  return (
    <section className="about-hero-section">

      <div className="about-hero-overlay"></div>

      <div className="about-hero-content">

        <span className="about-hero-label">
          ABOUT URBAN CAR RENTAL
        </span>

        <h1>
          Your Trusted
          <br />
          <span>Car Rental</span> Partner
        </h1>

        <h3>
          Reliable. Comfortable. Always On Time.
        </h3>

        <a
          href="tel:+18668823446"
          className="about-hero-btn"
        >
          <span className="about-hero-phone">☎</span>

          <span className="about-hero-btn-text">
            <strong>BOOK YOUR CAR</strong>
            <small>Call Now: +1 (866) 882-3446</small>
          </span>

          <span className="about-hero-arrow">➜</span>
        </a>

      </div>

    </section>
  )
}

export default AboutHero
