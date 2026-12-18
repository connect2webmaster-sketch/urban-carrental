
const disclaimerSections = [
  {
    number: '01',
    title: 'Independent Rental Platform',
    paragraphs: [
      'Urban Car Rental operates as an independent car rental assistance and booking platform. We help customers explore and connect with rental vehicle options offered by independent third-party car rental companies and authorized suppliers. Unless expressly stated otherwise, Urban Car Rental does not own, maintain, or directly operate the rental vehicles offered through these providers.',
      'Urban Car Rental is not affiliated with, sponsored by, or officially endorsed by specific car rental brands, including Hertz®, Avis®, Enterprise®, Budget®, Alamo®, Thrifty®, Sixt®, or other rental companies, unless a formal relationship is expressly disclosed.',
      'All third-party brand names, trademarks, logos, and service marks displayed on our website belong to their respective owners and are used for identification and informational purposes only. Their appearance does not imply an official partnership or endorsement.'
    ]
  },
  {
    number: '02',
    title: 'Purpose of Our Services',
    paragraphs: [
      'The information and services provided through the Urban Car Rental website are intended to assist customers in exploring rental options and making booking enquiries. Based on your requirements, our team may help identify suitable vehicle categories, rental offers, and available options through independent rental providers.',
      'All vehicle categories, rental rates, descriptions, and availability are subject to change and require confirmation from the relevant rental provider. We do not guarantee that every vehicle, price, or offer displayed or communicated will remain available at the time of booking.'
    ]
  },
  {
    number: '03',
    title: 'No Warranties or Representations',
    paragraphs: [
      'The website and its content are provided on an "as is" and "as available" basis, to the extent permitted by applicable law. Although we make reasonable efforts to maintain accurate and useful information, Urban Car Rental does not guarantee that all website content or rental information will always be accurate, complete, current, or error-free.',
      'Without limiting the above, we make no guarantee regarding:'
    ],
    points: [
      'The accuracy or completeness of rental information, descriptions, or quotations.',
      'The quality, safety, condition, or performance of vehicles supplied by third-party rental providers.',
      'The availability of specific vehicle models, features, accessories, or amenities.',
      'The accuracy of estimated prices, supplier terms, or additional charges.',
      'The timing of responses, quotations, or booking confirmations.',
      'The uninterrupted availability or error-free operation of our website.'
    ],
    note: 'Vehicle condition, maintenance, safety standards, and rental delivery are the responsibility of the relevant vehicle provider, subject to the applicable rental agreement and law.'
  },
  {
    number: '04',
    title: 'Limitation of Liability',
    paragraphs: [
      'To the maximum extent permitted by applicable law, Urban Car Rental shall not be liable for indirect, incidental, special, consequential, or punitive losses arising from the use of our website, reliance on general website information, or services provided by independent third-party rental companies.',
      'This may include circumstances involving:'
    ],
    points: [
      'The actions, omissions, performance, or conduct of independent rental providers.',
      'Accidents, injuries, vehicle damage, or other incidents involving a rented vehicle.',
      'Vehicle delays, cancellations, overbookings, or unavailability.',
      'Errors or disputes relating to information supplied by third-party providers.',
      'Website downtime, technical issues, or temporary service interruptions.',
      'Changes to rental prices, vehicle options, or supplier requirements.'
    ],
    note: 'Where a rental agreement is entered into directly between the customer and a third-party rental provider, the rights and obligations relating to the actual vehicle rental are governed by that agreement. Nothing in this Disclaimer excludes liability that cannot legally be excluded.'
  },
  {
    number: '05',
    title: 'Quotes and Pricing Disclaimer',
    paragraphs: [
      'All quotations and rental prices provided through the Urban Car Rental website, by telephone, or through other communication channels are subject to change until the applicable booking has been accepted and confirmed.',
      'Prices may vary depending on the rental provider, pickup location, rental dates, vehicle category, seasonal demand, taxes, additional services, and other applicable charges.',
      'A quotation or enquiry does not, by itself, constitute a confirmed reservation. Customers should review the complete rental details, total price, payment requirements, and applicable terms before approving a booking.',
      'Once a reservation is confirmed, the terms stated in the applicable booking confirmation and rental agreement, including cancellation, modification, and refund conditions, will apply subject to applicable law.'
    ]
  },
  {
    number: '06',
    title: 'No Endorsement of Third-Party Content',
    paragraphs: [
      'Our website may include references to third-party rental providers, brands, services, or external websites for informational purposes and customer convenience.',
      'Urban Car Rental does not control or guarantee the accuracy, availability, policies, products, or content of external websites or independent service providers. The inclusion of any third-party link or reference does not constitute an endorsement or recommendation unless expressly stated.',
      'Any dealings, transactions, or agreements entered into with third-party providers are subject to the terms and conditions established by those providers.'
    ]
  },
  {
    number: '07',
    title: 'Intellectual Property Rights',
    paragraphs: [
      'Unless otherwise stated, the content published on the Urban Car Rental website, including text, graphics, website design, layouts, logos, and original visual materials, is owned by or used under authorization by Urban Car Rental and is protected by applicable intellectual property laws.',
      'No website content may be copied, reproduced, distributed, modified, republished, or commercially used without prior written permission from the respective rights holder, except where permitted by applicable law.',
      'All third-party trademarks, company names, logos, and service marks remain the property of their respective owners.'
    ]
  },
  {
    number: '08',
    title: 'Communication and Recordings',
    paragraphs: [
      'Communications with Urban Car Rental, including telephone calls and customer service interactions, may be recorded or monitored for purposes such as service quality, staff training, security, compliance, and dispute resolution, where permitted by applicable law.',
      'Where required, customers will be provided with appropriate notice or asked for consent before a communication is recorded.',
      'We may also contact customers regarding their enquiries, quotations, reservations, or customer support requests through the contact details they provide, subject to applicable privacy and communication laws.'
    ]
  },
  {
    number: '09',
    title: 'Jurisdiction and Governing Law',
    paragraphs: [
      'This Disclaimer shall be interpreted in accordance with the applicable laws governing Urban Car Rental and its services, without disregarding any mandatory consumer protection rights that may apply.',
      'Any dispute arising from the use of this website or the services described in this Disclaimer shall be handled by the courts or other competent authorities having jurisdiction under applicable law.'
    ],
    note: 'The final governing law, jurisdiction, and venue should be specified here after confirming Urban Car Rental’s registered business location and applicable legal requirements.'
  },
  {
    number: '10',
    title: 'Updates to This Disclaimer',
    paragraphs: [
      'Urban Car Rental reserves the right to revise, modify, or update this Disclaimer from time to time to reflect changes in our services, business practices, or applicable legal requirements.',
      'Any revised version will be published on this page with its updated effective date, where appropriate. We encourage visitors to review this page periodically to stay informed about the latest terms.',
      'Continued use of our website after an updated Disclaimer has been published will be subject to the revised terms, to the extent permitted by applicable law.'
    ]
  }
]

function DisclaimerContent() {
  return (
    <section className="disclaimer-content-section">
      <div className="disclaimer-content-container">

        {/* Introduction */}
        <div className="disclaimer-intro">
          <span className="disclaimer-section-label">
            DISCLAIMER
            <span></span>
          </span>

          <h2>
            Important Information
            <span> About Urban Car Rental</span>
          </h2>

          <p>
            Welcome to Urban Car Rental. This Disclaimer explains
            important information about our website, services,
            third-party rental providers, and the limitations
            associated with using our platform.
          </p>

          <p>
            By accessing or using our website, you acknowledge
            that you have read and understood this Disclaimer.
            If you do not agree with its terms, please discontinue
            using our website and services.
          </p>
        </div>

        {/* Important Notice */}
        <div className="disclaimer-notice">
          <div className="disclaimer-notice-icon">i</div>

          <div>
            <h3>Important Notice</h3>
            <p>
              Urban Car Rental helps customers explore rental
              options through independent rental providers.
              Actual vehicle rentals are subject to provider
              availability, rental agreements, and applicable
              terms and conditions.
            </p>
          </div>
        </div>

        {/* Disclaimer Sections */}
        <div className="disclaimer-sections">
          {disclaimerSections.map((section) => (
            <article
              className="disclaimer-card"
              key={section.number}
            >
              <div className="disclaimer-card-number">
                {section.number}
              </div>

              <div className="disclaimer-card-content">
                <h3>{section.title}</h3>

                {section.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}

                {section.points && (
                  <ul className="disclaimer-points">
                    {section.points.map((point, index) => (
                      <li key={index}>
                        <span>✓</span>
                        <p>{point}</p>
                      </li>
                    ))}
                  </ul>
                )}

                {section.note && (
                  <div className="disclaimer-card-note">
                    {section.note}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Contact Section */}
        <div className="disclaimer-contact">
          <div>
            <span className="disclaimer-section-label">
              HAVE QUESTIONS?
              <span></span>
            </span>

            <h2>
              Need More
              <span> Information?</span>
            </h2>

            <p>
              If you have any questions or need further
              clarification about this Disclaimer or our
              services, our team is here to assist you.
            </p>
          </div>

          <a
            href="/contact-us"
            className="disclaimer-contact-btn"
          >
            Contact Us <span>→</span>
          </a>
        </div>

      </div>
    </section>
  )
}

export default DisclaimerContent
