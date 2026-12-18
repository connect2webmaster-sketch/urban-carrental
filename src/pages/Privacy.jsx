
import Header from '../components/Header'
import Footer from '../components/Footer'
import PrivacyHero from '../components/PrivacyHero'
import PrivacyContent from '../components/PrivacyContent'

function Privacy() {
  return (
    <div className="website">
      <Header />

      <main>
        <PrivacyHero />
        <PrivacyContent />
      </main>

      <Footer />
    </div>
  )
}

export default Privacy
