
function AboutWhyChooseUs() {
  const features = [
    {
      title: <>Safe &<br /> Well-Maintained<br /> Fleet</>,
      icon: (
        <svg viewBox="0 0 64 64" fill="none">
          <path
            d="M32 5L52 13V28C52 42 43 53 32 59C21 53 12 42 12 28V13L32 5Z"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M21 31L28 38L43 22"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    },
    {
      title: <>24/7<br /> Customer<br /> Support</>,
      icon: (
        <svg viewBox="0 0 64 64" fill="none">
          <path
            d="M10 34V29C10 16.8 19.8 7 32 7C44.2 7 54 16.8 54 29V34"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <rect x="7" y="28" width="12" height="19" rx="5" stroke="currentColor" strokeWidth="4"/>
          <rect x="45" y="28" width="12" height="19" rx="5" stroke="currentColor" strokeWidth="4"/>
          <path d="M51 47C51 53 45 56 37 56H32" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
          <path d="M28 52H37" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
          <text x="32" y="39" textAnchor="middle" fontSize="11" fontWeight="bold" fill="currentColor">24/7</text>
        </svg>
      )
    },
    {
      title: <>Transparent<br /> Pricing</>,
      icon: (
        <svg viewBox="0 0 64 64" fill="none">
          <path
            d="M9 27L34 5H56V27L31 52L9 30V27Z"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <circle cx="44" cy="17" r="4" fill="currentColor"/>
          <path d="M19 34L29 24" stroke="#E8B52F" strokeWidth="4" strokeLinecap="round"/>
          <path d="M23 23L34 34" stroke="#E8B52F" strokeWidth="4" strokeLinecap="round"/>
        </svg>
      )
    },
    {
      title: <>Easy Booking<br /> Process</>,
      icon: (
        <svg viewBox="0 0 64 64" fill="none">
          <path
            d="M5 20L17 8L29 17L23 27L17 32L5 20Z"
            fill="currentColor"
          />
          <path
            d="M59 20L47 8L35 17L41 27L47 32L59 20Z"
            fill="currentColor"
          />
          <path
            d="M19 31L27 39C30 42 34 42 37 39L48 28"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M15 27L28 17L37 23L46 17L54 27L37 44C34 47 30 47 27 44L15 32"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M24 37L31 44M32 32L39 39" stroke="#E8B52F" strokeWidth="4" strokeLinecap="round"/>
        </svg>
      )
    },
    {
      title: <>Exceptional<br /> Customer<br /> Satisfaction</>,
      icon: (
        <svg viewBox="0 0 64 64" fill="currentColor">
          <path d="M32 4L40 23L60 24L44 38L49 59L32 47L15 59L20 38L4 24L24 23L32 4Z"/>
        </svg>
      )
    }
  ]

  return (
    <section className="why-choose-section">
      <div className="why-choose-container">

        {/* LEFT CONTENT */}

        <div className="why-choose-content">

          <div className="why-choose-label">
            <span>WHY CHOOSE US</span>
            <div></div>
          </div>

          <h2>Drive with Confidence</h2>

          <p>
            We go beyond just renting cars — we deliver a
            premium experience with unmatched service
            and value.
          </p>

          <a href="tel:+10000000000" className="why-choose-btn">
            <span className="why-phone-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.56 3.58.56.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.19 2.46.56 3.58.11.35.03.75-.24 1.01l-2.2 2.2z"/>
              </svg>
            </span>

            <span className="why-btn-text">
              <strong>BOOK YOUR CAR</strong>
              <small>Call Now: +1 (000) XXX-XXXX</small>
            </span>

            <span className="why-btn-arrow">➜</span>
          </a>

        </div>

        {/* RIGHT FEATURE CARDS */}

        <div className="why-choose-features">

          {features.map((feature, index) => (
            <div className="why-feature-card" key={index}>
              <div className="why-feature-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  )
}

export default AboutWhyChooseUs
