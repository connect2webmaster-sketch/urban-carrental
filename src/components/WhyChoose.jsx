
import whyChooseImage from '../assets/why-choose.png'

function WhyChoose() {
  return (
    <section
      className="why-choose-section"
      style={{
        backgroundImage: `url(${whyChooseImage})`,
      }}
    >
      <div className="why-choose-content">

        <h2>Why Choose Urban CarRental?</h2>

        <p className="why-choose-subtitle">
          Your trusted car rental partner across the USA
        </p>

        <div className="why-choose-benefits">

          <div className="benefit-item">
            <div className="benefit-icon">◇</div>
            <p>Affordable<br />Pricing</p>
          </div>

          <div className="benefit-item">
            <div className="benefit-icon">✓</div>
            <p>No Hidden<br />Fees</p>
          </div>

          <div className="benefit-item">
            <div className="benefit-icon">♬</div>
            <p>24/7<br />Customer Support</p>
          </div>

        </div>

        <a href="#about" className="learn-more-btn">
          Learn More <span>→</span>
        </a>

      </div>
    </section>
  )
}

export default WhyChoose
