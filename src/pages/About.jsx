export default function About() {
  return (
    <div className="page-container">
      <h2>About This Project</h2>
      <p style={{ fontSize: '18px', lineHeight: '1.6', marginTop: '16px' }}>
        Welcome to the React Router test application! This application showcases how to configure clean, robust routing using 
        <code>react-router-dom</code> in a modern Vite React application.
      </p>

      <div className="card">
        <h3>Key Features</h3>
        <ul style={{ paddingLeft: '20px', lineHeight: '1.8' }}>
          <li>Integrated React Router v7 for seamless single-page app navigation.</li>
          <li>Protected local credentials with dynamically loaded <code>.env</code> file.</li>
          <li>Glassmorphic premium dark-mode ready user interface design.</li>
          <li>Completely responsive layout designed for all modern devices.</li>
        </ul>
      </div>

      <div className="card" style={{ marginTop: '20px' }}>
        <h3>Why Environment Variables?</h3>
        <p style={{ fontSize: '16px', opacity: 0.9 }}>
          Storing sensitive information like API keys, database credentials, and development configurations in <code>.env</code> files
          ensures they remain local to the environment and are never checked into public version control systems like GitHub.
        </p>
      </div>
    </div>
  )
}
