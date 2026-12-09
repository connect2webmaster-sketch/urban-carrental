import contactHeroImage from '../assets/cars-hero.png'

function ContactHero() {
  return (
    <section
      className="contact-hero"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(5, 25, 53, 0.90), rgba(5, 25, 53, 0.45)), url(${contactHeroImage})`,
      }}
    >
      <div className="contact-hero-content">

        <span className="contact-hero-label">
          WE ARE HERE TO HELP
        </span>

        <h1>Contact <span>Us</span></h1>

        <p>
          Have questions or need assistance?
          Get in touch with our team. We're always happy to help.
        </p>

        <div className="contact-breadcrumb">
          <a href="/">Home</a>
          <span> / </span>
          <span>Contact Us</span>
        </div>

      </div>
    </section>
  )
}

export default ContactHero