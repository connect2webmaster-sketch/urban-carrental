
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../assets/header.png'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">

      <div className="header-container navbar-content">

        {/* Logo */}
        <NavLink
          to="/"
          className="brand-logo"
          onClick={closeMenu}
        >
          <img
            src={logo}
            alt="Urban Car Rental"
          />
        </NavLink>

        {/* Navigation Menu */}
        <nav className={`nav-links ${menuOpen ? 'menu-open' : ''}`}>

          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/about" onClick={closeMenu}>
            About Us
          </NavLink>

          <NavLink to="/our-fleet" onClick={closeMenu}>
            Our Fleet
          </NavLink>

          <NavLink to="/why-choose" onClick={closeMenu}>
            Why Choose Us
          </NavLink>

          <NavLink to="/contact-us" onClick={closeMenu}>
            Contact Us
          </NavLink>

        </nav>

        {/* Booking Button */}
        <a
          href="tel:+18668823446"
          className="header-book-btn"
        >

          <span className="booking-phone-icon">
            ☎
          </span>

          <span className="booking-text">
            <strong>BOOK YOUR CAR</strong>
            <small>
              Call Now: +1 (866) 882-3446
            </small>
          </span>

        </a>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          className={`menu-toggle ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>

    </header>
  )
}

export default Header
