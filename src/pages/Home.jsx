
import '../App.css'

import Header from '../components/Header'
import Hero from '../components/Hero'
import FleetSection from '../components/FleetSection'
import WhyChooseBanner from '../components/WhyChooseBanner'
import OurServices from '../components/OurServices'

import ContactCTA from '../components/ContactCTA'

import Footer from '../components/Footer'

function Home() {
  return (
    <div className="website">

      {/* Header */}
      <Header />

      <main>

        {/* Hero Section */}
        <Hero />

        {/* Discover Our Fleet Section */}
        <FleetSection />

        {/* Why Choose Us Section */}
        <WhyChooseBanner />

        {/* Our Services Section */}
        <OurServices />

        

        {/* Contact CTA Section */}
        <ContactCTA />

        

      </main>

      {/* Footer */}
      <Footer />

    </div>
  )
}

export default Home
