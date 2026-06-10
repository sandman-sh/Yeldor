# Yeldor | Smart Contracts

This directory contains the Solidity smart contracts, Hardhat configuration, and automation scripts for **Yeldor**, an autonomous yield-optimizing liquidity router deployed on the **Somnia Shannon Testnet**.

---

## 🏛️ Smart Contract: YeldorVault.sol

The core contract (`contracts/YeldorVault.sol`) manages user deposits and holds funds. Key capabilities:
- **`deposit()`**: Locks user capital (STT tokens) into the vault and updates on-chain balances.
- **`withdraw(amount)`**: Releases user capital back to their wallet.
- **`executeRouting(poolNames, percentages)`**: Enforces the asset routing configuration on-chain. This can only be executed by the owner or the authorized AI Agent executor.

---

## 🛠️ Scripts & Tooling

1. **`scripts/generate-wallet.js`**:
   - Creates a random deployer wallet address.
   - Saves the private key into a local `.env` file for Hardhat.
2. **`scripts/deploy.js`**:
   - Deploys the `YeldorVault` contract to the Somnia Testnet.
   - Initializes the authorized agent executor parameter.
3. **`scripts/copy-artifact.js`**:
   - Parses the Hardhat compile output.
   - Extracts the ABI and Bytecode and automatically copies them to the frontend workspace (`frontend/src/contracts/YeldorVault.ts`).

---

## ⚙️ How to Compile & Deploy

1. Install npm packages:
   ```bash
   npm install
   ```

2. Compile the contracts:
   ```bash
   npm run compile
   ```

3. Generate a local environment private key:
   ```bash
   node scripts/generate-wallet.js
   ```

4. Fund the generated deployer wallet using the [Somnia Shannon Faucet](https://docs.somnia.network/somnia-devnet/get-tokens-faucet).

5. Deploy the vault to the Somnia Shannon Testnet:
   ```bash
   npm run deploy
   ```

6. Export the compiled ABI and bytecode to the frontend:
   ```bash
   node scripts/copy-artifact.js
   ```

---

## 🔗 Network Configuration

The deployment uses the Somnia Testnet configuration defined in `hardhat.config.js`:
- **Network Name:** Somnia Shannon Testnet
- **RPC URL:** `https://dream-rpc.somnia.network`
- **Chain ID:** `50312`
