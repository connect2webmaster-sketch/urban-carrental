
import aboutHero from '../assets/about-hero.png'

function AboutHero() {
  return (
    <section
      className="about-hero"
      style={{
        backgroundImage: `url(${aboutHero})`,
      }}
    >
      <div className="about-hero-content">
        <h1>About Us</h1>
        <p>Drive More. Worry Less.</p>
        <div className="about-hero-line"></div>
      </div>
    </section>
  )
}

export default AboutHero
