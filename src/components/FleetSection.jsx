
import luxurySedan from '../assets/luxury-sedan.png'
import suv from '../assets/suv.png'
import sportsCar from '../assets/sports-car.png'
import economyCar from '../assets/economy-car.png'

const fleetData = [
  {
    title: "Luxury Sedans",
    subtitle: "Ride in Elegance",
    image: luxurySedan,
    link: "/fleet?category=luxury-sedans"
  },
  {
    title: "SUVs",
    subtitle: "Go Further in Comfort",
    image: suv,
    link: "/fleet?category=suvs"
  },
  {
    title: "Sports Cars",
    subtitle: "Feel the Thrill",
    image: sportsCar,
    link: "/fleet?category=sports-cars"
  },
  {
    title: "Economy Cars",
    subtitle: "Smart Choice. Great Value.",
    image: economyCar,
    link: "/fleet?category=economy-cars"
  }
]

function FleetSection() {
  return (
    <section className="fleet-section">
      <div className="fleet-container">

        {/* Section Header */}
        <div className="fleet-header">
          <div className="fleet-heading">
            <div className="fleet-label">
              <span>DISCOVER OUR FLEET</span>
              <i></i>
            </div>

            <h2>Premium Cars for Every Journey</h2>
          </div>

          <a href="/fleet" className="fleet-view-all">
            View All Vehicles
            <span>→</span>
          </a>
        </div>

        {/* Fleet Cards */}
        <div className="fleet-grid">
          {fleetData.map((car, index) => (
            <div className="fleet-card" key={index}>
              <a href={car.link} className="fleet-card-link">

                <div className="fleet-image">
                  <img
                    src={car.image}
                    alt={car.title}
                    loading="lazy"
                  />
                </div>

                <div className="fleet-card-bottom">
                  <div className="fleet-card-info">
                    <h3>{car.title}</h3>
                    <p>{car.subtitle}</p>
                  </div>

                  <span className="fleet-arrow">→</span>
                </div>

              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default FleetSection
