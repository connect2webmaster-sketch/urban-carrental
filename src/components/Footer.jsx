
import logo from '../assets/footer.png'

function Footer() {
  return (
    <footer className="site-footer">

      <div className="footer-container">

        {/* Footer Top */}
        <div className="footer-main">

          {/* Logo */}
          <a href="/" className="footer-logo">
            <img src={logo} alt="Urban Car Rental" />
          </a>

          {/* Navigation */}
          <nav className="footer-links">
            <a href="/">Home</a>
            <a href="/about">About Us</a>
            <a href="/cars">Our Fleet</a>
            <a href="/why-choose-us">Why Choose Us</a>
            <a href="/#contact">Contact Us</a>
          </nav>

          {/* Social Icons */}
          <div className="footer-socials">

            <a href="#" aria-label="Facebook">
              <svg viewBox="0 0 24 24">
                <path d="M14 8h3V4h-3c-3.3 0-5 2-5 5v2H6v4h3v6h4v-6h3l1-4h-4V9c0-.7.3-1 1-1z" />
              </svg>
            </a>

            <a href="#" aria-label="Instagram">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>

            <a href="#" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24">
                <path d="M5 9v10M5 5v.1M10 19v-6c0-2 4-3 4 0v6M10 9v10M19 19v-6c0-5-5-5-5-2" />
              </svg>
            </a>

            <a href="#" aria-label="YouTube">
              <svg viewBox="0 0 24 24">
                <rect x="2" y="5" width="20" height="14" rx="4" />
                <path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none" />
              </svg>
            </a>

          </div>

        </div>

        {/* Golden Wave Separator */}
        <div className="footer-wave">
          <svg
            viewBox="0 0 1440 130"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 105 C220 105 350 35 570 25 C790 15 930 55 1090 85 C1230 112 1350 120 1440 125"
              fill="none"
              stroke="#E9B83F"
              strokeWidth="4"
            />
          </svg>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} Urban Car Rental.
            All Rights Reserved.
          </p>

          <p className="footer-credit">
  Digital Presence by -{' '}
  <a
    href="https://clickiconic.com"
    target="_blank"
    rel="noopener noreferrer"
  >
    <strong>ClickIconic Web Consultant</strong>
  </a>
</p>

          {/* Legal Links */}
          <div className="footer-legal-links">

            <a href="/privacy">Privacy Policy</a>
            <span>|</span>

            <a href="/terms">Terms & Conditions</a>
            <span>|</span>

            <a href="/refund-policy">Refund Policy</a>
            <span>|</span>

            <a href="/booking-process">Booking Process</a>
            <span>|</span>

            <a href="/disclaimer">Disclaimer</a>

          </div>

        </div>

      </div>

    </footer>
  )
}

export default Footer