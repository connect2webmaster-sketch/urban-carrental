import privacyHeroImage from '../assets/cars-hero.png'

function PrivacyHero() {
  return (
    <section
      className="privacy-hero"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(4, 25, 55, 0.88), rgba(4, 25, 55, 0.25)), url(${privacyHeroImage})`,
      }}
    >
      <div className="privacy-hero-content">

        <h1>
          Privacy <span>Policy</span>
        </h1>

        <p>
          Your privacy is important to us. Learn how we
          collect, use, and protect your personal information.
        </p>

        <div className="privacy-hero-line"></div>

      </div>
    </section>
  )
}

export default PrivacyHero