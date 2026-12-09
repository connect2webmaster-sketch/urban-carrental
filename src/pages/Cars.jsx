
import Header from '../components/Header'
import Footer from '../components/Footer'
import CarsHero from '../components/CarsHero'
import CarsCategoriesQuote from '../components/CarsCategoriesQuote'
import WhyChooseUs from '../components/WhyChooseUs'
import BookingFaqNewsletter from '../components/BookingFaqNewsletter'

function Cars() {
  return (
    <div className="website">
      <Header />

      <main>
  <CarsHero />
  <CarsCategoriesQuote />
  <WhyChooseUs />
  <BookingFaqNewsletter />
</main>

      <Footer />
    </div>
  )
}

export default Cars
