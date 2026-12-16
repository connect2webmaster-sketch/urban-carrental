
import { Routes, Route, Link } from 'react-router-dom'

// Pages
import Home from './pages/Home'
import About from './pages/About'
import Fleet from './pages/Fleet'

import Contact from './pages/Contact'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'

function App() {
  return (
    <Routes>

      {/* Home Page */}
      <Route path="/" element={<Home />} />

      {/* About Page */}
      <Route path="/about" element={<About />} />

      {/* Fleet Page */}
      <Route path="/fleet" element={<Fleet />} />

      

      {/* Contact Page */}
      <Route path="/contact" element={<Contact />} />

      {/* Legal Pages */}
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />

      {/* 404 - Page Not Found */}
      <Route
        path="*"
        element={
          <div className="not-found-page">

            <h1>404</h1>

            <h2>Page Not Found</h2>

            <p>
              Sorry, the page you are looking for
              doesn't exist or has been moved.
            </p>

            <Link to="/" className="not-found-btn">
              Back to Home →
            </Link>

          </div>
        }
      />

    </Routes>
  )
}

export default App
