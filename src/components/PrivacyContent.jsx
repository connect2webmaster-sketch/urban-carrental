
import '../App.css'

const privacySections = [
  {
    icon: '🔐',
    title: 'Who We Are',
    description:
      'Urban Car Rental is an independent car rental service that helps customers explore rental options and connect with car rental providers. We are committed to handling your personal information responsibly and protecting your privacy.',
    points: [
      'We are not owned by, affiliated with, or endorsed by any specific car rental brand or supplier unless expressly stated.',
      'Our services include rental inquiries, quote requests, booking assistance, and customer support.',
      'For privacy-related questions, you can contact our team at +1 (866) 882-3446.'
    ]
  },
  {
    icon: '🚘',
    title: 'Information We Collect',
    description:
      'We collect information that is reasonably necessary to respond to your inquiries, provide rental assistance, and support your requested services.',
    points: [
      'Personal details: Full name, email address, and phone number.',
      'Rental details: Pickup and drop-off locations, rental dates, vehicle preferences, and travel information.',
      'Billing details: Billing address and limited payment verification information, where applicable.',
      'Communication records: Information shared through phone calls, emails, website forms, or other communications.'
    ]
  },
  {
    icon: '🛡️',
    title: 'Payment Information',
    description:
      'When you approve a booking or payment, your transaction may be handled through an authorized payment processor.',
    points: [
      'We may retain limited payment verification details, such as the last four digits of a payment card, where necessary.',
      'Full card numbers, CVV codes, and banking credentials are not stored by Urban Car Rental.',
      'Payment information is processed through authorized payment providers according to their security and privacy practices.'
    ]
  },
  {
    icon: '📊',
    title: 'Technical Information',
    description:
      'When you visit our website, certain technical information may be collected automatically to help us understand website usage and improve performance.',
    points: [
      'IP address and device information.',
      'Browser type, operating system, and general device settings.',
      'Pages visited, session duration, and referring website.',
      'Website activity and diagnostic information used for performance and security purposes.'
    ]
  },
  {
    icon: '⚙️',
    title: 'How We Use Your Information',
    description:
      'We use collected information for legitimate business, service delivery, and customer support purposes, including:',
    points: [
      'Responding to quote requests, rental inquiries, and booking requests.',
      'Providing available rental options and relevant service information.',
      'Communicating booking updates and responding to customer questions.',
      'Processing authorized transactions and maintaining business records.',
      'Improving our website, services, and customer experience.',
      'Detecting suspicious activity, preventing fraud, and protecting our systems.',
      'Sending promotional communications only where permitted and, when required, with your consent.'
    ]
  },
  {
    icon: '🤝',
    title: 'How We Share Information',
    description:
      'We do not sell, rent, or trade your personal information to third parties for their own commercial marketing purposes. We may share limited information when necessary for the following purposes:',
    points: [
      'Rental partners: To provide rental options or complete a requested booking.',
      'Payment processors: To securely process authorized transactions.',
      'Technology providers: For website hosting, analytics, customer support, and business operations.',
      'Legal authorities: When disclosure is required by applicable law or a valid legal request.',
      'We limit shared information to what is reasonably necessary for the relevant purpose.'
    ]
  },
  {
    icon: '🔒',
    title: 'Data Storage and Security',
    description:
      'We take reasonable administrative, technical, and organizational measures to protect personal information against unauthorized access, alteration, disclosure, or loss.',
    points: [
      'Access to personal information is restricted to authorized personnel who need it for business purposes.',
      'We use appropriate security practices to help protect information maintained through our systems.',
      'Complete payment card details and CVV codes are not stored by Urban Car Rental.',
      'No online system can be guaranteed to be completely secure, but we work to maintain reasonable safeguards.'
    ]
  },
  {
    icon: '🌎',
    title: 'International Data Transfers',
    description:
      'Your information may be processed or stored in the United States or other countries where Urban Car Rental or its service providers operate.',
    points: [
      'Data protection laws may differ between the country where you live and the country where information is processed.',
      'Where required by applicable law, appropriate safeguards will be used for international data transfers.',
      'For individuals in the European Economic Area or United Kingdom, applicable transfer protections may include recognized contractual safeguards.'
    ]
  },
  {
    icon: '📅',
    title: 'Data Retention',
    description:
      'We retain personal information only for as long as reasonably necessary to fulfill the purposes described in this Privacy Policy, including:',
    points: [
      'Completing and supporting requested rental services.',
      'Maintaining business, accounting, and transaction records.',
      'Meeting applicable legal and regulatory requirements.',
      'Resolving disputes and preventing fraudulent or duplicate transactions.',
      'When information is no longer needed, we take reasonable steps to delete or anonymize it, subject to applicable retention requirements.'
    ]
  },
  {
    icon: '👤',
    title: 'Your Privacy Rights',
    description:
      'Depending on your location and applicable privacy laws, you may have certain rights regarding your personal information.',
    points: [
      'Request access to the personal information we hold about you.',
      'Request correction of inaccurate or outdated information.',
      'Request deletion of your personal information, subject to legal obligations.',
      'Object to or request restrictions on certain types of processing.',
      'Withdraw consent or opt out of promotional communications where applicable.',
      'To make a privacy request, contact Urban Car Rental at +1 (866) 882-3446. We will respond within the timeframe required by applicable law.'
    ]
  },
  {
    icon: '🍪',
    title: 'Cookies and Tracking Technologies',
    description:
      'Our website may use cookies and similar technologies to support website functionality, understand visitor activity, and improve your browsing experience.',
    points: [
      'Cookies may help remember website preferences and settings.',
      'Analytics tools may help us understand website traffic and performance.',
      'You can manage or disable cookies through your browser settings.',
      'Disabling certain cookies may affect some website features.',
      'We do not use cookies for intrusive behavioral advertising purposes.'
    ]
  },
  {
    icon: '📩',
    title: 'Marketing Communication Consent',
    description:
      'Where permitted by applicable law, Urban Car Rental may communicate with you about requested services, booking assistance, and promotional offers.',
    points: [
      'Communication may take place through phone calls, email, or SMS where applicable.',
      'Promotional messages will be sent only where required consent or other lawful permission has been obtained.',
      'You may opt out of promotional SMS messages by replying STOP, where supported.',
      'You may also contact us at +1 (866) 882-3446 to request that promotional communications stop.',
      'Service-related messages necessary to respond to your requests may still be sent.'
    ]
  },
  {
    icon: '📋',
    title: 'Minors and Third-Party Links',
    description:
      'Our services are intended for adults aged 18 and older. We do not knowingly collect personal information directly from children under 18.',
    points: [
      'If you believe a minor has provided personal information to us, please contact us so we can review the matter.',
      'Our website may contain links to third-party websites or services.',
      'We are not responsible for the privacy practices, content, or security of external websites.',
      'We encourage you to review the privacy policies of third-party websites before sharing information with them.'
    ]
  },
  {
    icon: '📝',
    title: 'Changes to This Privacy Policy',
    description:
      'We may update this Privacy Policy from time to time to reflect changes in our services, business practices, or applicable legal requirements.',
    points: [
      'Any revised policy will be published on this page.',
      'The updated policy will include a revised effective or last-updated date.',
      'We encourage you to review this page periodically to stay informed about how your information is handled.'
    ]
  }
]

function PrivacyContent() {
  return (
    <section className="privacy-content-section">

      <div className="privacy-content-container">

        <div className="privacy-intro">
          <span className="privacy-intro-label">
            YOUR INFORMATION. YOUR TRUST.
          </span>

          <h2>
            Your Privacy Matters to Us
          </h2>

          <p>
            Welcome to Urban Car Rental. This Privacy Policy explains
            how we collect, use, store, and protect your personal
            information when you visit our website, contact us, request
            a quote, or use our car rental assistance services.
          </p>

          <p>
            By using our website or services, you acknowledge that
            you have read this Privacy Policy. We encourage you to
            review it carefully to understand our privacy practices.
          </p>

          <span className="privacy-last-updated">
            Last Updated: [Add publication date]
          </span>
        </div>

        <div className="privacy-content-list">

          {privacySections.map((section, index) => (
            <div
              className={`privacy-content-row ${
                index % 2 === 0 ? 'icon-left' : 'icon-right'
              }`}
              key={section.title}
            >

              <div className="privacy-icon-wrap">
                <div className="privacy-icon-circle">
                  <span>{section.icon}</span>
                </div>
              </div>

              <div className="privacy-section-text">

                <h3>{section.title}</h3>

                <p>{section.description}</p>

                {section.points && (
                  <ul>
                    {section.points.map((point, pointIndex) => (
                      <li key={pointIndex}>{point}</li>
                    ))}
                  </ul>
                )}

              </div>

            </div>
          ))}

        </div>

        <div className="privacy-contact-note">
          <h3>Questions About Your Privacy?</h3>

          <p>
            If you have questions or concerns about this Privacy
            Policy or how your information is handled, please
            contact our customer support team.
          </p>

          <a href="tel:+18668823446">
            ☎ &nbsp; +1 (866) 882-3446
          </a>
        </div>

      </div>

    </section>
  )
}

export default PrivacyContent
