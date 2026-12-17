
function AboutMissionVision() {
  return (
    <section className="mission-vision-section">
      <div className="mission-vision-container">

        {/* Mission */}
        <div className="mission-vision-item mission-item">
          <div className="mission-vision-icon">
            <svg viewBox="0 0 64 64" fill="none">
              <circle cx="27" cy="35" r="20" stroke="currentColor" strokeWidth="4" />
              <circle cx="27" cy="35" r="11" stroke="currentColor" strokeWidth="4" />
              <circle cx="27" cy="35" r="3" fill="currentColor" />
              <path d="M27 35L51 11M42 11H51V20" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              <path d="M44 18L52 26L58 8L44 18Z" fill="currentColor" />
            </svg>
          </div>

          <div className="mission-vision-content">
            <h3>OUR MISSION</h3>
            <p>
              To provide safe, affordable, and high-quality
              car rental services that exceed customer
              expectations.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="mission-vision-divider"></div>

        {/* Vision */}
        <div className="mission-vision-item vision-item">
          <div className="mission-vision-icon">
            <svg viewBox="0 0 64 64" fill="none">
              <path
                d="M4 32C12 19 21 12 32 12C43 12 52 19 60 32C52 45 43 52 32 52C21 52 12 45 4 32Z"
                stroke="currentColor"
                strokeWidth="4"
              />
              <circle cx="32" cy="32" r="12" stroke="currentColor" strokeWidth="4" />
              <circle cx="32" cy="32" r="5" fill="currentColor" />
              <path d="M17 9C21 5 26 3 32 3C38 3 43 5 47 9" stroke="currentColor" strokeWidth="3" />
            </svg>
          </div>

          <div className="mission-vision-content">
            <h3>OUR VISION</h3>
            <p>
              To be the most trusted and preferred
              car rental partner worldwide.
            </p>
          </div>
        </div>

        {/* Car Image */}
        <div className="mission-vision-image"></div>

      </div>
    </section>
  )
}

export default AboutMissionVision
