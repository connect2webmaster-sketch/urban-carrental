
import Header from '../components/Header'
import Footer from '../components/Footer'
import ContactHero from '../components/ContactHero'
import ContactInfo from '../components/ContactInfo'
import ContactFormCta from '../components/ContactFormCta'

function Contact() {
  return (
    <div className="website">
      <Header />

      <main>
  <ContactHero />
  <ContactInfo />
  <ContactFormCta />
</main>

      <Footer />
    </div>
  )
}

export default Contact
