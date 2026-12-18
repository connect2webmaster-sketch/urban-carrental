
import termsBg from '../assets/terms-hero-bg.png'

function TermsHero() {
  return (
    <section
      className="terms-hero-section"
      style={{ backgroundImage: `url(${termsBg})` }}
    >
      <div className="terms-hero-overlay"></div>

      <div className="terms-hero-content">

        <div className="terms-hero-label">
          <span>TERMS & CONDITIONS</span>
          <i></i>
        </div>

        <h1>
          Terms &
          <br />
          <span>Conditions</span>
        </h1>

        <p>
          Please read these terms and conditions carefully
          <br className="terms-desktop-break" />
          before using our car rental services.
        </p>

        <a
          href="tel:+18668823446"
          className="terms-hero-btn"
        >
          <span className="terms-hero-phone">☎</span>

          <span className="terms-hero-btn-text">
            <strong>BOOK YOUR CAR</strong>
            <small>Call Now: +1 (866) 882-3446</small>
          </span>

          <span className="terms-hero-arrow">➜</span>
        </a>

      </div>
    </section>
  )
}

export default TermsHero
