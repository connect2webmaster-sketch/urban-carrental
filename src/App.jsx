
import './App.css'

import Header from './components/Header'
import heroBanner from './assets/hero-banner.png'
import CarCategories from './components/CarCategories'
import WhyChoose from './components/WhyChoose'
import HowItWorks from './components/HowItWorks'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'

function App() {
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

        {/* Booking Section */}
        <section className="booking-section" id="booking">

          <div className="booking-box">

            <div className="booking-field">
              <label>Pickup Location</label>
              <input
                type="text"
                placeholder="Enter your city"
              />
            </div>

            <div className="booking-field">
              <label>Pickup Date</label>
              <input type="date" />
            </div>

            <div className="booking-field">
              <label>Drop-off Date</label>
              <input type="date" />
            </div>

            <div className="booking-field">
              <label>Car Category</label>

              <select defaultValue="">
                <option value="" disabled>
                  Select Category
                </option>
                <option value="sedan">Sedan</option>
                <option value="suv">SUV</option>
                <option value="luxury">Luxury</option>
                <option value="sports">Sports</option>
              </select>
            </div>

            <button className="search-btn">
              Search Cars
            </button>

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

export default App
