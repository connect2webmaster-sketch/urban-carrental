import Header from '../components/Header'
import Footer from '../components/Footer'
import ReviewsHero from '../components/ReviewsHero'
import ReviewsStats from '../components/ReviewsStats'
import ReviewsTestimonials from '../components/ReviewsTestimonials'
import ReviewsTrustCta from '../components/ReviewsTrustCta'

function Reviews() {
  return (
    <div className="website">
      <Header />

      <main>
  <ReviewsHero />
  <ReviewsStats />
  <ReviewsTestimonials />
   <ReviewsTrustCta />
</main>

      <Footer />
    </div>
  )
}

export default Reviews