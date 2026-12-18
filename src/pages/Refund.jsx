import Header from '../components/Header'
import Footer from '../components/Footer'
import RefundHero from '../components/RefundHero'
import RefundContent from '../components/RefundContent'

function Refund() {
  return (
    <div className="website">
      <Header />

      <main>
        <RefundHero />
        <RefundContent />
      </main>

      <Footer />
    </div>
  )
}

export default Refund