# Web3 Backend

A simple Web3 backend server built with Node.js, Express, and Ethers.js for interacting with Ethereum blockchain.

## Project Structure

The backend is organized with 7 controllers:
- **HealthController** - Health check endpoints
- **BalanceController** - Address balance operations
- **TransactionController** - Transaction queries and receipts
- **BlockController** - Block information retrieval
- **WalletController** - Wallet operations and transaction sending
- **GasController** - Gas price and estimation
- **NetworkController** - Network information

## Features

- Get Ethereum address balance
- Get transaction details and receipts
- Get block information
- Get latest block number
- Send transactions
- Get current gas prices and estimates
- Network information
- Health check endpoint

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

2. Copy the environment file:
```bash
cp .env.example .env
```

3. Configure your `.env` file with your RPC URL and network settings (optional)

## Usage

Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The server will run on `http://localhost:3000` by default.

### Access Points

- **API Server**: `http://localhost:3000`
- **API Documentation (Swagger)**: `http://localhost:3000/docs`
- **Frontend Application**: `http://localhost:5173`

## API Endpoints

### Health Controller
```
GET /health
```
Returns server status.

### Balance Controller
```
GET /balance/:address
```
Get the balance of an Ethereum address.

**Example:**
```bash
curl http://localhost:3000/balance/0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb
```

### Transaction Controller
```
GET /transaction/:txHash
```
Get details of a specific transaction.

```
GET /transaction/:txHash/receipt
```
Get transaction receipt.

**Example:**
```bash
curl http://localhost:3000/transaction/0x...
```

### Block Controller
```
GET /block/:blockNumber
```
Get information about a specific block.

```
GET /block/latest
```
Get the latest block information.

**Example:**
```bash
curl http://localhost:3000/block/18000000
```

### Wallet Controller
```
POST /wallet/send
Content-Type: application/json

{
  "to": "0x...",
  "amount": "0.1",
  "privateKey": "0x..."
}
```
Send ETH to an address. **WARNING:** Never expose your private key in production!

```
GET /wallet/:address
```
Get wallet information including balance and transaction count.

### Gas Controller
```
GET /gas/price
```
Get current gas price information.

```
POST /gas/estimate
Content-Type: application/json

{
  "from": "0x...",
  "to": "0x...",
  "value": "0.1",
  "data": "0x..."
}
```
Estimate gas for a transaction.

### Network Controller
```
GET /network/info
```
Get network information including chain ID, name, and current block.

```
GET /network/latest-block
```
Get the latest block number.

## Configuration

Edit `.env` file to configure:
- `PORT`: Server port (default: 3000)
- `RPC_URL`: Ethereum RPC endpoint (default: public RPC)
- `NETWORK`: Network name (default: mainnet)

## Security Notes

- Never commit your `.env` file or private keys to version control
- Use environment variables for sensitive data in production
- Consider using a wallet service or hardware wallet for production deployments
- The `/send` endpoint should be secured with authentication in production

## License

MIT

