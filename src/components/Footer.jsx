
import { Link } from 'react-router-dom'
import logo from '../assets/footer.png'

function Footer() {
  return (
    <footer className="site-footer">

      <div className="footer-container">

        {/* Footer Top */}
        <div className="footer-main">

          {/* Logo */}
          <Link to="/" className="footer-logo">
            <img
              src={logo}
              alt="Urban Car Rental"
            />
          </Link>

          {/* Navigation */}
          <nav className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/our-fleet">Our Fleet</Link>
            <Link to="/why-choose">Why Choose Us</Link>
            <Link to="/contact-us">Contact Us</Link>
          </nav>

          {/* Social Icons */}
          <div className="footer-socials">

            {/* Facebook */}
            <a href="#" aria-label="Facebook">
              <svg viewBox="0 0 24 24">
                <path d="M14 8h3V4h-3c-3.3 0-5 2-5 5v2H6v4h3v6h4v-6h3l1-4h-4V9c0-.7.3-1 1-1z" />
              </svg>
            </a>

            {/* Instagram */}
            <a href="#" aria-label="Instagram">
              <svg viewBox="0 0 24 24">
                <rect
                  x="3"
                  y="3"
                  width="18"
                  height="18"
                  rx="5"
                />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="17.5"
                  cy="6.5"
                  r="1"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </a>

            {/* LinkedIn */}
            <a href="#" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24">
                <path d="M5 9v10M5 5v.1M10 19v-6c0-2 4-3 4 0v6M10 9v10M19 19v-6c0-5-5-5-5-2" />
              </svg>
            </a>

            {/* YouTube */}
            <a href="#" aria-label="YouTube">
              <svg viewBox="0 0 24 24">
                <rect
                  x="2"
                  y="5"
                  width="20"
                  height="14"
                  rx="4"
                />
                <path
                  d="m10 9 5 3-5 3z"
                  fill="currentColor"
                  stroke="none"
                />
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
              d="
                M0 105
                C220 105 350 35 570 25
                C790 15 930 55 1090 85
                C1230 112 1350 120 1440 125
              "
              fill="none"
              stroke="#E9B83F"
              strokeWidth="4"
            />
          </svg>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">

          {/* Company Information */}
          <div className="footer-company-info">
            <p>
              urban-carrental.com is owned and operated by RESERVATION
              EXPERTS, LLC, a limited liability company registered in
              Kentucky, with its main office at 131 Continental Dr,
              Suit 305, Newark,19713. We are an independent car rental
              booking assistance and travel support platform. We are
              not a direct car rental provider, fleet owner, or official
              representative of any car rental company or travel brand,
              unless expressly stated. All third-party trademarks,
              logos, and names appearing on this website are the property
              of their respective owners and are used solely for
              descriptive and identification purposes. Submitting a
              request through this website does not guarantee vehicle
              availability, pricing, or booking confirmation. By using
              this website, you agree to our Terms and Conditions,
              Privacy Policy, and other applicable terms of service.
              For assistance or business inquiries, please use the
              contact information available on this website.
            </p>
          </div>

          {/* Copyright */}
          <p className="footer-copyright">
            © {new Date().getFullYear()} Urban Car Rental.
            All Rights Reserved.
          </p>

          {/* Website Credit */}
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

            <Link to="/privacy">
              Privacy Policy
            </Link>

            <span>|</span>

            <Link to="/terms">
              Terms & Conditions
            </Link>

            <span>|</span>

            <Link to="/refund-policy">
              Refund Policy
            </Link>

            <span>|</span>

            <Link to="/booking-process">
              Booking Process
            </Link>

            <span>|</span>

            <Link to="/disclaimer">
              Disclaimer
            </Link>

          </div>

        </div>

      </div>

    </footer>
  )
}

export default Footer
