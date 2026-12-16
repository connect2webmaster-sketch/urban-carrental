
import Header from '../components/Header'
import Footer from '../components/Footer'
import WhyChooseBanner from "../components/WhyChooseBanner";
import Newsletter from '../components/Newsletter'

function Fleet() {
  return (
    <div className="website">

      <Header />

      <main>

        {/* Fleet Hero Section */}
        <section className="fleet-page-hero">
          <div className="fleet-page-hero-content">

            <span>EXPLORE OUR VEHICLES</span>

            <h1>
              Find the Perfect Car
              <br />
              for Every Journey
            </h1>

            <p>
              Discover our wide range of premium, comfortable
              and reliable vehicles for every travel need.
            </p>

            <a href="#fleet-listing">
              Explore Our Fleet <span>→</span>
            </a>

          </div>
        </section>

        {/* Fleet Categories */}
        <section className="fleet-page-categories" id="fleet-listing">

          <div className="fleet-page-container">

            <div className="fleet-page-heading">
              <span>OUR VEHICLE COLLECTION</span>
              <h2>Choose Your Perfect Ride</h2>
              <p>
                From luxury sedans to spacious SUVs,
                find the right vehicle for your journey.
              </p>
            </div>

            {/* Vehicle Categories */}
            <div className="fleet-category-grid">

              <a href="/fleet?category=luxury-sedans">
                <h3>Luxury Sedans</h3>
                <p>Ride in Elegance</p>
                <span>Explore →</span>
              </a>

              <a href="/fleet?category=suvs">
                <h3>SUVs</h3>
                <p>Go Further in Comfort</p>
                <span>Explore →</span>
              </a>

              <a href="/fleet?category=sports-cars">
                <h3>Sports Cars</h3>
                <p>Feel the Thrill</p>
                <span>Explore →</span>
              </a>

              <a href="/fleet?category=economy-cars">
                <h3>Economy Cars</h3>
                <p>Smart Choice. Great Value.</p>
                <span>Explore →</span>
              </a>

            </div>

          </div>

        </section>

        {/* Why Choose Us */}
        <WhyChooseBanner />

        {/* Newsletter */}
        <Newsletter />

      </main>

      <Footer />

    </div>
  )
}

export default Fleet
