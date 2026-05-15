import Link from 'next/link'

export default function Navbar() {
  return (
    <nav style={{ borderBottom: '2px solid #333', padding: '20px 0' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#e8ff47' }}>
          UNSTABLE LEARN
        </Link>
        <div style={{ display: 'flex', gap: '24px' }}>
          <Link href="/curriculum">Curriculum</Link>
          <Link href="/teachers">For Teachers</Link>
          <Link href="/setup">Classroom Setup</Link>
        </div>
      </div>
    </nav>
  )
}