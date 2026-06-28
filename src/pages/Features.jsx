export default function Features() {
  const featureList = [
    {
      title: "React Router Navigation",
      desc: "Declarative, client-side routing with browser history support.",
      icon: "⚡"
    },
    {
      title: "Secure Env Config",
      desc: "Keeps secret tokens hidden using Vite's env capabilities and .gitignore.",
      icon: "🔒"
    },
    {
      title: "Modern Styling System",
      desc: "Custom CSS variables supporting light and dark preferences out-of-the-box.",
      icon: "🎨"
    }
  ]

  return (
    <div className="page-container">
      <h2>App Features</h2>
      <p style={{ fontSize: '18px', marginTop: '16px', marginBottom: '24px' }}>
        Here is a breakdown of the core technologies and features integrated into this build:
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {featureList.map((item, idx) => (
          <div key={idx} className="card" style={{ marginTop: '0', display: 'flex', gap: '20px', alignItems: 'center' }}>
            <div style={{ fontSize: '32px', padding: '10px', background: 'var(--accent-bg)', borderRadius: '10px' }}>
              {item.icon}
            </div>
            <div>
              <h3 style={{ margin: '0 0 5px 0' }}>{item.title}</h3>
              <p style={{ fontSize: '15px', opacity: 0.8 }}>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
