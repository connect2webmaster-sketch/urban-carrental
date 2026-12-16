
import heroBanner from '../assets/why-choose-bg.png'

function WhyChooseBanner() {
  return (
    <section
      className="why-banner"
      id="why-choose-us"
      style={{ backgroundImage: `url(${heroBanner})` }}
    >
      {/* Background Overlay */}
      <div className="why-banner-overlay"></div>

      {/* Main Container */}
      <div className="why-banner-container">

        {/* Left Content */}
        <div className="why-banner-content">

          <div className="why-banner-label">
            <span>WHY CHOOSE US</span>
            <span className="why-label-line"></span>
          </div>

          <h2>
            Your Trusted
            <br />
            Car Rental Partner
          </h2>

          <p>
            Experience the perfect blend of luxury,
            convenience and reliability with Urban Car Rental.
          </p>

          {/* Booking Button */}
          <a
            href="tel:+18668823446"
            className="why-banner-btn"
          >
            <span className="why-btn-icon">☎</span>

            <span className="why-btn-text">
              <strong>BOOK YOUR CAR</strong>
              <small>Call Now: +1 (866) 882-3446</small>
            </span>

            <span className="why-btn-arrow">➜</span>
          </a>

        </div>

        {/* Features */}
        <div className="why-banner-features">

          <div className="why-feature">
            <span className="why-feature-icon">♢</span>
            <strong>
              Premium
              <br />
              Fleet
            </strong>
          </div>

          <div className="why-feature">
            <span className="why-feature-icon">♧</span>
            <strong>
              24/7
              <br />
              Support
            </strong>
          </div>

          <div className="why-feature">
            <span className="why-feature-icon">♜</span>
            <strong>
              Safe &
              <br />
              Reliable
            </strong>
          </div>

          <div className="why-feature">
            <span className="why-feature-icon">⚭</span>
            <strong>
              Transparent
              <br />
              Pricing
            </strong>
          </div>

        </div>

      </div>
    </section>
  )
}

export default WhyChooseBanner
