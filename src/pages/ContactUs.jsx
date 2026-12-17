
import Header from '../components/Header'
import Footer from '../components/Footer'
import ContactUsHero from '../components/ContactUsHero'
import ContactDetailsSection from '../components/ContactDetailsSection'
import ContactTrustBar from '../components/ContactTrustBar'
import BookYourCarCTA from '../components/BookYourCarCTA'

function ContactUs() {
  return (
    <div className="website contact-us-page">

      <Header />

      <main>
        <ContactUsHero />
        <ContactDetailsSection />
<ContactTrustBar />
<BookYourCarCTA />
      </main>

      <Footer />

    </div>
  )
}

export default ContactUs
