const refundSections = [
  {
    number: '01',
    title: 'General Policy Overview',
    text: 'At Urban Car Rental, we aim to make every rental experience clear, convenient and transparent. This Refund & Cancellation Policy explains the conditions under which bookings may be cancelled and refunds may be considered.',
    points: [
      'Please review your booking confirmation carefully, including vehicle details, rental dates, pickup and return locations, charges and applicable conditions.',
      'A booking becomes confirmed once the required approval and payment have been received.',
      'Where a booking is fulfilled by a third-party rental provider, the provider’s applicable rental conditions may also apply.'
    ]
  },
  {
    number: '02',
    title: 'Non-Refundable Bookings',
    text: 'Unless a different cancellation or refund condition is specifically stated in your booking confirmation, confirmed bookings are generally non-refundable and non-transferable.',
    points: [
      'Change of plans or personal circumstances.',
      'Travel delays or incorrect pickup details supplied by the customer.',
      'Failure to collect the vehicle at the agreed time or location.',
      'Dissatisfaction with a vehicle or rental provider, where the confirmed booking terms have been fulfilled.',
      'Health emergencies, weather conditions or other events outside the company’s reasonable control.'
    ],
    note: 'Please check the cancellation terms before making payment. Any exception must be confirmed by Urban Car Rental in writing and remains subject to applicable law.'
  },
  {
    number: '03',
    title: 'Situations Where a Refund May Be Considered',
    text: 'Refunds are considered only in specific circumstances and after the relevant details have been reviewed.',
    points: [
      'Duplicate payment: The same booking was charged more than once because of a verified payment or system error.',
      'Vehicle unavailability: The confirmed vehicle cannot be provided by the rental provider and a suitable replacement cannot be arranged.',
      'Company error: An error attributable to Urban Car Rental has materially affected the booking and cannot reasonably be corrected.'
    ],
    note: 'All refund requests are subject to verification. Supporting documents or payment records may be requested before a decision is made.'
  },
  {
    number: '04',
    title: 'Refund Request Process & Timeline',
    text: 'If you believe your booking qualifies for a refund, please contact our customer support team in writing and provide your booking reference and the reason for your request.',
    points: [
      'Refund requests should be submitted within 48 hours of the scheduled pickup time.',
      'Please include relevant evidence, such as payment receipts, booking confirmation or correspondence.',
      'If approved, refunds will generally be returned to the original payment method.',
      'Approved refunds may take approximately 30–45 business days to appear, depending on the payment provider and your bank.',
      'Any applicable administrative, payment-processing or supplier charges will be communicated where relevant and permitted.'
    ]
  },
  {
    number: '05',
    title: 'Cancellations Before Booking Confirmation',
    text: 'You may withdraw a booking enquiry or quote request before providing written approval and completing the required payment.',
    points: [
      'A quote request alone does not constitute a confirmed booking.',
      'If you have not approved the booking or made a payment, no cancellation fee will normally apply.',
      'Once the booking has been confirmed and payment processed, the cancellation conditions stated in your confirmation will apply.'
    ]
  },
  {
    number: '06',
    title: 'Booking Changes & Modifications',
    text: 'Requests to change an existing booking are subject to availability and the applicable rental provider’s conditions.',
    points: [
      'Changes to rental dates, vehicle category, pickup or return location, and rental duration are not guaranteed.',
      'Additional charges may apply if a requested change is approved.',
      'Any additional payment must be completed before the modification is confirmed.',
      'If a requested change cannot be accommodated, the original booking terms will continue to apply.'
    ]
  },
  {
    number: '07',
    title: 'Payment Disputes & Chargebacks',
    text: 'If you notice an unexpected charge or have a concern about a payment, please contact Urban Car Rental first so we can review the matter.',
    points: [
      'Provide your booking reference and relevant payment details.',
      'Allow our team reasonable time to investigate and respond.',
      'This request to contact us first does not limit any rights you may have under applicable payment-provider rules or consumer protection laws.'
    ]
  },
  {
    number: '08',
    title: 'No-Show & Early Vehicle Return',
    text: 'Customers are expected to collect and return the vehicle according to the confirmed booking details.',
    points: [
      'If you do not arrive to collect the vehicle and have not arranged an approved change or cancellation, the booking may be treated as a no-show.',
      'A no-show may result in the loss of the amount paid, subject to the confirmed booking terms and applicable law.',
      'Returning a vehicle before the agreed end date does not automatically qualify for a refund or credit for unused rental days.'
    ]
  },
  {
    number: '09',
    title: 'Unforeseen Circumstances',
    text: 'Certain events beyond reasonable control may affect the availability or delivery of rental services.',
    points: [
      'Examples may include severe weather, natural disasters, government restrictions, strikes, public emergencies or major service disruptions.',
      'If such an event affects your booking, please contact us as soon as possible.',
      'Available alternatives, changes or refunds will be assessed based on the circumstances, supplier conditions and applicable law.'
    ]
  },
  {
    number: '10',
    title: 'Policy Application & Updates',
    text: 'This policy applies to bookings made with Urban Car Rental and should be read together with your booking confirmation and any applicable rental provider terms.',
    points: [
      'The terms communicated in your booking confirmation form part of your rental arrangement.',
      'Any approved exception or change to this policy should be provided in writing.',
      'Urban Car Rental may update this policy when necessary. The version applicable to your booking will be determined in accordance with applicable law.'
    ]
  }
]

function RefundContent() {
  return (
    <section className="refund-content-section">
      <div className="refund-content-container">

        <div className="refund-content-intro">
          <span className="refund-content-label">
            CUSTOMER INFORMATION
          </span>

          <h2>
            Refund & Cancellation
            <span>Policy</span>
          </h2>

          <p>
            We believe in keeping things simple and transparent.
            Please take a moment to review our refund, cancellation
            and booking change guidelines before confirming your
            car rental.
          </p>
        </div>

        <div className="refund-policy-notice">
          <div className="refund-notice-icon">i</div>
          <div>
            <h3>Important Information</h3>
            <p>
              Refund eligibility depends on your booking conditions
              and the circumstances of your request. Please review
              your booking confirmation carefully before making
              payment.
            </p>
          </div>
        </div>

        <div className="refund-policy-grid">
          {refundSections.map((section) => (
            <article className="refund-policy-card" key={section.number}>

              <div className="refund-card-heading">
                <span className="refund-card-number">
                  {section.number}
                </span>

                <h3>{section.title}</h3>
              </div>

              <p className="refund-card-description">
                {section.text}
              </p>

              {section.points && (
                <ul className="refund-card-list">
                  {section.points.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>
              )}

              {section.note && (
                <div className="refund-card-note">
                  {section.note}
                </div>
              )}

            </article>
          ))}
        </div>

        <div className="refund-content-footer">
          <h3>Need Help With Your Booking?</h3>
          <p>
            If you have questions about a cancellation, refund
            request or booking modification, our team is here
            to help.
          </p>

          <a href="/contact-us" className="refund-contact-btn">
            Contact Our Team <span>→</span>
          </a>
        </div>

      </div>
    </section>
  )
}

export default RefundContent