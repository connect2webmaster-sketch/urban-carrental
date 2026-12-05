
import carsHero from '../assets/cars-hero.png'

function CarsHero() {
  return (
    <section
      className="cars-hero"
      style={{
        backgroundImage: `url(${carsHero})`,
      }}
    >
      <div className="cars-hero-content">
        <span className="cars-hero-label">OUR CAR RENTAL</span>

        <h1>Types of Cars We Provide</h1>

        <p>
          Choose from a wide range of vehicles for your next journey.
          Find the perfect car that matches your travel needs.
        </p>
      </div>
    </section>
  )
}

export default CarsHero
