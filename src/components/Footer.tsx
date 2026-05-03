export default function Footer() {
  const socials = ['Facebook', 'Instagram', 'Twitter', 'Youtube'];
  return (
    <footer className="footer">
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 32 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="3"/>
              <path d="M7 2v20M17 2v20M2 12h20M2 7h5M17 7h5M2 17h5M17 17h5"/>
            </svg>
            <span style={{ fontWeight: 700, fontSize: 16, color: 'white', fontStyle: 'italic' }}>Movie Z</span>
          </div>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>© 2024 Movie Z. All Rights Reserved.</p>
        </div>
        <div>
          <h4 style={{ fontWeight: 600, fontSize: 14, marginBottom: 16 }}>Contact Information</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" style={{ marginTop: 2, flexShrink: 0 }}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              <div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>Email:</div>
                <div style={{ fontSize: 13 }}>support@movieZ.com</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" style={{ marginTop: 2, flexShrink: 0 }}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.08 6.08l1.98-1.98a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>Phone:</div>
                <div style={{ fontSize: 13 }}>+976 (11) 123-4567</div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <h4 style={{ fontWeight: 600, fontSize: 14, marginBottom: 16 }}>Follow us</h4>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            {socials.map(s => (
              <a key={s} href="#" style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', textDecoration: 'none' }}>{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
