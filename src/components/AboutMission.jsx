
import trustImage from '../assets/about-trust.png'

function AboutMission() {
  return (
    <section className="about-mission-section">

      {/* Statistics Banner */}
      <div
        className="about-stats"
        style={{
          backgroundImage: `url(${trustImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="stats-title">
          Trusted by Millions
          <br />
          Across the Country
        </div>

        <div className="stat-item">
          <span className="stat-icon">🚘</span>
          <h2>100K+</h2>
          <p>Happy Customers</p>
        </div>

        <div className="stat-item">
          <span className="stat-icon">⭐</span>
          <h2>4.8/5</h2>
          <p>Customer Rating</p>
        </div>

        <div className="stat-item">
          <span className="stat-icon">📍</span>
          <h2>50+</h2>
          <p>Rental Locations</p>
        </div>
      </div>

      {/* Mission and Vision */}
      <div className="mission-vision">

        <div className="mission-card">
          <div className="mission-icon">🎯</div>
          <div>
            <h3>Our Mission</h3>
            <p>
              To provide accessible, affordable, and reliable car rental
              services that make travel easier and more enjoyable for everyone.
            </p>
          </div>
        </div>

        <div className="mission-card">
          <div className="mission-icon">👁</div>
          <div>
            <h3>Our Vision</h3>
            <p>
              To become the most trusted and preferred car rental brand
              across the globe.
            </p>
          </div>
        </div>

      </div>

      {/* Call To Action */}
      <div className="about-cta">

        <div className="cta-icon">🏁</div>

        <div className="cta-content">
          <h2>Ready to Hit the Road?</h2>
          <p>Book your perfect ride with Urban CarRental today!</p>
        </div>

        <a href="/#booking" className="cta-btn">
          Book a Car Now <span>→</span>
        </a>

      </div>

    </section>
  )
}

export default AboutMission
