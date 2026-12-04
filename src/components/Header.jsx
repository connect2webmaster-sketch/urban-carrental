
import logo from '../assets/logo.png'

function Header() {
  return (
    <header className="site-header">

      {/* Top Contact Bar */}
      <div className="topbar">
        <div className="header-container topbar-content">
          <a href="tel:+18668823446">
            ☎ &nbsp; +1 (866) 882-3446
          </a>

          <div>🎧 &nbsp; 24/7 Support</div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="navbar">
        <div className="header-container navbar-content">

          {/* Logo Image */}
          <a href="/" className="brand-logo">
            <img src={logo} alt="Urban CarRental" />
          </a>

          {/* Menu */}
          <nav className="nav-links">
            <a className="active" href="/">Home</a>
            <a href="#cars">Cars</a>
            <a href="#about">About</a>
            <a href="#reviews">Reviews</a>
            <a href="#faq">FAQ</a>
          </nav>

          {/* Booking Button */}
          <a href="#booking" className="header-book-btn">
            Book a Car <span>→</span>
          </a>

        </div>
      </div>

    </header>
  )
}

export default Header
