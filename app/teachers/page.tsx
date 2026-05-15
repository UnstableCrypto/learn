import Link from 'next/link'

export default function Teachers() {
  return (
    <div className="container">
      <h1 style={{ marginBottom: '16px' }}>For Teachers</h1>
      <p style={{ color: '#888', marginBottom: '48px' }}>
        Everything you need to teach cryptography in your classroom
      </p>

      <div className="card">
        <h2 style={{ color: '#e8ff47', marginBottom: '16px' }}>Getting Started</h2>
        <ol style={{ marginLeft: '20px' }}>
          <li><strong>Review the curriculum</strong> - Browse our <Link href="/curriculum">full curriculum</Link> to understand what's covered</li>
          <li><strong>Set up your environment</strong> - Follow our <Link href="/setup">classroom setup guide</Link> to prepare your machines</li>
          <li><strong>Start with Module 1</strong> - Begin with "What is Blockchain?" for foundational knowledge</li>
          <li><strong>Use the code examples</strong> - Each lesson includes ready-to-use code snippets</li>
        </ol>
      </div>

      <div className="card">
        <h2 style={{ color: '#e8ff47', marginBottom: '16px' }}>Teaching Tips</h2>
        <ul>
          <li><strong>Start slow</strong> - Cryptography concepts can be new to many students</li>
          <li><strong>Encourage experimentation</strong> - The best way to learn is by doing</li>
          <li><strong>Use the sandbox</strong> - Have students test in a safe environment first</li>
          <li><strong>Review security</strong> - Emphasize security best practices early and often</li>
        </ul>
      </div>

      <div className="card">
        <h2 style={{ color: '#e8ff47', marginBottom: '16px' }}>Lesson Structure</h2>
        <p>Each lesson includes:</p>
        <ul>
          <li>Concept explanation with examples</li>
          <li>Code snippets students can copy and modify</li>
          <li>Links to external resources for deeper learning</li>
          <li>Next/previous navigation for easy progression</li>
        </ul>
      </div>

      <div style={{ marginTop: '32px', padding: '24px', border: '2px solid #e8ff47', textAlign: 'center' }}>
        <h3 style={{ marginBottom: '12px' }}>Need Help?</h3>
        <p style={{ color: '#888' }}>
          This is an open source project. Feel free to contribute and improve the curriculum.
        </p>
        <Link href="https://github.com/UnstableCrypto/learn" className="btn" style={{ marginTop: '16px' }}>
          View on GitHub
        </Link>
      </div>
    </div>
  )
}