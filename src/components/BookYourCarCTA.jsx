
import { Phone, ArrowRight } from 'lucide-react'

function BookYourCarCTA() {
  return (
    <section className="booking-cta-section">

      <div className="booking-cta-container">

        {/* Booking Button */}
        <a
          href="tel:+1XXXXXXXXXX"
          className="booking-cta-button"
        >

          <div className="booking-phone-icon">
            <Phone size={34} strokeWidth={2.8} />
          </div>

          <div className="booking-button-text">
            <h3>BOOK YOUR CAR</h3>
            <p>Call Now: +1 (XXX) XXX-XXXX</p>
          </div>

          <div className="booking-arrow">
            <ArrowRight size={23} strokeWidth={2.5} />
          </div>

        </a>

        {/* Vertical Divider */}
        <div className="booking-cta-divider"></div>

        {/* Tagline */}
        <div className="booking-cta-tagline">

          <h2>
            Travel Better. Drive with Urban Car Rental.
          </h2>

          {/* Golden Curve */}
          <svg
            className="booking-golden-curve"
            viewBox="0 0 300 30"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M 5 24 C 85 -2 205 -2 290 15"
              fill="none"
              stroke="#f5b900"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>

        </div>

      </div>

    </section>
  )
}

export default BookYourCarCTA
