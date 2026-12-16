
import '../App.css'
import aboutWhoImage from '../assets/about.png'

function AboutWhoWeAre() {
  return (
    <section className="about-who-section">

      <div className="about-who-container">

        {/* LEFT IMAGE */}

        <div className="about-who-image">
          <img
            src={aboutWhoImage}
            alt="Customer receiving car keys from Urban Car Rental"
          />
        </div>

        {/* RIGHT CONTENT */}

        <div className="about-who-content">

          <div className="about-who-label">
            <span>WHO WE ARE</span>
            <i></i>
          </div>

          <h2>
            About Urban Car Rental
          </h2>

          <p>
            Urban Car Rental is a premier car rental service dedicated
            to providing a smooth, reliable, and luxurious driving
            experience. Whether you're traveling for business,
            exploring a new city, or need a vehicle for your daily
            commute, we're here to get you on the road with ease.
          </p>

          <p>
            With a modern fleet, transparent pricing, and 24/7
            customer support, we make car rental simple, convenient,
            and stress-free.
          </p>

          {/* BOOKING BUTTON */}

          <a
            href="tel:+18668823446"
            className="about-who-btn"
          >
            <span className="about-who-phone">☎</span>

            <span className="about-who-btn-text">
              <strong>BOOK YOUR CAR</strong>
              <small>Call Now: +1 (866) 882-3446</small>
            </span>

            <span className="about-who-arrow">➜</span>
          </a>

        </div>

      </div>

    </section>
  )
}

export default AboutWhoWeAre
