import Header from '../components/Header'
import Footer from '../components/Footer'
import BookingProcessHero from '../components/BookingProcessHero'
import BookingProcessContent from '../components/BookingProcessContent'

function BookingProcess() {
  return (
    <div className="website">
      <Header />

      <main>
        <BookingProcessHero />
        <BookingProcessContent />
      </main>

      <Footer />
    </div>
  )
}

export default BookingProcess