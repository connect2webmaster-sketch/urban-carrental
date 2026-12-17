
import fleetHero from '../assets/cars-hero.png'

function OurFleetHero() {
  return (
    <section
      className="fleet-page-hero"
      style={{
        backgroundImage: `url(${fleetHero})`
      }}
    >

      <div className="fleet-page-hero-overlay"></div>

      <div className="fleet-page-hero-container">

        <div className="fleet-page-hero-content">

          <div className="fleet-page-hero-label">
            <span>OUR FLEET</span>
            <i></i>
          </div>

          <h1>
            Premium Cars
            <span>for Every Journey</span>
          </h1>

          <p>
            Experience luxury, comfort and performance
            with our well-maintained fleet.
          </p>

          <a
            href="tel:+18668823446"
            className="fleet-page-book-btn"
          >
            <span className="fleet-page-phone">
              &#9742;
            </span>

            <span className="fleet-page-btn-text">
              <strong>BOOK YOUR CAR</strong>
              <small>Call Now: +1 (866) 882-3446</small>
            </span>

            <span className="fleet-page-btn-arrow">
              &#8594;
            </span>
          </a>

        </div>

      </div>

    </section>
  )
}

export default OurFleetHero