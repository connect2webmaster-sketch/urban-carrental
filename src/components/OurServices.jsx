


import selfDriveImage from '../assets/self-drive.png'
import chauffeurImage from '../assets/chauffeur-drive.png'
import corporateImage from '../assets/corporate-mobility.png'

const services = [
  {
    id: 1,
    title: 'Self Drive',
    description: 'Drive at your own pace',
    icon: '◎',
    image: selfDriveImage,
    link: '#booking',
  },
  {
    id: 2,
    title: 'Chauffeur Drive',
    description: 'Travel in style',
    icon: '♙',
    image: chauffeurImage,
    link: '#booking',
  },
  {
    id: 3,
    title: 'Corporate Mobility',
    description: 'Fuel Your Business Travel',
    icon: '▰',
    image: corporateImage,
    link: '#booking',
  },
]

function OurServices() {
  return (
    <section className="our-services" id="services">

      <div className="services-container">

        {/* Section Heading */}
        <div className="services-heading">

          <div className="services-label">
            <span></span>
            <strong>OUR SERVICES</strong>
            <span></span>
          </div>

          <h2>
            Flexible Services for Your Travel Needs
          </h2>

        </div>

        {/* Service Cards */}
        <div className="services-grid">

          {services.map((service) => (
            <a
              href={service.link}
              className="service-card"
              key={service.id}
              style={{
                backgroundImage: `url(${service.image})`,
              }}
            >

              {/* Dark Overlay */}
              <div className="service-card-overlay"></div>

              {/* Card Content */}
              <div className="service-card-content">

                <div className="service-icon">
                  {service.icon}
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

              </div>

              {/* Explore Link */}
              <div className="service-explore">
                <span>Explore</span>
                <span className="service-arrow">➜</span>
              </div>

            </a>
          ))}

        </div>

      </div>

    </section>
  )
}

export default OurServices
