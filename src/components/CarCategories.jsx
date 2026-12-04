
import economy from '../assets/economy.png'
import luxury from '../assets/luxury.png'
import sedan from '../assets/sedan.png'
import suv from '../assets/suv.png'
import electric from '../assets/Electric.png'

const categories = [
  {
    name: 'Economy Cars',
    description: 'Budget-Friendly Rides',
    image: economy,
  },
  {
    name: 'SUVs',
    description: 'More Space, More Comfort',
    image: suv,
  },
  {
    name: 'Luxury Cars',
    description: 'Travel in Style',
    image: luxury,
  },
  {
    name: 'Sedans',
    description: 'Smooth & Reliable',
    image: sedan,
  },
  {
    name: 'Electric Cars',
    description: 'Drive a Greener Future',
    image: electric,
  },
]

function CarCategories() {
  return (
    <section className="categories-section" id="cars">

      <div className="categories-container">

        {/* Section Heading */}
        <div className="categories-heading">
          <div className="categories-label">
            <span></span>
            <p>Our Car Categories</p>
            <span></span>
          </div>

          <h2>Find the Perfect Ride for Your Journey</h2>
        </div>

        {/* Category Cards */}
        <div className="categories-grid">
          {categories.map((category) => (
            <div className="category-card" key={category.name}>

              <div className="category-image">
                <img src={category.image} alt={category.name} />
              </div>

              <h3>{category.name}</h3>

              <p>{category.description}</p>

              <a href="#booking">View Cars →</a>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default CarCategories
