export interface Lesson {
  slug: string
  title: string
  module: string
  content: string
  code?: string
}

export const lessons: Lesson[] = [
  {
    slug: 'what-is-blockchain',
    title: 'What is Blockchain?',
    module: 'Module 1: Foundations',
    content: `
## What is a Blockchain?

A blockchain is a distributed, decentralized ledger that records transactions across many computers. Once recorded, the data cannot be changed retroactively.

### Key Concepts

- **Decentralization**: No single entity controls the network
- **Transparency**: Anyone can verify transactions
- **Immutability**: Once data is recorded, it cannot be modified
- **Consensus**: All nodes agree on the state of the ledger

### How It Works

When someone makes a transaction, it gets broadcast to all nodes in the network. The nodes verify the transaction and group it with other transactions into a "block". Then, through a consensus mechanism, all nodes agree to add this block to the chain.
    `,
  },
  {
    slug: 'cryptography-basics',
    title: 'Cryptography Basics',
    module: 'Module 1: Foundations',
    content: `
## Cryptography in Blockchain

Cryptography is the foundation of blockchain security. It ensures that transactions are secure and that the ledger cannot be tampered with.

### Hash Functions

A hash function takes any input and produces a fixed-size output (hash). Properties:

- **Deterministic**: Same input always produces same output
- **One-way**: Cannot reverse the hash to get original input
- **Collision-resistant**: Hard to find two inputs with same hash

### Public Key Cryptography

Blockchain uses key pairs:

- **Private Key**: Secret key used to sign transactions
- **Public Key**: Derived from private key, used as your address

Think of it like: your public key is like your bank account number, and your private key is like your PIN.
    `,
  },
  {
    slug: 'wallets-and-addresses',
    title: 'Wallets and Addresses',
    module: 'Module 1: Foundations',
    content: `
## Wallets and Addresses

A wallet is software that manages your private keys and allows you to interact with the blockchain.

### What is an Address?

An address is derived from your public key and serves as your identity on the blockchain. It's typically a string starting with "0x" on Ethereum.

### Types of Wallets

1. **Hot Wallets**: Connected to the internet (more convenient, less secure)
2. **Cold Wallets**: Offline storage (more secure)

### Important Security Rules

- Never share your private key
- Never store private keys in plain text
- Use hardware wallets for large amounts
- Always double-check addresses before sending
    `,
  },
  {
    slug: 'intro-to-solidity',
    title: 'Introduction to Solidity',
    module: 'Module 2: Smart Contracts',
    content: `
## What is Solidity?

Solidity is a programming language for writing smart contracts on Ethereum and EVM-compatible blockchains.

### Your First Contract

Here's a simple Solidity contract:

\`\`\`solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

 contract HelloWorld {
     string public greeting = "Hello, World!";
 }
\`\`\`

### Key Concepts

- **Version Pragma**: Specifies which compiler version to use
- **Contract**: Similar to a class in object-oriented languages
- **State Variables**: Data stored permanently on the blockchain
- **Functions**: executable code that can read/write data
    `,
    code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract HelloWorld {
    string public greeting = "Hello, World!";
}`,
  },
  {
    slug: 'variables-and-types',
    title: 'Variables and Data Types',
    module: 'Module 2: Smart Contracts',
    content: `
## Variables and Data Types

Solidity is a statically-typed language. You must declare the type of each variable.

### Value Types

- **bool**: true or false
- **int / uint**: Signed and unsigned integers (int8 to int256)
- **address**: Holds an Ethereum address (20 bytes)
- **bytes**: Dynamic-sized byte array

### Example

\`\`\`solidity
contract Types {
    bool public isActive = true;
    uint256 public count = 42;
    address public owner = 0x123...;
    bytes32 public data = "hello";
}
\`\`\`

### Visibility

- **public**: Can be called internally and externally
- **private**: Only accessible within the contract
- **internal**: Like private but accessible to derived contracts
- **external**: Only accessible from outside the contract
    `,
    code: `contract Types {
    bool public isActive = true;
    uint256 public count = 42;
    address public owner = msg.sender;
}`,
  },
  {
    slug: 'functions',
    title: 'Functions and Visibility',
    module: 'Module 2: Smart Contracts',
    content: `
## Functions

Functions are the building blocks of smart contracts. They define what the contract can do.

### Function Syntax

\`\`\`solidity
function functionName(parameters) visibility returns(returnType) {
    // function body
}
\`\`\`

### Example

\`\`\`solidity
contract Calculator {
    function add(uint a, uint b) public pure returns(uint) {
        return a + b;
    }
    
    function multiply(uint a, uint b) public pure returns(uint) {
        return a * b;
    }
}
\`\`\`

### Function Types

- **pure**: Does not read or modify state
- **view**: Reads state but doesn't modify
- **payable**: Can receive Ether
    `,
    code: `contract Calculator {
    function add(uint a, uint b) public pure returns(uint) {
        return a + b;
    }
}`,
  },
  {
    slug: 'storage-and-memory',
    title: 'Storage vs Memory',
    module: 'Module 2: Smart Contracts',
    content: `
## Storage and Memory

Solidity has two locations where data can be stored:

### Storage
- Persistent data on the blockchain
- Expensive to write
- Variables defined at contract level are storage by default

### Memory
- Temporary data during function execution
- Cheaper than storage
- Used for function parameters and local variables

\`\`\`solidity
contract Example {
    uint[] public numbers; // storage
    
    function example() public {
        uint[] memory temp = new uint[](10); // memory
    }
}
\`\`\`

### Key Takeaway
- Use storage for data that needs to persist
- Use memory for temporary calculations
    `,
    code: `contract Example {
    uint[] public numbers;
    
    function addNumber(uint num) public {
        numbers.push(num); // storage
    }
}`,
  },
  {
    slug: 'inheritance',
    title: 'Inheritance',
    module: 'Module 3: Advanced Concepts',
    content: `
## Inheritance

Solidity supports multiple inheritance. Contracts can inherit properties from other contracts.

### Basic Inheritance

\`\`\`solidity
contract Animal {
    function eat() public pure returns(string memory) {
        return "eating";
    }
}

contract Dog is Animal {
    function bark() public pure returns(string memory) {
        return "barking";
    }
}
\`\`\`

### Key Points

- Use \`is\` keyword for inheritance
- Derived contracts can override parent functions
- Use \`super\` to call parent functions
- Multiple inheritance is supported
    `,
    code: `contract Animal {
    function speak() public pure virtual returns(string memory) {
        return "...";
    }
}

contract Dog is Animal {
    function speak() public pure override returns(string memory) {
        return "Woof!";
    }
}`,
  },
  {
    slug: 'events-and-logs',
    title: 'Events and Logs',
    module: 'Module 3: Advanced Concepts',
    content: `
## Events

Events are a way for contracts to communicate with the outside world. They create logs in the transaction receipt.

### Declaring Events

\`\`\`solidity
contract EventExample {
    event Transfer(address indexed from, address indexed to, uint256 value);
    
    function transfer(address to, uint256 amount) public {
        // logic
        emit Transfer(msg.sender, to, amount);
    }
}
\`\`\`

### Why Use Events?

- Lightweight way to store data on-chain
- Frontend applications can listen for events
- Indexed parameters allow efficient filtering
- Cheaper than storing in contract storage
    `,
    code: `event Transfer(address indexed from, address indexed to, uint256 value);

function transfer(address to, uint256 amount) public {
    emit Transfer(msg.sender, to, amount);
}`,
  },
  {
    slug: 'modifiers',
    title: 'Function Modifiers',
    module: 'Module 3: Advanced Concepts',
    content: `
## Modifiers

Modifiers are used to change the behavior of functions. They're commonly used for access control and input validation.

### Example

\`\`\`solidity
contract Ownable {
    address public owner;
    
    constructor() {
        owner = msg.sender;
    }
    
    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }
    
    function renounceOwnership() public onlyOwner {
        owner = address(0);
    }
}
\`\`\`

### How Modifiers Work

- The \`_\`; statement is replaced with the function body
- Can validate conditions before function runs
- Can run code after function executes
    `,
    code: `modifier onlyOwner() {
    require(msg.sender == owner, "Not owner");
    _;
}`,
  },
  {
    slug: 'error-handling',
    title: 'Error Handling',
    module: 'Module 3: Advanced Concepts',
    content: `
## Error Handling

Solidity provides ways to handle errors and validate conditions.

### Assert, Require, Revert

\`\`\`solidity
contract ErrorHandling {
    function testRequire(uint x) public pure {
        require(x > 0, "Must be positive");
    }
    
    function testAssert() public pure {
        assert(msg.sender != address(0));
    }
    
    function testRevert() public pure {
        revert("Error message");
    }
}
\`\`\`

### When to Use Each

- **require**: For input validation (most common)
- **assert**: For internal errors that should never happen
- **revert**: For complex conditions or custom errors
    `,
    code: `function testRequire(uint x) public pure {
    require(x > 0, "Must be positive");
}`,
  },
  {
    slug: 'common-vulnerabilities',
    title: 'Common Vulnerabilities',
    module: 'Module 4: Security',
    content: `
## Common Smart Contract Vulnerabilities

Understanding common vulnerabilities is crucial for writing secure contracts.

### 1. Reentrancy

The famous DAO hack. Always update state before making external calls.

\`\`\`solidity
// VULNERABLE
function withdraw() public {
    uint bal = balances[msg.sender];
    (bool sent, ) = msg.sender.call{value: bal}("");
    require(sent);
    balances[msg.sender] = 0; // State update after call
}

// SECURE - checks-effects-interactions pattern
function withdraw() public {
    require(balances[msg.sender] > 0, "No balance");
    uint bal = balances[msg.sender];
    balances[msg.sender] = 0; // State update first
    (bool sent, ) = msg.sender.call{value: bal}("");
    require(sent);
}
\`\`\`

### Other Vulnerabilities

- Integer overflow/underflow
- Access control issues
- Front-running
- Logic errors
    `,
    code: `// SECURE - checks-effects-interactions pattern
function withdraw() public {
    require(balances[msg.sender] > 0);
    uint bal = balances[msg.sender];
    balances[msg.sender] = 0;
    (bool sent, ) = msg.sender.call{value: bal}("");
    require(sent);
}`,
  },
  {
    slug: 'access-control',
    title: 'Access Control',
    module: 'Module 4: Security',
    content: `
## Access Control

Properly controlling who can call what functions is essential for security.

### Basic Access Control

\`\`\`solidity
contract AccessControl {
    address public owner;
    mapping(address => bool) public admins;
    
    constructor() {
        owner = msg.sender;
    }
    
    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }
    
    modifier onlyAdmin() {
        require(admins[msg.sender], "Not admin");
        _;
    }
    
    function addAdmin(address addr) external onlyOwner {
        admins[addr] = true;
    }
    
    function criticalFunction() external onlyAdmin {
        // admin only
    }
}
\`\`\`

### Best Practices

- Use OpenZeppelin's AccessControl contract for production
- Follow principle of least privilege
- Audit your access control logic
    `,
    code: `modifier onlyOwner() {
    require(msg.sender == owner, "Not owner");
    _;
}`,
  },
  {
    slug: 'testing-contracts',
    title: 'Testing Smart Contracts',
    module: 'Module 4: Security',
    content: `
## Testing Smart Contracts

Testing is critical for secure smart contracts.

### Tools

- **Foundry**: Modern Solidity testing framework
- **Hardhat**: JavaScript-based testing environment
- **Waffle**: TypeScript smart contract testing

### Example Test with Foundry

\`\`\`solidity
// test/Counter.t.sol
pragma solidity ^0.8.0;

import "forge-std/Test.sol";
import "../src/Counter.sol";

contract CounterTest is Test {
    Counter public counter;
    
    function setUp() public {
        counter = new Counter();
    }
    
    function testIncrement() public {
        counter.increment();
        assertEq(counter.number(), 1);
    }
}
\`\`\`

### Testing Best Practices

- Test success and failure cases
- Test edge cases
- Use fuzz testing
- Aim for high coverage
    `,
    code: `function testIncrement() public {
    counter.increment();
    assertEq(counter.number(), 1);
}`,
  },
]

export function getLesson(slug: string): Lesson | undefined {
  return lessons.find(lesson => lesson.slug === slug)
}

export function getAllLessons(): { slug: string; title: string }[] {
  return lessons.map(lesson => ({ slug: lesson.slug, title: lesson.title }))
}