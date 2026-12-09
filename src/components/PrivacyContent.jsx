import privacyBannerImage from '../assets/cars-hero.png'

function PrivacyContent() {
  return (
    <section className="privacy-content-section">

      {/* Our Commitment */}
      <div className="privacy-commitment">
        <div className="privacy-commitment-icon">🔒</div>
        <div className="privacy-commitment-divider"></div>

        <div className="privacy-commitment-text">
          <h2>Our Commitment</h2>
          <p>
            At Urban CarRental, we are committed to protecting your privacy.
            This Privacy Policy explains how we collect, use, and safeguard
            your personal information when you use our website and services.
          </p>
        </div>
      </div>

      {/* Privacy Information Grid */}
      <div className="privacy-information-grid">

        <div className="privacy-info-card">
          <div className="privacy-info-icon">👤</div>
          <div>
            <h3>Information We Collect</h3>
            <p>
              We may collect personal information such as your name, email,
              address, phone number, and rental preferences when you:
            </p>
            <ul>
              <li>Make a booking or reservation</li>
              <li>Create an account</li>
              <li>Contact us for support</li>
              <li>Subscribe to our newsletter</li>
            </ul>
          </div>
        </div>

        <div className="privacy-info-card">
          <div className="privacy-info-icon">⚙️</div>
          <div>
            <h3>How We Use Your Information</h3>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Process your bookings and payments</li>
              <li>Provide customer support</li>
              <li>Improve our services and website experience</li>
              <li>Send you promotional offers (with your consent)</li>
            </ul>
          </div>
        </div>

        <div className="privacy-info-card">
          <div className="privacy-info-icon">🤝</div>
          <div>
            <h3>Information Sharing</h3>
            <p>
              We do not sell, trade, or rent your personal information to
              third parties. We may share your information only with:
            </p>
            <ul>
              <li>Service providers who help us operate our business</li>
              <li>Legal authorities when required by law</li>
              <li>Business partners (with strict confidentiality)</li>
            </ul>
          </div>
        </div>

        <div className="privacy-info-card">
          <div className="privacy-info-icon">🔐</div>
          <div>
            <h3>Data Security</h3>
            <p>
              We implement industry-standard security measures to protect
              your personal information from unauthorized access,
              disclosure, alteration, or destruction.
            </p>
          </div>
        </div>

        <div className="privacy-info-card">
          <div className="privacy-info-icon">⚖️</div>
          <div>
            <h3>Your Rights</h3>
            <p>You have the right to:</p>
            <ul>
              <li>Access and update your personal information</li>
              <li>Request deletion of your data</li>
              <li>Opt out of marketing communications</li>
            </ul>
          </div>
        </div>

        <div className="privacy-info-card">
          <div className="privacy-info-icon">✉️</div>
          <div>
            <h3>Contact Us</h3>
            <p>
              If you have any questions about this Privacy Policy,
              please contact us at:
            </p>
            <div className="privacy-contact-details">
              <a href="tel:+15551234567">☎ +1 (555) 123-4567</a>
              <a href="mailto:privacy@urbancarrental.com">
                ✉ privacy@urbancarrental.com
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom CTA Banner */}
      <div
        className="privacy-bottom-banner"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(4, 28, 62, 0.96), rgba(4, 48, 100, 0.82)), url(${privacyBannerImage})`,
        }}
      >
        <div className="privacy-banner-car">🚘</div>

        <div className="privacy-banner-text">
          <h2>Drive with Confidence</h2>
          <p>Your privacy. Our priority.</p>
        </div>

        <a href="/cars" className="privacy-banner-button">
          Book a Car Now <span>→</span>
        </a>
      </div>

    </section>
  )
}

export default PrivacyContent