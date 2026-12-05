
import economyImage from '../assets/economy.png'
import electricImage from '../assets/Electric.png'
import luxuryImage from '../assets/luxury.png'
import sedanImage from '../assets/sedan.png'
import suvImage from '../assets/suv.png'
import carsTrustImage from '../assets/cars.trust.png'

const categories = [
  { name: 'Economy Cars', image: economyImage },
  { name: 'Sedan Cars', image: sedanImage },
  { name: 'SUV Cars', image: suvImage },
  { name: 'Luxury Cars', image: luxuryImage },
  { name: 'Electric Cars', image: electricImage },
]

function CarsCategoriesQuote() {
  return (
    <section className="cars-category-section">

      <div className="cars-category-layout">

        {/* Car Categories */}
        <div className="categories-area">

          <div className="categories-heading">
            <div>
              <span className="section-label">Car Categories</span>
              <h2>Find Your Perfect Ride</h2>
            </div>

            <p>
              From economy to luxury, we have the right car
              for every journey.
            </p>
          </div>

          <div className="categories-grid">
            {categories.map((car) => (
              <div className="category-card" key={car.name}>
                <img src={car.image} alt={car.name} />
                <h3>{car.name}</h3>
              </div>
            ))}
          </div>

        </div>

        {/* Rental Quote Form */}
        <div className="rental-quote-card">

          <div className="quote-heading">
            <span className="quote-car-icon">🚘</span>

            <div>
              <h2>Get a Rental Quote</h2>
              <p>Fill in the details below</p>
            </div>
          </div>

          <form
            className="quote-form"
            onSubmit={(event) => event.preventDefault()}
          >

            <input
              type="text"
              placeholder="📍 Pickup Location"
              required
            />

            <input
              type="text"
              placeholder="📍 Drop-off Location"
              required
            />

            <input
              type="date"
              aria-label="Pickup Date"
              required
            />

            <input
              type="date"
              aria-label="Drop-off Date"
              required
            />

            <select defaultValue="" required>
              <option value="" disabled>🚘 Car Type</option>
              <option>Economy</option>
              <option>Sedan</option>
              <option>SUV</option>
              <option>Luxury</option>
              <option>Electric</option>
            </select>

            <select defaultValue="" required>
              <option value="" disabled>👤 Travellers</option>
              <option>1 Traveller</option>
              <option>2 Travellers</option>
              <option>3 Travellers</option>
              <option>4 Travellers</option>
              <option>5+ Travellers</option>
            </select>

            <input
              type="text"
              placeholder="👤 Your Name"
              required
            />

            <input
              type="email"
              placeholder="✉ Email Address"
              required
            />

            <input
              type="tel"
              placeholder="☎ Phone Number"
              required
            />

            <button type="submit">
              Get a Quote <span>→</span>
            </button>

          </form>

        </div>

      </div>

      
<div
  className="cars-stats-banner"
  style={{
    backgroundImage: `
      linear-gradient(
        90deg,
        rgba(234, 243, 255, 0.08) 0%,
        rgba(234, 243, 255, 0.72) 38%,
        rgba(234, 243, 255, 0.92) 100%
      ),
      url(${carsTrustImage})
    `,
  }}
>

  <div className="stats-item">
    <span>🚘</span>
    <h3>10,000+</h3>
    <p>Cars Available</p>
  </div>

  <div className="stats-item">
    <span>🛡</span>
    <h3>Top Rental</h3>
    <p>Brands</p>
  </div>

  <div className="stats-item">
    <span>📍</span>
    <h3>Wide Coverage</h3>
    <p>Across USA</p>
  </div>

  <div className="stats-item">
    <span>🎧</span>
    <h3>24/7 Booking</h3>
    <p>Assistance</p>
  </div>

</div>


    </section>
  )
}

export default CarsCategoriesQuote
