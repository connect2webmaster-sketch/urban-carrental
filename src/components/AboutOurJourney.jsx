
import journeyImage from '../assets/our-journey.png'

function AboutOurJourney() {
  return (
    <section className="about-journey-section">

      <div className="about-journey-container">

        {/* LEFT SIDE - CAR IMAGE */}

        <div
          className="about-journey-image"
          style={{
            backgroundImage: `url(${journeyImage})`
          }}
        >
          <div className="about-journey-image-overlay"></div>
        </div>

        {/* YELLOW SLANTED DIVIDER */}

        <div className="about-journey-divider"></div>

        {/* RIGHT SIDE - CONTENT */}

        <div className="about-journey-content">

          <span className="about-journey-label">
            OUR JOURNEY
          </span>

          <h2>
            A Growing Name in Car Rental
          </h2>

          <p>
            From a small beginning to a trusted brand, Urban Car Rental
            has grown by putting our customers first. Over the years,
            we have served thousands of happy travelers and continue
            to expand our services for your convenience.
          </p>

        </div>

      </div>

    </section>
  )
}

export default AboutOurJourney
