function ReviewsTrustCta() {
  return (
    <section className="reviews-trust-cta-section">

      {/* Trust Section */}
      <div className="reviews-trust-box">

        <div className="reviews-trust-heading">
          <span></span>
          <h2>Trusted by Travelers Worldwide</h2>
          <span></span>
        </div>

        <div className="reviews-trust-grid">

          <div className="reviews-trust-item">
            <div className="trust-icon">🛡️</div>
            <h3>100% Secure<br />Bookings</h3>
          </div>

          <div className="reviews-trust-item">
            <div className="trust-icon">🎧</div>
            <h3>24/7 Customer<br />Support</h3>
          </div>

          <div className="reviews-trust-item">
            <div className="trust-icon">🚘</div>
            <h3>Well-Maintained<br />Vehicles</h3>
          </div>

          <div className="reviews-trust-item">
            <div className="trust-icon">🤝</div>
            <h3>Flexible Rental<br />Plans</h3>
          </div>

        </div>
      </div>

      {/* Experience CTA Banner */}
      <div className="reviews-experience-banner">

        <div className="experience-content">
          <h2>Ready to Share Your Own Experience?</h2>

          <p>
            Rent with confidence and join thousands of happy customers.
          </p>
        </div>

        <a href="/cars" className="experience-book-button">
          Book a Car Now <span>→</span>
        </a>

      </div>

    </section>
  )
}

export default ReviewsTrustCta