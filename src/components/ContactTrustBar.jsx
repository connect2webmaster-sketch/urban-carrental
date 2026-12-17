
import {
  ShieldCheck,
  Headset,
  Gem,
  Handshake
} from 'lucide-react'



function ContactTrustBar() {
  const features = [
    {
      icon: ShieldCheck,
      title: <>Safe &amp;<br />Reliable</>,
    },
    {
      icon: Headset,
      title: <>24/7<br />Support</>,
    },
    {
      icon: Gem,
      title: <>Premium<br />Fleet</>,
    },
    {
      icon: Handshake,
      title: <>Customer<br />Focused</>,
    },
  ]

  return (
    <section className="contact-trust-bar">
      <div className="contact-trust-container">

        {features.map((feature, index) => {
          const Icon = feature.icon

          return (
            <div className="contact-trust-item" key={index}>
              <div className="contact-trust-icon">
                <Icon />
              </div>

              <h3>{feature.title}</h3>
            </div>
          )
        })}

      </div>
    </section>
  )
}

export default ContactTrustBar
