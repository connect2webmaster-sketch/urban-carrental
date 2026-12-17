
import { NavLink } from 'react-router-dom'
import logo from '../assets/header.png'

function Header() {
  return (
    <header className="site-header">

      <div className="header-container navbar-content">

        {/* Logo */}
        <NavLink to="/" className="brand-logo">
          <img
            src={logo}
            alt="Urban Car Rental"
          />
        </NavLink>

        {/* Navigation Menu */}
        <nav className="nav-links">

          <NavLink to="/" end>
            Home
          </NavLink>

          <NavLink to="/about">
            About Us
          </NavLink>

          <NavLink to="/our-fleet">
            Our Fleet
          </NavLink>

          <NavLink to="/services">
            Services
          </NavLink>

          <NavLink to="/why-choose">
            Why Choose Us
          </NavLink>

          <NavLink to="/contact-us">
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

      </div>

    </header>
  )
}

export default Header
