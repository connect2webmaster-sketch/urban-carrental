
import {
  ShieldCheck,
  Headset,
  Gem,
  Handshake,
  Phone,
  ArrowRight
} from 'lucide-react'

function WhyChooseOurFleet() {

  const features = [
    {
      id: 1,
      icon: ShieldCheck,
      title: <>Well-Maintained<br />Vehicles</>,
    },
    {
      id: 2,
      icon: Headset,
      title: <>24/7<br />Roadside Support</>,
    },
    {
      id: 3,
      icon: Gem,
      title: <>Clean &amp;<br />Comfortable Cars</>,
    },
    {
      id: 4,
      icon: Handshake,
      title: <>Affordable<br />Rental Plans</>,
    }
  ]

  return (
    <section className="why-fleet-section">

      <div className="why-fleet-container">

        {/* LEFT CONTENT */}

        <div className="why-fleet-content">

          <div className="why-fleet-label">
            <span>WHY CHOOSE OUR FLEET</span>
            <i></i>
          </div>

          <h2>
            Premium Quality.
            <br />
            Complete Peace of Mind.
          </h2>

          <p>
            Our fleet is carefully maintained and regularly serviced
            to ensure a safe, smooth and enjoyable ride.
          </p>

          {/* BOOKING BUTTON */}

          <a
            href="tel:+10000000000"
            className="why-fleet-book-btn"
          >
            <Phone className="why-fleet-phone" />

            <span className="why-fleet-btn-text">
              <strong>BOOK YOUR CAR</strong>
              <small>Call Now: +1 (000) XXX-XXXX</small>
            </span>

            <ArrowRight className="why-fleet-arrow" />
          </a>

        </div>

        {/* RIGHT FEATURES */}

        <div className="why-fleet-features">

          {features.map((feature) => {
            const FeatureIcon = feature.icon

            return (
              <div
                className="why-fleet-feature"
                key={feature.id}
              >

                <FeatureIcon className="why-fleet-feature-icon" />

                <h3>{feature.title}</h3>

              </div>
            )
          })}

        </div>

      </div>

    </section>
  )
}

export default WhyChooseOurFleet
