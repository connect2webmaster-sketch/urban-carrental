import termsHeroImage from '../assets/cars-hero.png'

function TermsHero() {
  return (
    <section
      className="terms-hero"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(4, 25, 55, 0.90), rgba(4, 25, 55, 0.20)), url(${termsHeroImage})`,
      }}
    >
      <div className="terms-hero-content">

        <h1>
          Terms & <span>Conditions</span>
        </h1>

        <p>
          Please read these terms and conditions carefully
          before using our services.
        </p>

        <div className="terms-hero-line"></div>

      </div>
    </section>
  )
}

export default TermsHero