
import '../App.css'

import Header from '../components/Header'
import heroBanner from '../assets/hero-banner.png'
import CarCategories from '../components/CarCategories'
import WhyChoose from '../components/WhyChoose'
import HowItWorks from '../components/HowItWorks'
import Newsletter from '../components/Newsletter'
import Footer from '../components/Footer'


function Home() {
  return (
    <div className="website">

      {/* Header */}
      <Header />

      <main>

        {/* Hero Section */}
        <section
          className="hero"
          style={{
            backgroundImage: `url(${heroBanner})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          <div className="hero-content" style={{ color: '#FFFFFF' }}>

            <p className="label" style={{ color: '#FFFFFF' }}>
              DRIVE YOUR WAY IN THE USA
            </p>

            <h1 style={{ color: '#FFFFFF' }}>
              Rent a Car with
              <span style={{ color: '#FF8A00' }}>
                {' '}Confidence
              </span>
            </h1>

            <p className="body-text" style={{ color: '#FFFFFF' }}>
              Affordable. Reliable. Ready when you are.
            </p>

          </div>
        </section>

        
{/* Rental Benefits Section */}
<section className="rental-benefits" id="booking">

  {/* Left Contact Panel */}
  <div className="rental-contact-panel">

    <span className="contact-label">24/7 RENTAL SUPPORT</span>

    <div className="contact-icon">☎</div>

    <h3>Speak to a Rental Expert Now</h3>

    <p>Need help finding your perfect rental car?</p>

    <h2>1-866-982-3446</h2>

    <a href="tel:+18669823446" className="contact-btn">
      Call Now <span>→</span>
    </a>

  </div>

  {/* Right Benefits Panel */}
  <div className="rental-benefits-panel">

    <div className="rental-benefit-card">
      <div className="benefit-icon">🚘</div>
      <div>
        <h3>5000+</h3>
        <p>Cars Available</p>
      </div>
    </div>

    <div className="rental-benefit-card">
      <div className="benefit-icon">◇</div>
      <div>
        <h3>Multiple</h3>
        <p>Rental Brands</p>
      </div>
    </div>

    <div className="rental-benefit-card">
      <div className="benefit-icon">◎</div>
      <div>
        <h3>USA & CAN</h3>
        <p>Wide Coverage</p>
      </div>
    </div>

    <div className="rental-benefit-card">
      <div className="benefit-icon">🎧</div>
      <div>
        <h3>Dedicated</h3>
        <p>Booking Assistance</p>
      </div>
    </div>

  </div>

</section>


        {/* Car Categories Section */}
        <CarCategories />

        {/* Why Choose Us Section */}
        <WhyChoose />

        {/* How It Works Section */}
        <HowItWorks />

        {/* Newsletter Section */}
        <Newsletter />

      </main>

      {/* Footer Section */}
      <Footer />

    </div>
  )
}

export default Home
