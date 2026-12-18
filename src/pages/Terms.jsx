
import Header from '../components/Header'
import Footer from '../components/Footer'
import TermsHero from '../components/TermsHero'
import TermsContent from '../components/TermsContent'

function Terms() {
  return (
    <div className="website">
      <Header />

      <main>
        <TermsHero />
        <TermsContent />
      </main>

      <Footer />
    </div>
  )
}

export default Terms
