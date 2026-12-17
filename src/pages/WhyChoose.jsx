
import Header from '../components/Header'
import Footer from '../components/Footer'
import WhyChooseHero from '../components/WhyChooseHero'
import WhyChooseFeatures from '../components/WhyChooseFeatures'
import TrustedPartnerBanner from '../components/TrustedPartnerBanner'
import BookYourCarCTA from '../components/BookYourCarCTA'

function WhyChoose() {
  return (
    <div className="website why-choose-page">

      <Header />

      <main>
        <WhyChooseHero />

        <WhyChooseFeatures />

        <TrustedPartnerBanner />

        <BookYourCarCTA />
      </main>

      <Footer />

    </div>
  )
}

export default WhyChoose
