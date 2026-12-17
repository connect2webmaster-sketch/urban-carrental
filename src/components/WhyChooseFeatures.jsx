
import {
  ShieldCheck,
  Headset,
  Gem,
  Tag,
  Handshake,
  Smile,
} from 'lucide-react'

const features = [
  {
    icon: ShieldCheck,
    title: 'Well-Maintained Vehicles',
    description:
      'Our fleet is regularly serviced and maintained for a safe and smooth ride.',
  },
  {
    icon: Headset,
    title: '24/7 Roadside Support',
    description:
      'Need help? We’re just a call away, anytime, anywhere.',
  },
  {
    icon: Gem,
    title: 'Clean & Comfortable Cars',
    description:
      'Travel in comfort with our spotless and premium vehicles.',
  },
  {
    icon: Tag,
    title: 'Transparent Pricing',
    description:
      'No hidden charges. Get clear and honest pricing upfront.',
  },
  {
    icon: Handshake,
    title: 'Easy Booking Process',
    description:
      'Book your car quickly with our simple and hassle-free process.',
  },
  {
    icon: Smile,
    title: 'Affordable Rental Plans',
    description:
      'Premium experience at competitive rates.',
  },
]

function WhyChooseFeatures() {
  return (
    <section className="why-features-section">
      <div className="why-features-container">
        {features.map((feature, index) => {
          const Icon = feature.icon

          return (
            <div className="why-feature-card" key={index}>
              <div className="why-feature-icon">
                <Icon size={48} strokeWidth={2.2} />
              </div>

              <div className="why-feature-content">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default WhyChooseFeatures
