export default function Setup() {
  return (
    <div className="container">
      <h1 style={{ marginBottom: '16px' }}>Classroom Setup Guide</h1>
      <p style={{ color: '#888', marginBottom: '48px' }}>
        Step-by-step guide to setting up your development environment
      </p>

      <div className="card">
        <h2 style={{ color: '#e8ff47', marginBottom: '16px' }}>1. Install Node.js</h2>
        <p>Node.js is required for running development tools. We recommend version 18 or higher.</p>
        <pre><code>Visit https://nodejs.org and download LTS version</code></pre>
        <p>Or use a package manager:</p>
        <pre><code># macOS with Homebrew
brew install nodejs

# Linux (Ubuntu)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs</code></pre>
      </div>

      <div className="card">
        <h2 style={{ color: '#e8ff47', marginBottom: '16px' }}>2. Install a Code Editor</h2>
        <p>We recommend VS Code with these extensions:</p>
        <ul>
          <li><strong>Hardhat</strong> - Solidity support and debugging</li>
          <li><strong>Prettier</strong> - Code formatting</li>
          <li><strong>ESLint</strong> - Code quality checks</li>
        </ul>
        <pre><code>Download from https://code.visualstudio.com</code></pre>
      </div>

      <div className="card">
        <h2 style={{ color: '#e8ff47', marginBottom: '16px' }}>3. Install Foundry (Optional - Recommended)</h2>
        <p>Foundry is a blazing fast Solidity development framework.</p>
        <pre><code># macOS / Linux
curl -L https://foundry.paradigm.xyz | bash
foundryup

# Windows
curl -L https://foundry.paradigm.xyz | bash
foundryup</code></pre>
      </div>

      <div className="card">
        <h2 style={{ color: '#e8ff47', marginBottom: '16px' }}>4. Create Your First Project</h2>
        <pre><code>mkdir my-first-contract
cd my-first-contract
npm init -y
npm install hardhat --save-dev
npx hardhat init</code></pre>
        <p>Select "Create a JavaScript project" and follow the prompts.</p>
      </div>

      <div className="card">
        <h2 style={{ color: '#e8ff47', marginBottom: '16px' }}>5. Verify Installation</h2>
        <pre><code># Check Node.js
node --version

# Check npm
npm --version

# Check Hardhat (if installed)
npx hardhat --version</code></pre>
      </div>

      <div className="card">
        <h2 style={{ color: '#e8ff47', marginBottom: '16px' }}>Troubleshooting</h2>
        <ul>
          <li><strong>"command not found"</strong> - Restart your terminal after installing</li>
          <li><strong>Permission errors</strong> - Try using sudo on Linux or run as administrator on Windows</li>
          <li><strong>Version conflicts</strong> - Use nvm (Node Version Manager) to manage multiple Node versions</li>
        </ul>
      </div>

      <div style={{ marginTop: '32px', padding: '24px', border: '2px solid #333', textAlign: 'center' }}>
        <h3 style={{ marginBottom: '12px' }}>Ready to Teach?</h3>
        <p style={{ color: '#888' }}>
          Head back to the <strong>curriculum</strong> and start teaching!
        </p>
      </div>
    </div>
  )
}