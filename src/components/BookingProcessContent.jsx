
const bookingSteps = [
  {
    number: '01',
    title: 'Call to Book',
    description:
      'Speak directly with our reservation team and get personalized assistance in finding the right rental car for your journey.',
    points: [
      'Share your pickup and drop-off locations.',
      'Tell us your travel dates and preferred vehicle type.',
      'Our team will help you explore suitable rental options based on availability.',
      'Review the vehicle details, rental price, payment terms, and applicable conditions.',
      'Once you approve the offer and complete the required steps, we will process your reservation.',
      'Receive your booking confirmation and important rental details by email.'
    ],
    button: 'Call Our Team',
    link: 'tel:+18668823446',
    icon: '☎'
  },
  {
    number: '02',
    title: 'Request a Quote',
    description:
      'Prefer to make an enquiry online? Simply submit our Get a Quote form and let our team help you find a rental option that matches your requirements.',
    points: [
      'Fill out the quote request form with your travel details.',
      'Provide your preferred vehicle category, pickup location, and rental dates.',
      'Our team will review your request and check suitable available options.',
      'We will contact you with relevant rental offers and pricing details.',
      'Compare the available options and choose the one that suits your needs.',
      'After your approval and completion of the required booking steps, receive your confirmation.'
    ],
    button: 'Get a Quote',
    link: '/contact-us',
    icon: '✉'
  }
]

const bookingBenefits = [
  {
    icon: '👤',
    title: 'Personalized Assistance',
    text: 'Get support from our reservation team throughout your booking journey.'
  },
  {
    icon: '🔍',
    title: 'Clear Rental Details',
    text: 'Review pricing, vehicle information, and applicable rental conditions before confirming.'
  },
  {
    icon: '🚘',
    title: 'Suitable Vehicle Options',
    text: 'Explore rental options based on your travel needs, preferences, and availability.'
  },
  {
    icon: '✓',
    title: 'Confirmation & Support',
    text: 'Receive booking details and assistance with your reservation.'
  }
]

function BookingProcessContent() {
  return (
    <section className="booking-process-content-section">
      <div className="booking-process-content-container">

        {/* Section Heading */}
        <div className="booking-process-intro">
          <span className="booking-process-section-label">
            HOW IT WORKS
            <span></span>
          </span>

          <h2>
            Your Journey Starts With
            <span> A Simple Booking Process</span>
          </h2>

          <p>
            At Urban Car Rental, we make finding and reserving
            your rental car simple and convenient. Whether you
            prefer speaking with our team or requesting a quote
            online, we guide you through every step so you can
            choose the right vehicle with confidence.
          </p>

          <p>
            Explore our two convenient booking options and get
            ready for a smooth rental experience.
          </p>
        </div>

        {/* Booking Steps */}
        <div className="booking-process-steps">
          {bookingSteps.map((step) => (
            <div className="booking-process-step-card" key={step.number}>

              <div className="booking-process-step-top">
                <span className="booking-process-step-number">
                  {step.number}
                </span>

                <span className="booking-process-step-icon">
                  {step.icon}
                </span>
              </div>

              <h3>{step.title}</h3>

              <p className="booking-process-step-description">
                {step.description}
              </p>

              <div className="booking-process-step-divider"></div>

              <h4>Here's How It Works</h4>

              <ul>
                {step.points.map((point, index) => (
                  <li key={index}>
                    <span className="booking-process-check">✓</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <a
                href={step.link}
                className="booking-process-step-btn"
              >
                {step.button}
                <span>→</span>
              </a>

            </div>
          ))}
        </div>

        {/* Key Highlights */}
        <div className="booking-process-benefits">
          <div className="booking-process-benefits-heading">
            <span className="booking-process-section-label">
              THE URBAN ADVANTAGE
              <span></span>
            </span>

            <h2>
              A Better Way to
              <span> Book Your Rental Car</span>
            </h2>

            <p>
              We focus on making your rental experience clear,
              convenient, and supported from your first enquiry
              to your booking confirmation.
            </p>
          </div>

          <div className="booking-process-benefits-grid">
            {bookingBenefits.map((benefit, index) => (
              <div
                className="booking-process-benefit-card"
                key={index}
              >
                <div className="booking-process-benefit-icon">
                  {benefit.icon}
                </div>

                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Important Note */}
        <div className="booking-process-note">
          <div className="booking-process-note-icon">i</div>

          <div>
            <h3>A Quick Note Before You Book</h3>
            <p>
              Please review the vehicle details, total rental
              cost, payment requirements, pickup and drop-off
              information, and applicable cancellation terms
              before confirming your reservation. Bookings are
              subject to vehicle availability and confirmation.
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}

export default BookingProcessContent
