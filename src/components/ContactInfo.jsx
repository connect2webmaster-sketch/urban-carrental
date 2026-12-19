const contactDetails = [
  {
    icon: '📞',
    title: 'Call Us',
    detail: '+1-888-401-4151',
    note: 'Mon – Sun: 8AM – 10PM',
  },
  {
    icon: '✉️',
    title: 'Email Us',
    detail: 'info@urban-carrental.com',
    note: 'We reply within 24 hours',
  },
  {
    icon: '📍',
    title: 'RESERVATION EXPERTS, LLC',
    detail: '131, Continental Dr, Suit 305',
    note: 'Newark,19713',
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