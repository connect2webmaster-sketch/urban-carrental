


function Newsletter() {
  const handleSubscribe = (e) => {
    e.preventDefault()

    const formData = new FormData(e.currentTarget)
    const email = formData.get('email')

    if (email) {
      alert('Thank you for subscribing!')
      e.currentTarget.reset()
    }
  }

  return (
    <section className="newsletter-section">

      <div className="newsletter-container">

        {/* Left Content */}

        <div className="newsletter-content">

          <div className="newsletter-icon">
            <svg
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="5"
                y="12"
                width="54"
                height="40"
                rx="5"
                fill="#FF9800"
              />

              <path
                d="M7 16L32 36L57 16"
                stroke="#082653"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <path
                d="M7 49L23 33M57 49L41 33"
                stroke="#082653"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="newsletter-text">
            <h2>Stay Updated!</h2>

            <p>
              Get the latest deals and offers.
            </p>
          </div>

        </div>

        {/* Subscribe Form */}

        <form
          className="newsletter-form"
          onSubmit={handleSubscribe}
        >

          <input
            type="email"
            name="email"
            placeholder="Enter your email address"
            aria-label="Enter your email address"
            required
          />

          <button type="submit">
            Subscribe

            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 12H19M12 5L19 12L12 19"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

          </button>

        </form>

      </div>

    </section>
  )
}

export default Newsletter
