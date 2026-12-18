
import bookingProcessBg from '../assets/booking-process-hero-bg.jpg'

function BookingProcessHero() {
  return (
    <section
      className="booking-process-hero-section"
      style={{
        backgroundImage: `url(${bookingProcessBg})`
      }}
    >
      <div className="booking-process-hero-overlay"></div>

      <div className="booking-process-hero-container">

        <div className="booking-process-hero-content">

          <div className="booking-process-hero-label">
            BOOKING PROCESS
            <span></span>
          </div>

          <h1>
            Book Your Ride
            <span>In Just a Few Simple Steps</span>
          </h1>

          <p>
            Renting your ideal car is easier than ever with Urban
            Car Rental. Follow our simple booking process and get
            ready to enjoy a smooth, comfortable and hassle-free
            journey.
          </p>

          <a
            href="tel:+18668823446"
            className="booking-process-hero-btn"
          >
            <span className="booking-process-hero-phone">☎</span>

            <span className="booking-process-hero-btn-text">
              <strong>BOOK YOUR CAR</strong>
              <small>Call Now: +1 (866) 882-3446</small>
            </span>

            <span className="booking-process-hero-arrow">➜</span>
          </a>

        </div>

      </div>
    </section>
  )
}

export default BookingProcessHero
