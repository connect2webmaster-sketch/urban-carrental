
import Header from '../components/Header'
import Footer from '../components/Footer'
import AboutHero from '../components/AboutHero'
import AboutWhoWeAre from '../components/AboutWhoWeAre'
import AboutMissionVision from '../components/AboutMissionVision'
import AboutWhyChooseUs from '../components/AboutWhyChooseUs'
import AboutOurJourney from '../components/AboutOurJourney'
import ReadyToHitRoad from '../components/ReadyToHitRoad'

function About() {
  return (
    <div className="website">
      <Header />

      <main>
        <AboutHero />
        <AboutWhoWeAre />
        <AboutMissionVision />
        <AboutWhyChooseUs />
        <AboutOurJourney />
        <ReadyToHitRoad />
      </main>

      <Footer />
    </div>
  )
}

export default About
