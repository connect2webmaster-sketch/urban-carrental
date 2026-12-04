
function Footer() {
  return (
    <footer className="footer-section">

      <div className="footer-container">

        {/* Footer Top */}
        <div className="footer-top">

          {/* Logo */}
          <div className="footer-logo">

            <svg
              viewBox="0 0 200 75"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8 42C25 36 36 23 58 17C86 8 116 13 147 26"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
              />

              <path
                d="M8 43C20 43 29 40 40 33C50 26 61 24 77 24H115C132 24 144 33 153 42L165 45C171 47 175 51 175 56V59H159C156 49 148 45 140 45C131 45 124 50 122 59H57C54 49 47 45 39 45C30 45 23 50 21 59H8C4 59 2 55 4 51L8 43Z"
                stroke="white"
                strokeWidth="4"
                strokeLinejoin="round"
              />

              <circle cx="39" cy="59" r="7" fill="white"/>
              <circle cx="140" cy="59" r="7" fill="white"/>

            </svg>

            <div className="footer-brand-text">
              <h2>Urban</h2>
              <span>CarRental</span>
            </div>

          </div>

          {/* Navigation */}
          <nav className="footer-nav">
            <a href="/">Home</a>
            <span>|</span>
            <a href="#cars">Cars</a>
            <span>|</span>
            <a href="#about">About</a>
            <span>|</span>
            <a href="#faq">FAQ</a>
          </nav>

          {/* Contact Information */}
          <div className="footer-contact">

            <div className="footer-contact-item">

              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                width="20"
                height="20"
              >
                <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.56 3.58.56a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.56 3.58a1 1 0 01-.25 1.01l-2.19 2.2z"/>
              </svg>

              <a href="tel:+18668823446">
                +1 (866) 882-3446
              </a>

            </div>

            <div className="footer-contact-item">

              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                width="21"
                height="21"
              >
                <path d="M12 2C7.58 2 4 5.58 4 10c0 6 8 12 8 12s8-6 8-12c0-4.42-3.58-8-8-8zm0 11a3 3 0 110-6 3 3 0 010 6z"/>
              </svg>

              <span>
                1234 Travel Way, New York, NY 10001
              </span>

            </div>

          </div>

          {/* Social Media */}
          <div className="footer-social">

            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.09 4.39 23.07 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.03 1.79-4.72 4.53-4.72 1.31 0 2.68.24 2.68.24v2.96h-1.51c-1.49 0-1.95.93-1.95 1.88v2.3h3.32l-.53 3.49h-2.79V24C19.61 23.07 24 18.09 24 12.07z"/>
              </svg>
            </a>

            <a href="https://x.com/" target="_blank" rel="noreferrer" aria-label="X">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.41L5.57 22H2.44l7.25-8.29L1.8 2h6.4l4.43 6.77L18.9 2zm-1.1 18h1.73L7.28 3.89H5.42L17.8 20z"/>
              </svg>
            </a>

            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none"/>
              </svg>
            </a>

            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.5 6.2a3 3 0 00-2.1-2.12C19.55 3.57 12 3.57 12 3.57s-7.55 0-9.4.51A3 3 0 00.5 6.2 31.4 31.4 0 000 12a31.4 31.4 0 00.5 5.8 3 3 0 002.1 2.12c1.85.51 9.4.51 9.4.51s7.55 0 9.4-.51a3 3 0 002.1-2.12A31.4 31.4 0 0024 12a31.4 31.4 0 00-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/>
              </svg>
            </a>

          </div>

        </div>

       
{/* Footer Bottom */}
<div className="footer-bottom">

  <p>
    © 2025 Urban CarRental. All rights reserved.
  </p>

  <div className="footer-legal">
    <a href="/privacy-policy">Privacy Policy</a>
    <span>|</span>
    <a href="/terms">Terms & Conditions</a>
  </div>

</div>

{/* Digital Presence */}
<div className="footer-credit">
  Digital Presence By -
  <a
    href="https://clickiconic.com"
    target="_blank"
    rel="noopener noreferrer"
  >
    ClickIconic Web Consultant
  </a>
</div>


      </div>

    </footer>
  )
}

export default Footer
