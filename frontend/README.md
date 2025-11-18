# Web3 Frontend

A modern React frontend for the Web3 backend API, built with Vite.

## Features

- 🏥 Health check monitoring
- 💰 Balance lookup for any Ethereum address
- 📝 Transaction details and receipt lookup
- 🧱 Block information retrieval
- 👛 Wallet operations and transaction sending
- ⛽ Gas price and estimation
- 🌐 Network information

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Backend server running on port 3000 (or configure `VITE_API_URL`)

## Installation

1. Install dependencies:
```bash
npm install
```

2. (Optional) Create a `.env` file to configure the API URL:
```bash
VITE_API_URL=http://localhost:3000
```

## Usage

Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## Project Structure

```
frontend/
├── src/
│   ├── components/          # React components for each controller
│   │   ├── HealthController.jsx
│   │   ├── BalanceController.jsx
│   │   ├── TransactionController.jsx
│   │   ├── BlockController.jsx
│   │   ├── WalletController.jsx
│   │   ├── GasController.jsx
│   │   └── NetworkController.jsx
│   ├── services/
│   │   └── api.js           # API service layer
│   ├── App.jsx              # Main app component
│   ├── App.css              # Styles
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── index.html
├── package.json
└── vite.config.js
```

## Configuration

The frontend connects to the backend API. By default, it expects the backend to be running on `http://localhost:3000`. You can override this by setting the `VITE_API_URL` environment variable.

## Security Notes

- The wallet transaction sending feature requires a private key. **Never use this in production without proper security measures.**
- Private keys are only sent to the backend API and are not stored locally.
- Always use test networks and test accounts when developing.

## License

MIT

