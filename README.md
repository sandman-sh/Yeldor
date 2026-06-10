# Yeldor | Autonomous Yield-Optimizing Liquidity Router

Yeldor is an autonomous Web3 yield-optimizing liquidity router dApp designed for and deployed on the **Somnia Layer 1 Blockchain (Shannon Testnet)**. By combining smart contract security with autonomous AI reasoning, Yeldor actively monitors decentralized exchange (DEX) liquidity pools, identifies optimization opportunities, and securely routes vault capital to maximize APY while managing asset volatility risks.

**GitHub Repository:** [https://github.com/sandman-sh/Yeldor.git](https://github.com/sandman-sh/Yeldor.git)

---

## 🛠 System Architecture

Yeldor consists of three primary components:

```mermaid
graph TD
    User([User / Depositor]) -->|1. Deposits STT| Vault[YeldorVault Contract]
    Agent[Autonomous AI Agent] -->|2. Scans DEX Pools| DEXs[(Somnia DEX Pools)]
    Agent -->|3. Fetches AI Allocation| OpenRouter[OpenRouter AI Engine]
    Agent -->|4. Generates Proposal| User
    User -->|5. Approves & Executes Reallocation| Vault
    Vault -->|6. Reallocates Funds| DEXs
```

1. **YeldorVault Smart Contract (`YeldorVault.sol`)**:
   - Manages user deposits and withdrawals of Somnia Test Tokens (STT).
   - Enforces role-based permissions (only the authorized agent executor or the owner can propose and commit asset reallocation routes).
   - Safely tracks allocations and total value locked (TVL) on-chain.

2. **Autonomous AI Agent**:
   - Executes periodic scanning loops of DEX liquidity pools on the Somnia Testnet.
   - Evaluates real-time yield curves (APY), pool depth (TVL), and risk profiles (volatility).
   - Feeds metrics to an AI LLM (via **OpenRouter**) to compute the mathematically optimal allocation structure.
   - Recommends structured asset routing profiles.

3. **DeFi Dashboard (React + Vite + Tailwind CSS)**:
   - A bold, high-contrast, card-based UI displaying live portfolio stats, mock pool metrics, active allocations, and real-time estimated yield accrual.
   - Integrates MetaMask/Rabby for user interactions: depositing, withdrawing, deploying fresh vaults, and signing/broadcasting AI-reallocation transactions.

---

## 📁 Project Structure

```
somania/
├── contracts/               # Hardhat Smart Contract Development
│   ├── contracts/           # Solidity Smart Contracts (YeldorVault.sol)
│   ├── scripts/             # Hardhat scripts (deploy, compile, generate-wallet)
│   ├── hardhat.config.js    # Hardhat Network Config (Somnia Shannon Testnet)
│   └── package.json         # Smart contract npm dependencies
└── frontend/                # Vite + React + Tailwind CSS dApp
    ├── src/                 # Source code (components, styles, App.tsx)
    │   ├── contracts/       # Copied contract ABI & Bytecode exports
    │   └── assets/          # Static assets & icons
    ├── tailwind.config.js   # Tailwind Config (v4 styling theme)
    ├── package.json         # Frontend dependencies (ethers, lucide-react)
    └── index.html           # Main template
```

---

## ⚙️ Setup & Installation

### 1. Smart Contract Setup & Compilation
Navigate to the `contracts/` directory and install dependencies:
```bash
cd contracts
npm install
```

To compile the contracts and output artifacts:
```bash
npm run compile
```

To generate a new deployer wallet and configure the `.env` file automatically:
```bash
node scripts/generate-wallet.js
```

Ensure your newly generated wallet is funded with Somnia Test Tokens (STT) using the [Somnia Shannon Faucet](https://docs.somnia.network/somnia-devnet/get-tokens-faucet), then deploy the contract:
```bash
npm run deploy
```

Export contract ABI and bytecode directly into the frontend directory:
```bash
node scripts/copy-artifact.js
```

### 2. Frontend Dashboard Setup
Navigate to the `frontend/` directory and install dependencies:
```bash
cd ../frontend
npm install
```

Configure your `.env` variables (e.g. your OpenRouter API key):
```bash
cp .env.example .env   # (If .env.example exists)
# Edit .env file and set:
# VITE_OPENROUTER_API_KEY=your_openrouter_api_key
```

Run the local development server:
```bash
npm run dev
```

Open [http://localhost:5173/](http://localhost:5173/) in your web browser.

---

## 🔗 Network Configuration (Somnia Shannon Testnet)

To manually connect your wallet to the Somnia Shannon Testnet, use the following RPC details:

- **Network Name:** Somnia Shannon Testnet
- **New RPC URL:** `https://dream-rpc.somnia.network`
- **Chain ID:** `50312` (Hex: `0xc488`)
- **Currency Symbol:** `STT`
- **Block Explorer URL:** [https://shannon-explorer.somnia.network](https://shannon-explorer.somnia.network)

---

## 🛡 License

This project is licensed under the MIT License.
