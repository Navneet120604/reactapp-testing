import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Features from './pages/Features'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <header className="navbar">
        <NavLink to="/" className="nav-logo">
          <span>ReactApp</span> Testing
        </NavLink>
        <nav>
          <ul className="nav-links">
            <li>
              <NavLink 
                to="/" 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/about" 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                About
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/features" 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                Features
              </NavLink>
            </li>
          </ul>
        </nav>
      </header>

      <main style={{ flexGrow: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/features" element={<Features />} />
        </Routes>
      </main>

      <footer style={{ padding: '20px', borderTop: '1px solid var(--border)', fontSize: '14px', opacity: 0.7 }}>
        <p>&copy; {new Date().getFullYear()} ReactApp Testing. Built with React &amp; Vite.</p>
      </footer>
    </BrowserRouter>
  )
}

export default App
