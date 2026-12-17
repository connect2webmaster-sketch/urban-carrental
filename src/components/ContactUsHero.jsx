
import { Phone, ArrowRight } from 'lucide-react'


// Replace this filename with your actual hero image filename.
import contactHeroImage from '../assets/contact-hero.png'

function ContactUsHero() {
  return (
    <section className="contact-hero">

      {/* Background Image */}
      <div className="contact-hero-background">
        <img
          src={contactHeroImage}
          alt="Luxury car in a beautiful city"
        />
      </div>

      {/* Background Overlay */}
      <div className="contact-hero-overlay"></div>

      {/* Hero Content */}
      <div className="contact-hero-container">

        {/* Left Content */}
        <div className="contact-hero-content">

          {/* Section Label */}
          <div className="contact-hero-label">
            <span>CONTACT US</span>
            <div></div>
          </div>

          {/* Main Heading */}
          <h1>
            Get in Touch
            <span>with Us</span>
          </h1>

          {/* Description */}
          <p>
            We're here to help! Reach out for bookings,
            <br className="contact-desktop-break" />
            inquiries, or any assistance.
          </p>

          {/* Booking Button */}
          <a
            href="tel:+1XXXXXXXXXX"
            className="contact-booking-button"
          >

            <div className="contact-booking-phone">
              <Phone size={29} fill="currentColor" />
            </div>

            <div className="contact-booking-text">
              <strong>BOOK YOUR CAR</strong>
              <span>Call Now: +1 (000) 000-0000</span>
            </div>

            <ArrowRight
              className="contact-booking-arrow"
              size={22}
            />

          </a>

        </div>

      </div>

    </section>
  )
}

export default ContactUsHero
