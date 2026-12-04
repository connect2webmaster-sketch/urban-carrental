
import howItWorksImage from '../assets/how-it-works.png'
import {
  Search,
  CalendarDays,
  CreditCard,
  CarFront,
  ArrowRight
} from 'lucide-react'

const steps = [
  {
    number: '1',
    icon: Search,
    title: 'Choose a Car',
    description: 'Browse our wide selection of vehicles.',
  },
  {
    number: '2',
    icon: CalendarDays,
    title: 'Select Dates',
    description: 'Pick your rental period.',
  },
  {
    number: '3',
    icon: CreditCard,
    title: 'Confirm Booking',
    description: 'Secure your booking in minutes.',
  },
  {
    number: '4',
    icon: CarFront,
    title: 'Hit the Road',
    description: 'Enjoy your ride!',
  },
]

function HowItWorks() {
  return (
    <section className="how-it-works-section">

      <div className="how-it-works-content">

        <div className="how-it-works-heading">
          <p className="how-it-works-label">
            <span></span>
            How It Works
          </p>

          <h2>
            Rent a Car in 4 Simple Steps
          </h2>
        </div>

        <div className="how-it-works-steps">

          {steps.map((step, index) => {
            const Icon = step.icon

            return (
              <div className="how-step-wrapper" key={step.number}>

                <div className="how-step">

                  <div className="step-icon-wrapper">
                    <span className="step-number">
                      {step.number}
                    </span>

                    <div className="step-icon">
                      <Icon size={34} strokeWidth={2.2} />
                    </div>
                  </div>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>

                </div>

                {index !== steps.length - 1 && (
                  <div className="step-arrow">
                    <ArrowRight size={27} strokeWidth={1.8} />
                  </div>
                )}

              </div>
            )
          })}

        </div>
      </div>

      <div className="how-it-works-image">
        <img
          src={howItWorksImage}
          alt="Your journey, our priority"
        />
      </div>

    </section>
  )
}

export default HowItWorks
