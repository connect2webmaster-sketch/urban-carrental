
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send
} from 'lucide-react'



function ContactDetailsSection() {
  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you! Your message has been submitted.')
  }

  return (
    <section className="contact-details-section">
      <div className="contact-details-container">

        {/* Left Side - Contact Details */}
        <div className="contact-info-column">

          <h2 className="contact-section-heading">
            Our Contact Details
            <span></span>
          </h2>

          <div className="contact-info-list">

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <Phone />
              </div>
              <div className="contact-info-content">
                <h3>Phone</h3>
                <a href="tel:+18884014151">
                  +1-888-401-4151
                </a>
                <p>Mon – Sun: 8 AM – 8 PM (EST)</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <Mail />
              </div>
              <div className="contact-info-content">
                <h3>Email</h3>
                <a href="mailto:info@urban-carrental.com">
                  info@urban-carrental.com
                </a>
                <p>We reply within 24 hours</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <MapPin />
              </div>
              <div className="contact-info-content">
                <h3>RESERVATION EXPERTS, LLC</h3>
                <p>131, Continental Dr, Suit 305, Newark,19713</p>
                <p>Visit us for personalized assistance</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <Clock />
              </div>
              <div className="contact-info-content">
                <h3>Business Hours</h3>
                <p>Mon – Sun: 8 AM – 8 PM (EST)</p>
              </div>
            </div>

          </div>
        </div>

        {/* Right Side - Contact Form */}
        <div className="contact-form-column">

          <h2 className="contact-section-heading">
            Send Us a Message
          </h2>

          <form className="contact-message-form" onSubmit={handleSubmit}>

            <p className="contact-form-description">
              Fill out the form below and we'll get back to you shortly.
            </p>

            <div className="contact-form-grid">

              <input
                type="text"
                placeholder="Your Name *"
                aria-label="Your Name"
                required
              />

              <input
                type="email"
                placeholder="Your Email *"
                aria-label="Your Email"
                required
              />

              <input
                type="tel"
                placeholder="Phone Number *"
                aria-label="Phone Number"
                required
              />

              <select defaultValue="" required aria-label="Select Service">
                <option value="" disabled>Select Service</option>
                <option value="car-rental">Car Rental</option>
                <option value="airport-transfer">Airport Transfer</option>
                <option value="chauffeur-service">Chauffeur Service</option>
                <option value="long-term-rental">Long Term Rental</option>
                <option value="other">Other</option>
              </select>

              <textarea
                placeholder="Your Message *"
                aria-label="Your Message"
                required
              ></textarea>

            </div>

            <button type="submit" className="contact-submit-btn">
              <Send size={19} />
              <span>Send Message</span>
            </button>

          </form>
        </div>

      </div>
    </section>
  )
}

export default ContactDetailsSection
