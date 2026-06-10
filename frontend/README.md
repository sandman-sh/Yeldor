# Yeldor | Frontend DeFi Dashboard

This directory houses the frontend code for **Yeldor**, an autonomous yield-optimizing liquidity router deployed on the **Somnia Shannon Testnet**. The dApp is built using React, Vite, TypeScript, Tailwind CSS v4, and ethers.js v6.

---

## 🚀 Key Features

1. **Web3 Wallet Connection:** Full integration with MetaMask and Rabby wallets on the Somnia Testnet chain.
2. **On-Chain Vault Interactions:** Allows users to deploy new vaults, deposit STT gas tokens, and execute capital reallocation routing transactions.
3. **AI Yield Optimization Loop:** Integrates with **OpenRouter** to scan testnet liquidity pools (simulated metrics) and generate yield-optimized capital routing strategies.
4. **Log Terminal:** Displays real-time agent reasoning logs, chain states, and transaction tracking.

---

## 🛠️ Stack & Dependencies

- **Framework:** React 19 + TypeScript + Vite 8
- **Styling:** Tailwind CSS v4 (providing a bold, high-contrast, card-based interface with offset shadow effects)
- **Web3 Interface:** ethers.js v6
- **Icons:** lucide-react

---

## ⚙️ Configuration

Create a `.env` file in the root of the `frontend/` directory (you can copy `.env.example` if it exists):

```env
# Set your OpenRouter API Key below.
# You can also enter it directly in the dApp UI dashboard configuration panel.
VITE_OPENROUTER_API_KEY=your_openrouter_api_key
```

---

## 💻 Running Locally

1. Install npm packages:
   ```bash
   npm install
   ```

2. Start the local Vite development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:5173/](http://localhost:5173/) in your web browser.

---

## 🏛️ Smart Contract Integration

The interface reads and writes to the `YeldorVault` contract using the ABI and bytecode generated from Hardhat, located in:
- `src/contracts/YeldorVault.ts`

Any time the contract compiled artifacts are updated in the backend, run the copy script in the contracts workspace to sync changes with this folder.
