
import refundBg from '../assets/refund-hero-bg.png'

function RefundHero() {
  return (
    <section
      className="refund-hero-section"
      style={{
        backgroundImage: `url(${refundBg})`
      }}
    >
      <div className="refund-hero-overlay"></div>

      <div className="refund-hero-container">

        <div className="refund-hero-content">

          <div className="refund-hero-label">
            REFUND POLICY
            <span></span>
          </div>

          <h1>
            Fair & Transparent
            <span>Refund Policy</span>
          </h1>

          <p>
            Your peace of mind matters to us. Explore our
            refund and cancellation guidelines for a smooth
            and hassle-free rental experience.
          </p>

          <a
            href="tel:+18668823446"
            className="refund-hero-btn"
          >
            <span className="refund-hero-phone">☎</span>

            <span className="refund-hero-btn-text">
              <strong>BOOK YOUR CAR</strong>
              <small>Call Now: +1 (866) 882-3446</small>
            </span>

            <span className="refund-hero-arrow">➜</span>
          </a>

        </div>

      </div>
    </section>
  )
}

export default RefundHero
