import Link from 'next/link'

const modules = [
  {
    title: 'Module 1: Foundations',
    description: 'Learn the basics of blockchain and cryptography',
    lessons: [
      { slug: 'what-is-blockchain', title: 'What is Blockchain?' },
      { slug: 'cryptography-basics', title: 'Cryptography Basics' },
      { slug: 'wallets-and-addresses', title: 'Wallets and Addresses' },
    ]
  },
  {
    title: 'Module 2: Smart Contracts',
    description: 'Write your first smart contracts in Solidity',
    lessons: [
      { slug: 'intro-to-solidity', title: 'Introduction to Solidity' },
      { slug: 'variables-and-types', title: 'Variables and Data Types' },
      { slug: 'functions', title: 'Functions and Visibility' },
      { slug: 'storage-and-memory', title: 'Storage vs Memory' },
    ]
  },
  {
    title: 'Module 3: Advanced Concepts',
    description: 'Master advanced Solidity patterns',
    lessons: [
      { slug: 'inheritance', title: 'Inheritance' },
      { slug: 'events-and-logs', title: 'Events and Logs' },
      { slug: 'modifiers', title: 'Function Modifiers' },
      { slug: 'error-handling', title: 'Error Handling' },
    ]
  },
  {
    title: 'Module 4: Security',
    description: 'Learn to write secure smart contracts',
    lessons: [
      { slug: 'common-vulnerabilities', title: 'Common Vulnerabilities' },
      { slug: 'access-control', title: 'Access Control' },
      { slug: 'testing-contracts', title: 'Testing Smart Contracts' },
    ]
  },
]

export default function Curriculum() {
  return (
    <div className="container">
      <h1 style={{ marginBottom: '16px' }}>Curriculum</h1>
      <p style={{ color: '#888', marginBottom: '48px' }}>
        A comprehensive path from beginner to building real projects
      </p>

      {modules.map((module, idx) => (
        <div key={idx} style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#e8ff47', borderBottom: '2px solid #333', paddingBottom: '8px' }}>
            {module.title}
          </h2>
          <p style={{ color: '#888', margin: '8px 0 16px' }}>{module.description}</p>
          <div style={{ display: 'grid', gap: '12px' }}>
            {module.lessons.map((lesson) => (
              <Link
                key={lesson.slug}
                href={`/lessons/${lesson.slug}`}
                className="card"
                style={{ display: 'block', padding: '16px' }}
              >
                <span style={{ color: '#e8ff47' }}>→</span> {lesson.title}
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}