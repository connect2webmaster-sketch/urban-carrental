
import { Routes, Route, Link } from 'react-router-dom'
import ScrollToTop from './ScrollToTop'

// Pages
import Home from './pages/Home'
import About from './pages/About'
import OurFleet from './pages/OurFleet'
import Contact from './pages/ContactUs'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import Refund from './pages/Refund'
import WhyChoose from './pages/WhyChoose'
import BookingProcess from './pages/BookingProcess'
import Disclaimer from './pages/Disclaimer'

function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/our-fleet" element={<OurFleet />} />
        <Route path="/contact-us" element={<Contact />} />
        <Route path="/why-choose" element={<WhyChoose />} />

        {/* Legal Pages */}
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/refund-policy" element={<Refund />} />
        <Route path="/booking-process" element={<BookingProcess />} />
        <Route path="/disclaimer" element={<Disclaimer />} />

        {/* 404 Page */}
        <Route
          path="*"
          element={
            <div className="not-found-page">
              <h1>404</h1>
              <h2>Page Not Found</h2>
              <p>Sorry, the page you are looking for doesn't exist.</p>
              <Link to="/" className="not-found-btn">
                Back to Home →
              </Link>
            </div>
          }
        />
      </Routes>
    </>
  )
}

export default App
