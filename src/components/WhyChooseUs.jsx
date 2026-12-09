const features = [
  { icon: '👍', title: 'Easy Booking', text: 'Process' },
  { icon: '🛡️', title: 'Secure & Reliable', text: 'Service' },
  { icon: '🎧', title: '24/7 Customer', text: 'Support' },
  { icon: '★', title: 'Competitive', text: 'Rates' },
]

function WhyChooseUs() {
  return (
    <section className="why-choose-section">
      <div className="why-choose-content">

        <div className="why-choose-intro">
          <span className="why-choose-label">Why Choose Us?</span>

          <h2>Your Trusted Car Rental Partner</h2>

          <p>
            We are committed to providing the best car rental experience
            with unmatched service and support.
          </p>

          <a href="/about" className="why-choose-button">
            Learn More <span>→</span>
          </a>
        </div>

        <div className="why-choose-features">
          {features.map((feature) => (
            <div className="why-feature-card" key={feature.title}>
              <span className="why-feature-icon">
                {feature.icon}
              </span>

              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default WhyChooseUs