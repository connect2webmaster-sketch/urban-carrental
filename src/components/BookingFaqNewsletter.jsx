
import suvImage from '../assets/suv.png'

const bookingSteps = [
  { number: '1', icon: '🚘', title: 'Choose a Car' },
  { number: '2', icon: '▤', title: 'Get a Quote' },
  { number: '3', icon: '✓', title: 'Confirm Booking' },
  { number: '4', icon: '▰', title: 'Enjoy Your Ride' },
]

const faqs = [
  {
    question: 'What are the minimum rental requirements?',
    answer:
      'You generally need a valid driving licence and must meet the rental provider’s minimum age requirements. Exact requirements may vary.',
  },
  {
    question: 'Can I modify or cancel my booking?',
    answer:
      'Changes and cancellations depend on the rental provider and your booking terms. Please check your booking confirmation for details.',
  },
  {
    question: 'Is insurance included in the rental price?',
    answer:
      'Insurance coverage depends on the selected rental option. Please review the coverage details before confirming your booking.',
  },
]

function BookingFaqNewsletter() {
  return (
    <section className="booking-faq-newsletter">

      {/* Booking Process */}
      <div className="booking-process-section">

        <div className="booking-car-image">
          <img src={suvImage} alt="Rental SUV" />
        </div>

        <div className="booking-process-content">
          <span className="booking-section-label">
            Booking Process
          </span>

          <h2>Simple 4-Step Process</h2>

          <div className="booking-steps">
            {bookingSteps.map((step) => (
              <div className="booking-step" key={step.number}>
                <span className="step-number">{step.number}</span>
                <span className="step-icon">{step.icon}</span>
                <h3>{step.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="faq-section">

        <div className="faq-heading">
          <span className="booking-section-label">
            Frequently Asked Questions
          </span>

          <h2>Got Questions? We've Got Answers</h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq) => (
            <details className="faq-item" key={faq.question}>
              <summary>
                {faq.question}
                <span className="faq-plus">+</span>
              </summary>

              <p>{faq.answer}</p>
            </details>
          ))}
        </div>

      </div>

      {/* Newsletter Section */}
      <div className="newsletter-banner">

        <div className="newsletter-icon">✉</div>

        <div className="newsletter-content">
          <h2>Subscribe to Our Newsletter</h2>
          <p>
            Get the latest updates, special offers and travel tips.
          </p>
        </div>

        <form
          className="newsletter-form"
          onSubmit={(event) => event.preventDefault()}
        >
          <input
            type="email"
            placeholder="Enter your email address"
            required
          />

          <button type="submit">Subscribe</button>
        </form>

        <span className="newsletter-send-icon">➤</span>

      </div>

    </section>
  )
}

export default BookingFaqNewsletter
