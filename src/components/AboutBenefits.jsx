
const benefits = [
  {
    icon: '🛡️',
    title: 'Reliable & Safe',
    description: 'Well-maintained vehicles for your peace of mind.',
  },
  {
    icon: '🏷️',
    title: 'Affordable Rates',
    description: 'Get the best value for your money.',
  },
  {
    icon: '🎧',
    title: '24/7 Support',
    description: "We're here anytime you need us.",
  },
  {
    icon: '📅',
    title: 'Easy Booking',
    description: 'Book in just a few clicks.',
  },
  {
    icon: '↔️',
    title: 'Flexible Options',
    description: 'Choose from a wide range of cars.',
  },
]

function AboutBenefits() {
  return (
    <section className="about-benefits">

      <div className="benefits-heading">
        <span></span>
        <h2>Why Choose Urban CarRental?</h2>
        <span></span>
      </div>

      <div className="about-benefits-grid">
        {benefits.map((benefit) => (
          <div className="about-benefit-card" key={benefit.title}>
            <div className="about-benefit-icon">
              {benefit.icon}
            </div>

            <h3>{benefit.title}</h3>

            <p>{benefit.description}</p>
          </div>
        ))}
      </div>

    </section>
  )
}

export default AboutBenefits
