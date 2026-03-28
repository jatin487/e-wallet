# Heiuzoo Wallet 🛡️

> A smart DeFi wallet that intercepts malicious transactions before they drain your funds.

![Built with React](https://img.shields.io/badge/Built%20with-React-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Ethereum](https://img.shields.io/badge/Ethereum-Sepolia-627EEA?style=flat-square&logo=ethereum)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)
![Hackathon](https://img.shields.io/badge/Hackathon-Antigravity%20AI-black?style=flat-square)

**Live Demo →** [heiuzoo-wallet-gaurav.vercel.app](https://heiuzoo-wallet-gaurav.vercel.app)

---

## The Problem

Every day, DeFi users lose millions to drainer contracts — phishing sites that trick wallets into signing unlimited token approvals or disguised malicious calls. Most wallets show you a transaction and ask "confirm?" with zero context. **Heiuzoo changes that.**

---

## What is Heiuzoo?

Heiuzoo is a Chrome Extension wallet built for the Ethereum ecosystem that puts security first. Before any transaction is signed, Heiuzoo's risk engine analyzes behavioral patterns — flagging unlimited token approvals, suspicious contract interactions, and known drainer signatures — so users can make informed decisions rather than blind ones.

---

## How It Works

```
User initiates transaction
        ↓
Heiuzoo intercepts the request
        ↓
Risk Engine scores the transaction
   ├─ Contract behavior analysis
   ├─ Approval limit checks
   └─ Known drainer signature match
        ↓
  Low Risk → ✅ Proceed
  High Risk → ⚠️  Warn user with details
  Critical  → 🚨 Block and explain
```

---

## Features

**🔍 Smart Transaction Analysis**
Intercepts outgoing transactions in real time and scores them against high-risk behavioral patterns, including unlimited ERC-20 approvals and known drainer contract signatures.

**🔐 Secure Onboarding**
A 6-step onboarding flow backed by Firebase Google Auth and a locally encrypted master password — your keys never leave your device.

**🌱 Seed Phrase Management**
Generates and securely stores a 12-word BIP-39 recovery phrase with biometric-style access controls.

**⛓️ Sepolia Testnet Integration**
Live ETH balance fetching from the Ethereum Sepolia Testnet via ethers.js — ready to extend to mainnet.

**🎨 Minimalist UI**
Black-and-white design language built with React, Tailwind CSS v4, and Framer Motion for fluid, purposeful animations.

**🧩 Non-Custodial by Design**
You own your keys. Heiuzoo never transmits your seed phrase or private key to any server — all sensitive operations are handled locally.

**⚡ Zero Friction UX**
Risk warnings are contextual and human-readable — no cryptic hex dumps, just plain-English explanations of what a transaction actually does.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React + TypeScript (Vite) |
| Styling | Tailwind CSS v4 + Framer Motion |
| Blockchain | ethers.js |
| Auth | Firebase Google Sign-In |
| Runtime | Chrome Extension (Manifest V3) |

---

## Installation (Chrome Extension)

1. **Clone the repository and install dependencies**
   ```bash
   git clone https://github.com/your-repo/heiuzoo-wallet
   cd extension
   npm install
   ```

2. **Build the extension**
   ```bash
   npm run build
   ```

3. **Load into Chrome**
   - Navigate to `chrome://extensions`
   - Enable **Developer Mode** (top-right toggle)
   - Click **Load Unpacked**
   - Select the `extension/dist` folder

> **Tip:** Pin the extension to your Chrome toolbar for one-click access before every transaction.

---

## Project Structure

```
heiuzoo-wallet/
├── extension/        # React-based Chrome Extension (main app)
├── backend/          # Node.js Risk Engine service (coming soon)
└── contracts/        # Solidity contracts for testing (safe & malicious variants)
```

---

## Roadmap

| Status | Feature |
|---|---|
| ✅ Done | Onboarding flow + Firebase Auth |
| ✅ Done | Seed phrase generation + encryption |
| ✅ Done | Sepolia live balance fetching |
| ✅ Done | Transaction risk scoring (frontend) |
| 🔜 Next | Backend Risk Engine (Node.js) |
| 🔜 Next | Mainnet support |
| 🔜 Next | Expanded drainer signature database |
| 🔜 Next | Transaction history with risk audit log |
| 💡 Planned | Mobile companion app |
| 💡 Planned | Multi-chain support (Base, Arbitrum, Polygon) |

---

## Security Philosophy

Heiuzoo is built on three principles:

1. **Intercept first** — no transaction goes unsigned without passing through the risk engine.
2. **Local-only secrets** — seed phrases and private keys are encrypted locally and never leave the device.
3. **Transparent warnings** — when something looks wrong, Heiuzoo tells you *why* in plain English, not just "high risk detected."

---

## Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you'd like to change.

```bash
# Fork the repo, then:
git checkout -b feature/your-feature-name
git commit -m "feat: describe your change"
git push origin feature/your-feature-name
# Open a PR 🎉
```

---

## License

[MIT](./LICENSE) — free to use, modify, and distribute.

---

## Built With

Crafted for the **Heiuzoo Hackathon** in collaboration with **Antigravity AI**.

---

<p align="center">
  <b>Stay safe on-chain. 🛡️</b>
</p>
