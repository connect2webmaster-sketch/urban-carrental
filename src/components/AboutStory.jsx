
import aboutImage from '../assets/about.png'

function AboutStory() {
  return (
    <section className="about-story">
      <div className="about-story-content">

        <div className="story-label">
          <span>Our Story</span>
          <div className="story-label-line"></div>
        </div>

        <h2>Welcome to Urban CarRental</h2>

        <p>
          We're more than just a car rental company — we're your
          travel partner. Founded with a passion for hassle-free travel,
          Urban CarRental is dedicated to providing reliable, affordable,
          and comfortable rental cars for every journey.
        </p>

        <p>
          Whether you're exploring a new city, heading to a business
          meeting, or planning a family vacation, we make car rental
          simple, seamless, and stress-free.
        </p>

        <a href="#about-details" className="story-btn">
          Learn More About Us <span>→</span>
        </a>

      </div>

      <div className="about-story-image">
        <img src={aboutImage} alt="Happy customers with their rental car" />
      </div>
    </section>
  )
}

export default AboutStory
