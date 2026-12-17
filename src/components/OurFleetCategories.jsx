
import {
  Crown,
  CarFront,
  CheckCircle2,
  Phone,
  ArrowRight
} from 'lucide-react'



import luxurySedan from '../assets/luxury-sedan.png'
import suvCar from '../assets/suv-car.jpg'
import sportsCar from '../assets/sports-car.jpg'
import economyCar from '../assets/economy-car.png'

const phoneNumber = '+10000000000'

const fleetCategories = [
  {
    id: 1,
    title: 'Luxury Sedans',
    tagline: 'Ride in Elegance',
    icon: Crown,
    image: luxurySedan,
    imageAlt: 'Luxury black Mercedes sedan',
    models: [
      'Mercedes-Benz E-Class',
      'BMW 5 Series',
      'Audi A6',
      'and more...'
    ]
  },
  {
    id: 2,
    title: 'SUVs',
    tagline: 'Go Further in Comfort',
    icon: CarFront,
    image: suvCar,
    imageAlt: 'Luxury black SUV',
    models: [
      'Range Rover Sport',
      'Toyota Fortuner',
      'Land Cruiser Prado',
      'and more...'
    ]
  },
  {
    id: 3,
    title: 'Sports Cars',
    tagline: 'Feel the Thrill',
    icon: CarFront,
    image: sportsCar,
    imageAlt: 'Red luxury sports car',
    models: [
      'Ferrari 488',
      'Lamborghini Huracán',
      'Porsche 911',
      'and more...'
    ]
  },
  {
    id: 4,
    title: 'Economy Cars',
    tagline: 'Smart Choice. Great Value.',
    icon: CarFront,
    image: economyCar,
    imageAlt: 'White economy sedan',
    models: [
      'Toyota Corolla',
      'Honda Civic',
      'Hyundai Elantra',
      'and more...'
    ]
  }
]

function OurFleetCategories() {
  return (
    <section className="our-fleet-categories">
      <div className="our-fleet-categories-container">

        <div className="fleet-category-grid">

          {fleetCategories.map((category) => {
            const CategoryIcon = category.icon

            return (
              <article
                className="fleet-category-card"
                key={category.id}
              >

                {/* CARD HEADER */}
                <div className="fleet-category-header">

                  <div className="fleet-category-title">
                    <CategoryIcon className="fleet-category-icon" />

                    <h3>{category.title}</h3>
                  </div>

                  <div className="fleet-category-tagline">
                    <span></span>
                    <p>{category.tagline}</p>
                  </div>

                </div>

                {/* CARD BODY */}
                <div className="fleet-category-body">

                  {/* CAR IMAGE */}
                  <div className="fleet-category-image">
                    <img
                      src={category.image}
                      alt={category.imageAlt}
                    />
                  </div>

                  {/* CAR MODELS */}
                  <div className="fleet-category-info">

                    <ul className="fleet-category-models">
                      {category.models.map((model, index) => (
                        <li key={index}>
                          {index !== 3 ? (
                            <CheckCircle2 className="fleet-check-icon" />
                          ) : (
                            <CheckCircle2 className="fleet-check-icon fleet-check-simple" />
                          )}

                          <span>{model}</span>
                        </li>
                      ))}
                    </ul>

                    {/* BOOKING BUTTON */}
                    <a
                      href={`tel:${phoneNumber}`}
                      className="fleet-category-book-btn"
                    >
                      <Phone className="fleet-book-phone" />

                      <span className="fleet-book-text">
                        <strong>BOOK YOUR CAR</strong>
                        <small>Call Now: +1 (000) XXX-XXXX</small>
                      </span>

                      <ArrowRight className="fleet-book-arrow" />
                    </a>

                  </div>

                </div>

              </article>
            )
          })}

        </div>

      </div>
    </section>
  )
}

export default OurFleetCategories
