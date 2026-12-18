
import Header from '../components/Header'
import Footer from '../components/Footer'
import DisclaimerHero from '../components/DisclaimerHero'
import DisclaimerContent from '../components/DisclaimerContent'

function Disclaimer() {
  return (
    <div className="website">
      <Header />

      <main>
        <DisclaimerHero />
        <DisclaimerContent />
      </main>

      <Footer />
    </div>
  )
}

export default Disclaimer
