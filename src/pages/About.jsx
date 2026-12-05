
import Header from '../components/Header'
import Footer from '../components/Footer'
import AboutHero from '../components/AboutHero'
import AboutStory from '../components/AboutStory'
import AboutBenefits from '../components/AboutBenefits'
import AboutMission from '../components/AboutMission'

function About() {
  return (
    <div className="website">
      <Header />

      <main>
        <AboutHero />
<AboutStory />
<AboutBenefits />
<AboutMission />
      </main>

      <Footer />
    </div>
  )
}

export default About
