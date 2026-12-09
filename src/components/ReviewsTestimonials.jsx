const testimonials = [
  {
    name: 'Michael Johnson',
    location: 'New York, NY',
    review: 'Excellent service! The booking process was super easy and the car was in perfect condition.',
    photo: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    name: 'Sarah Miller',
    location: 'Los Angeles, CA',
    review: 'Affordable rates and outstanding customer support. Highly recommended!',
    photo: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    name: 'David Wilson',
    location: 'Chicago, IL',
    review: 'Great experience! Smooth pickup, clean car and hassle-free return. Will book again!',
    photo: 'https://randomuser.me/api/portraits/men/46.jpg',
  },
  {
    name: 'Emily Davis',
    location: 'Miami, FL',
    review: 'Best car rental service in the city. Easy booking and excellent support team.',
    photo: 'https://randomuser.me/api/portraits/women/68.jpg',
  },
  {
    name: 'James Anderson',
    location: 'Dallas, TX',
    review: 'Very professional service with competitive prices. Thumbs up!',
    photo: 'https://randomuser.me/api/portraits/men/52.jpg',
  },
  {
    name: 'Jessica Brown',
    location: 'San Francisco, CA',
    review: 'Perfect for our family trip! Spacious car and smooth rental process.',
    photo: 'https://randomuser.me/api/portraits/women/65.jpg',
  },
]

function ReviewsTestimonials() {
  return (
    <section className="reviews-testimonials-section">

      <div className="testimonials-heading">
        <h2>What Our Customers Say</h2>
        <p>
          Discover why thousands choose Urban CarRental for their travel needs.
        </p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((item) => (
          <div className="testimonial-card" key={item.name}>

            <div className="testimonial-photo">
              <img src={item.photo} alt={item.name} />
            </div>

            <div className="testimonial-content">
              <div className="testimonial-stars">★★★★★</div>
              <span className="testimonial-quote">”</span>

              <p className="testimonial-review">
                “{item.review}”
              </p>

              <div className="testimonial-customer">
                <h3>{item.name}</h3>
                <p>{item.location}</p>
              </div>
            </div>

            <div className="google-review-icon" aria-label="Google">
              <span>G</span>
            </div>

          </div>
        ))}
      </div>

    </section>
  )
}

export default ReviewsTestimonials