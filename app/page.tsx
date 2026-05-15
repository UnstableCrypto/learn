import Link from 'next/link'

export default function Home() {
  return (
    <div className="container">
      <div style={{ textAlign: 'center', padding: '80px 0' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '24px' }}>
          Learn <span style={{ color: '#e8ff47' }}>Cryptography</span>
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#888', maxWidth: '600px', margin: '0 auto 48px' }}>
          Master the fundamentals of blockchain development through hands-on lessons and practical exercises.
        </p>
        <div style={{ display: 'flex', gap: '24px', justifyContent: 'center' }}>
          <Link href="/curriculum" className="btn">
            For Students
          </Link>
          <Link href="/teachers" className="btn btn-outline">
            For Teachers
          </Link>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginTop: '60px' }}>
        <div className="card">
          <h3 style={{ color: '#e8ff47' }}>Start Learning</h3>
          <p>Browse our comprehensive curriculum covering Solidity, smart contracts, and crypto fundamentals.</p>
          <Link href="/curriculum" style={{ fontWeight: 'bold' }}>View Curriculum →</Link>
        </div>
        <div className="card">
          <h3 style={{ color: '#e8ff47' }}>For Educators</h3>
          <p>Get resources to teach cryptography in your classroom. Free materials, lesson plans, and guides.</p>
          <Link href="/teachers" style={{ fontWeight: 'bold' }}>Teacher Resources →</Link>
        </div>
        <div className="card">
          <h3 style={{ color: '#e8ff47' }}>Set Up Classroom</h3>
          <p>Step-by-step guide to setting up your development environment for teaching.</p>
          <Link href="/setup" style={{ fontWeight: 'bold' }}>Setup Guide →</Link>
        </div>
      </div>

      <div style={{ marginTop: '80px', padding: '40px', border: '2px solid #333', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '16px' }}>Why Learn with Unstable?</h2>
        <p style={{ color: '#888' }}>
          Our curriculum is designed by experienced engineers and educators. 
          No prior experience required - start from zero and build real projects.
        </p>
      </div>
    </div>
  )
}