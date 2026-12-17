
import whyChooseBg from '../assets/why-choose-hero-bg.png'

function WhyChooseHero() {
  return (
    <section
      className="why-choose-hero"
      style={{ backgroundImage: `url(${whyChooseBg})` }}
    >
      <div className="why-choose-hero-overlay">
        <div className="why-choose-hero-content">

          <span className="why-choose-hero-subtitle">
            WHY CHOOSE US
          </span>

          <h1>
            Drive with <span>Confidence</span>
          </h1>

          <p>
            Experience the freedom of the road with reliable cars,
            affordable prices, and exceptional customer service.
            Your journey starts with us.
          </p>

          <a href="/our-fleet" className="why-choose-hero-btn">
            Explore Our Fleet
          </a>

        </div>
      </div>
    </section>
  )
}

export default WhyChooseHero
