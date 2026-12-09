const termsSections = [
  {
    icon: '📄',
    title: 'Acceptance of Terms',
    description:
      'By accessing and using Urban CarRental’s website and services, you agree to be bound by these Terms & Conditions. If you do not agree, please do not use our services.',
  },
  {
    icon: '🚘',
    title: 'Booking & Rental Agreement',
    points: [
      'All bookings are subject to availability and confirmation from Urban CarRental.',
      'You must provide valid identification and a valid driver’s license to rent a car.',
      'We reserve the right to refuse any booking at our discretion.',
    ],
  },
  {
    icon: '💳',
    title: 'Payment Terms',
    points: [
      'Payments must be made in full at the time of booking.',
      'We accept major credit/debit cards, UPI, and other secure payment methods.',
      'Refunds are subject to our cancellation policy.',
    ],
  },
  {
    icon: '🛡️',
    title: 'Rental Rules',
    points: [
      'The rented vehicle must be used in accordance with local laws and regulations.',
      'You are responsible for any damage, loss, or traffic violations during the rental period.',
      'Smoking, off-road driving, and illegal activities are strictly prohibited.',
    ],
  },
  {
    icon: '🚫',
    title: 'Cancellation Policy',
    points: [
      'You can cancel your booking free of charge up to 24 hours before the rental start time.',
      'Cancellations within 24 hours may incur a fee, subject to the rental terms.',
    ],
  },
  {
    icon: '🎧',
    title: 'Limitation of Liability',
    description:
      'Urban CarRental is not liable for any indirect, incidental, or consequential damages arising from the use of our services, including loss of personal belongings or third-party claims.',
  },
  {
    icon: '⚖️',
    title: 'Changes to Terms',
    description:
      'We may update these Terms & Conditions from time to time. Any changes will be posted on this page with the updated effective date.',
  },
]

function TermsContent() {
  return (
    <section className="terms-content-section">
      <div className="terms-information-list">
        {termsSections.map((item) => (
          <article className="terms-info-card" key={item.title}>
            <div className="terms-info-icon">{item.icon}</div>

            <div className="terms-info-divider"></div>

            <div className="terms-info-content">
              <h2>{item.title}</h2>

              {item.description && <p>{item.description}</p>}

              {item.points && (
                <ul>
                  {item.points.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="terms-contact-banner">
        <div className="terms-banner-car">🚘</div>

        <div className="terms-banner-divider"></div>

        <div className="terms-banner-text">
          <h2>Have Questions?</h2>
          <p>Our support team is here to help you.</p>
        </div>

        <a href="/contact" className="terms-contact-button">
          🎧 Contact Us <span>→</span>
        </a>
      </div>
    </section>
  )
}

export default TermsContent