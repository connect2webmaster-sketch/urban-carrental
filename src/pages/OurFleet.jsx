import Header from '../components/Header'
import Footer from '../components/Footer'
import OurFleetHero from '../components/OurFleetHero'
import OurFleetCategories from '../components/OurFleetCategories'
import WhyChooseOurFleet from '../components/WhyChooseOurFleet'
import ReadyToHitRoad from '../components/ReadyToHitRoad'

function OurFleet() {
  return (
    <div className="website">
      <Header />

      <main>
        <OurFleetHero />
        <OurFleetCategories />
        <WhyChooseOurFleet />
        <ReadyToHitRoad />
      </main>

      <Footer />
    </div>
  )
}

export default OurFleet