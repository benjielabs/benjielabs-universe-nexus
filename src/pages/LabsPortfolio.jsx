import { Link } from 'react-router-dom'

export default function LabsPortfolio() {
  return (
    <div style={{ background: '#000000', color: '#1A9FD4', minHeight: '100vh', padding: '50px', textAlign: 'center' }}>
      <Link to="/" style={{ color: '#1A9FD4', textDecoration: 'none', marginBottom: '20px', display: 'block' }}>← Back to BenjieBoi</Link>
      <h1 style={{ fontFamily: 'Freedom45', fontSize: '48px' }}>BenjieBoi Labs</h1>
      <p style={{ fontFamily: 'Riope', fontSize: '18px' }}>Music Video Production</p>
      <p style={{ fontSize: '14px', color: '#C421FF' }}>Coming soon...</p>
    </div>
  )
}