
import reviewsHeroImage from '../assets/cars-hero.png'

function ReviewsHero() {
  return (
    <section
      className="reviews-hero"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(4, 27, 58, 0.95) 0%, rgba(4, 27, 58, 0.65) 48%, rgba(4, 27, 58, 0.05) 100%), url(${reviewsHeroImage})`,
      }}
    >
      <div className="reviews-hero-content">

        <h1>
          Our Customers <span>Love Us!</span>
        </h1>

        <h2>Real Reviews. Real Experiences.</h2>

        <div className="reviews-hero-line"></div>

      </div>
    </section>
  )
}

export default ReviewsHero
