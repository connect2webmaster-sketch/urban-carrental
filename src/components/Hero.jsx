
import heroBanner from '../assets/hero-bg.png'

function Hero() {
  return (
    <section
      className="hero-section"
      style={{ backgroundImage: `url(${heroBanner})` }}
    >
      <div className="hero-container">

        <div className="hero-content">

          <div className="hero-label">
            <span>PREMIUM CAR RENTAL SERVICES</span>
            <span className="hero-label-line"></span>
          </div>

          <h1>
            DRIVE BEYOND
            <span>ORDINARY.</span>
          </h1>

          <p className="hero-description">
            Premium mobility. Unmatched comfort.
            <br />
            Exceptional journeys.
          </p>

          <a href="tel:+18668823446" className="hero-book-btn">
            <span className="hero-phone-icon">☎</span>

            <span className="hero-book-text">
              <strong>BOOK YOUR CAR</strong>
              <small>Call Now: +1 (866) 882-3446</small>
            </span>

            <span className="hero-arrow">→</span>
          </a>

          

        </div>

        <a href="#booking" className="hero-scroll-btn" aria-label="Scroll down">
          ↓
        </a>

      </div>
    </section>
  )
}

export default Hero
