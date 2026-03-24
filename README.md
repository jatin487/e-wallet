# SentinelFi Wallet 🛡️

SentinelFi Wallet is a smart DeFi wallet designed to protect users from malicious transactions and drainer smart contracts.

## Features
- **Smart Transaction Analysis**: Intercepts transactions and flags high-risk behavioral patterns (e.g., unlimited approvals).
- **Onboarding Flow**: 6-page secure onboarding with Firebase Auth and local master password encryption.
- **Biometric/Seed Management**: Securely generate and manage 12-word recovery phrases.
- **Sepolia Integration**: Live balance fetching from the Ethereum Sepolia Testnet.
- **Modern UI**: Sleek Black & White minimalist design built with React, Tailwind CSS, and Framer Motion.

## Tech Stack
- **Frontend**: React + TypeScript + Tailwind CSS (Vite)
- **Blockchain**: ethers.js
- **Auth**: Firebase Google Sign-In
- **Styling**: Tailwind CSS v4

## How to use as a Chrome Extension

1. **Build the project**:
   ```bash
   cd extension
   npm run build
   ```
2. **Load into Chrome**:
   - Open Chrome and go to `chrome://extensions`.
   - Enable **Developer Mode**.
   - Click **Load Unpacked**.
   - Select the `extension/dist` folder in this repository.

## Components
- `/extension`: The React-based Chrome Extension source code.
- `/backend`: Node.js Risk Engine service (coming soon).
- `/contracts`: Solidity contracts for testing (Safe/Malicious).

---
Built with Antigravity AI for SentinelFi Hackathon.
