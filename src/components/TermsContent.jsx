
const termsData = [
  {
    icon: '📄',
    title: 'Acceptance of Terms',
    text: 'By accessing the Urban Car Rental website, requesting a quote, or using our services, you agree to these Terms & Conditions. If you do not agree, please discontinue using our website and services.'
  },
  {
    icon: '🚘',
    title: 'Nature of Our Services',
    text: 'Urban Car Rental provides car rental information, deals, and booking assistance. Where applicable, we connect customers with independent rental suppliers. We are not owned by or affiliated with any specific rental brand unless expressly stated.'
  },
  {
    icon: '📅',
    title: 'Booking Authorization & Confirmation',
    text: 'Bookings may require written approval by email. Your confirmation should include acceptance of the vehicle category, rental price, pickup and return details, and applicable conditions. A quote alone does not guarantee a confirmed reservation.'
  },
  {
    icon: '💳',
    title: 'Pricing & Fare Policy',
    text: 'All quoted prices are subject to vehicle availability and may change before confirmation. Unless stated otherwise, additional charges such as insurance, optional extras, tolls, fuel, taxes, and late returns may apply.'
  },
  {
    icon: '💰',
    title: 'Payment & Processing',
    text: 'Payments must be made using a valid payment method authorized by its cardholder. We may decline or cancel transactions suspected of fraud or unauthorized use. Customers are responsible for ensuring sufficient funds and accurate payment details.'
  },
  {
    icon: '🛡️',
    title: 'Cancellations & Refunds',
    text: 'Cancellation and refund requests are subject to the terms disclosed during booking and the applicable rental supplier policy. Refund eligibility and processing times may vary depending on the booking and payment provider.'
  },
  {
    icon: '🚗',
    title: 'Vehicle Use & Customer Responsibilities',
    text: 'Customers must provide accurate personal, travel, and contact information and meet the rental supplier’s age, driving licence, and other eligibility requirements. You are responsible for using the vehicle lawfully and following the rental agreement.'
  },
  {
    icon: '🔒',
    title: 'Privacy & Personal Information',
    text: 'We use personal information to respond to enquiries, provide booking assistance, process authorized transactions, and improve our services. Please review our Privacy Policy for details about data collection, use, and protection.'
  },
  {
    icon: '📞',
    title: 'Communication Consent',
    text: 'When you submit an enquiry or request booking assistance, you agree that we may contact you by phone, email, or SMS regarding your request. Calls may be recorded where permitted by law. You may opt out of promotional communications at any time.'
  },
  {
    icon: '⚖️',
    title: 'Liability Disclaimer',
    text: 'Where a vehicle is supplied by an independent rental company, that supplier is responsible for vehicle handover, condition, insurance, and rental operations. Urban Car Rental is not responsible for issues caused by third-party suppliers, except where liability cannot legally be excluded.'
  },
  {
    icon: '📝',
    title: 'Changes, Errors & Availability',
    text: 'Vehicle availability, prices, and website information may change without notice. We reserve the right to correct typographical, technical, or pricing errors and provide updated information before a booking is confirmed.'
  },
  {
    icon: '🤝',
    title: 'Indemnification',
    text: 'You agree to use our website and services lawfully and not misuse them or violate these Terms. You may be responsible for losses or claims arising from your unlawful actions or breach of these Terms, to the extent permitted by applicable law.'
  },
  {
    icon: '🔄',
    title: 'Service Refusal & Force Majeure',
    text: 'We may restrict or refuse service where necessary for security, suspected fraud, misuse, or legal compliance. We are not responsible for delays or interruptions caused by events beyond our reasonable control, including natural disasters, strikes, or system failures.'
  },
  {
    icon: '📜',
    title: 'Disputes, Governing Law & Updates',
    text: 'Please contact Urban Car Rental first if you have a concern so we can try to resolve it. Applicable law and jurisdiction will be determined by the governing law stated in your booking or other applicable legal documents. We may update these Terms by publishing a revised version on this page.'
  }
]

function TermsContent() {
  return (
    <section className="terms-content-section">

      <div className="terms-content-container">

        <div className="terms-content-heading">
          <span>PLEASE READ CAREFULLY</span>
          <h2>Terms & Conditions</h2>
          <p>
            These terms explain the conditions that apply when
            you browse our website, request a rental quote, or
            use Urban Car Rental services.
          </p>
        </div>

        <div className="terms-cards-list">
          {termsData.map((item, index) => (
            <article className="terms-info-card" key={index}>

              <div className="terms-info-icon">
                <span>{item.icon}</span>
              </div>

              <div className="terms-info-divider"></div>

              <div className="terms-info-text">
                <h3>
                  {index + 1}. {item.title}
                </h3>

                <p>{item.text}</p>
              </div>

            </article>
          ))}
        </div>

        <div className="terms-acceptance-note">
          <h3>Thank You for Choosing Urban Car Rental</h3>
          <p>
            By continuing to use our website or services, you
            acknowledge that you have read and understood
            these Terms & Conditions.
          </p>
        </div>

      </div>

    </section>
  )
}

export default TermsContent
