
import Header from '../components/Header'
import Footer from '../components/Footer'
import AboutHero from '../components/AboutHero'
import AboutWhoWeAre from '../components/AboutWhoWeAre'

function About() {
  return (
    <div className="website">
      <Header />

      <main>
        <AboutHero />
         <AboutWhoWeAre />
      </main>

      <Footer />
    </div>
  )
}

export default About
