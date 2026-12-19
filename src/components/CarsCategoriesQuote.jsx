
import economyImage from '../assets/economy.png'
import electricImage from '../assets/Electric.png'
import luxuryImage from '../assets/luxury.png'
import sedanImage from '../assets/sedan.png'
import suvImage from '../assets/suv.png'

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
      {/* Support and Statistics */}
      <div className="cars-support-stats">

        <div className="rental-support-card">
          <span className="support-label">24/7 RENTAL SUPPORT</span>

          <div className="support-icon">☎</div>

          <h2>Speak to a Rental Expert Now</h2>

          <p>Need help finding your perfect rental car?</p>

          <a href="tel:+18884014151" className="support-phone">
            +1-888-401-4151
          </a>

          <a href="tel:+18884014151" className="support-call-button">
            Call Now <span>→</span>
          </a>
        </div>

        <div className="cars-stats-grid">

          <div className="stats-item">
            <span>🚘</span>
            <h3>5000+</h3>
            <p>Cars Available</p>
          </div>

          <div className="stats-item">
            <span>◇</span>
            <h3>Multiple</h3>
            <p>Rental Brands</p>
          </div>

          <div className="stats-item">
            <span>◎</span>
            <h3>USA & CAN</h3>
            <p>Wide Coverage</p>
          </div>

          <div className="stats-item">
            <span>🎧</span>
            <h3>Dedicated</h3>
            <p>Booking Assistance</p>
          </div>

        </div>

      </div>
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

      

    </section>
    
  )
}

export default CarsCategoriesQuote
