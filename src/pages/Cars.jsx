
import Header from '../components/Header'
import Footer from '../components/Footer'
import CarsHero from '../components/CarsHero'
import CarsCategoriesQuote from '../components/CarsCategoriesQuote'

function Cars() {
  return (
    <div className="website">
      <Header />

      <main>
        <CarsHero />
        <CarsCategoriesQuote />
      </main>

      <Footer />
    </div>
  )
}

export default Cars
