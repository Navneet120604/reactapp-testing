import { useState } from 'react'
import reactLogo from '../assets/react.svg'
import viteLogo from '../assets/vite.svg'
import heroImg from '../assets/hero.png'

export default function Home() {
  const [count, setCount] = useState(0)

  return (
    <div className="page-container" style={{ textAlign: 'center' }}>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
        <div style={{ marginTop: '20px', padding: '15px', border: '1px dashed var(--accent)', borderRadius: '8px', background: 'var(--accent-bg)' }}>
          <p style={{ margin: '0 0 5px 0', fontSize: '0.9em', opacity: 0.8 }}>Value from .env:</p>
          <code style={{ color: 'var(--accent)', fontWeight: 'bold' }}>{import.meta.env.VITE_TEST_VALUE || 'Not Found'}</code>
        </div>
      </section>
    </div>
  )
}
