export default function Home() {
  return (
    <main style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      flexDirection: 'column',
      fontFamily: 'Inter, Arial, sans-serif',
      background: '#f5f5f5'
    }}>
      {/* Logo */}
      <img src="/logo.png" alt="Site Logo" style={{ width: '120px', marginBottom: '20px' }} />

      {/* Headline */}
      <h1 style={{ fontSize: '2rem', marginBottom: '10px' }}>Welcome to King_s_Balin</h1>
      <p style={{ marginBottom: '30px', color: '#444' }}>
        Choose how you want to explore
      </p>

      {/* Buttons */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
        <a
          href="https://your-demo-domain.vercel.app"
          style={{
            padding: '12px 24px',
            borderRadius: '8px',
            background: '#0070f3',
            color: '#fff',
            textDecoration: 'none',
            fontWeight: 'bold'
          }}
        >
          Demo Site
        </a>

        <a
          href="https://your-live-domain.com"
          style={{
            padding: '12px 24px',
            borderRadius: '8px',
            background: '#10b981',
            color: '#fff',
            textDecoration: 'none',
            fontWeight: 'bold'
          }}
        >
          Live Site
        </a>
      </div>

      {/* Admin Link */}
      <a
        href="/login"
        style={{
          padding: '10px 20px',
          borderRadius: '8px',
          background: '#ef4444',
          color: '#fff',
          textDecoration: 'none',
          fontWeight: 'bold'
        }}
      >
        Login
      </a>
    </main>
  );
}
