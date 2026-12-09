const contactDetails = [
  {
    icon: '📞',
    title: 'Call Us',
    detail: '+1 (555) 123-4567',
    note: 'Mon – Sun: 8AM – 10PM',
  },
  {
    icon: '✉️',
    title: 'Email Us',
    detail: 'hello@urbancarrental.com',
    note: 'We reply within 24 hours',
  },
  {
    icon: '📍',
    title: 'Our Office',
    detail: '123 Rental Way, New York, NY 10001',
    note: 'United States',
  },
  {
    icon: '🕒',
    title: 'Business Hours',
    detail: 'Mon – Sun: 8AM – 10PM',
    note: '(EST)',
  },
]

function ContactInfo() {
  return (
    <section className="contact-info-section">
      <div className="contact-info-grid">

        {contactDetails.map((item) => (
          <div className="contact-info-card" key={item.title}>

            <div className="contact-info-icon">
              {item.icon}
            </div>

            <div className="contact-info-content">
              <h3>{item.title}</h3>
              <p className="contact-info-detail">{item.detail}</p>
              <p className="contact-info-note">{item.note}</p>
            </div>

          </div>
        ))}

      </div>
    </section>
  )
}

export default ContactInfo