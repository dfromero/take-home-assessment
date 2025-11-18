/**
 * @swagger
 * /health:
 *   get:
 *     tags:
 *       - Health
 *     summary: Health check endpoint
 *     description: Check if the API server is running and responsive
 *     responses:
 *       200:
 *         description: Server is healthy
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/HealthResponse'
 *             example:
 *               success: true
 *               data:
 *                 status: ok
 *                 uptime: 12345
 *                 timestamp: "2024-01-15T10:30:00.000Z"
 */

/**
 * @swagger
 * /api/v1/balance/{address}:
 *   get:
 *     tags:
 *       - Balance
 *     summary: Get Ethereum address balance
 *     description: Retrieve the ETH balance for a specific Ethereum address
 *     parameters:
 *       - in: path
 *         name: address
 *         required: true
 *         schema:
 *           type: string
 *           pattern: '^0x[a-fA-F0-9]{40}$'
 *         description: Ethereum address (42 characters starting with 0x)
 *         example: "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"
 *     responses:
 *       200:
 *         description: Balance retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BalanceResponse'
 *             example:
 *               success: true
 *               data:
 *                 address: "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"
 *                 balance: "1.5"
 *                 balanceWei: "1500000000000000000"
 *                 network: "mainnet"
 *       400:
 *         description: Invalid address format
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             example:
 *               success: false
 *               error:
 *                 message: "Invalid Ethereum address"
 *                 code: "INVALID_ADDRESS"
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

/**
 * @swagger
 * /api/v1/block/latest:
 *   get:
 *     tags:
 *       - Block
 *     summary: Get latest block information
 *     description: Retrieve information about the most recent block on the blockchain
 *     responses:
 *       200:
 *         description: Latest block information retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BlockResponse'
 *             example:
 *               success: true
 *               data:
 *                 number: 18500000
 *                 hash: "0x..."
 *                 timestamp: 1705320000
 *                 transactions: 150
 *                 gasUsed: "15000000"
 *                 gasLimit: "30000000"
 *                 network: "mainnet"
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

/**
 * @swagger
 * /api/v1/block/{blockNumber}:
 *   get:
 *     tags:
 *       - Block
 *     summary: Get block by number
 *     description: Retrieve information about a specific block by its block number
 *     parameters:
 *       - in: path
 *         name: blockNumber
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 0
 *         description: Block number
 *         example: 18000000
 *     responses:
 *       200:
 *         description: Block information retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BlockResponse'
 *       400:
 *         description: Invalid block number
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             example:
 *               success: false
 *               error:
 *                 message: "Invalid block number"
 *                 code: "INVALID_BLOCK_NUMBER"
 *       404:
 *         description: Block not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             example:
 *               success: false
 *               error:
 *                 message: "Block not found"
 *                 code: "NOT_FOUND"
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

/**
 * @swagger
 * /api/v1/transaction/{txHash}:
 *   get:
 *     tags:
 *       - Transaction
 *     summary: Get transaction details
 *     description: Retrieve detailed information about a specific transaction by its hash
 *     parameters:
 *       - in: path
 *         name: txHash
 *         required: true
 *         schema:
 *           type: string
 *           pattern: '^0x[a-fA-F0-9]{64}$'
 *         description: Transaction hash (66 characters - 0x followed by 64 hex characters)
 *         example: "0xbd1f300eb5445f6a1113aaabafcb8e13dd283f11aa3fea9b5ad74a3ac430106c"
 *     responses:
 *       200:
 *         description: Transaction details retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TransactionResponse'
 *             example:
 *               success: true
 *               data:
 *                 hash: "0xbd1f300eb5445f6a1113aaabafcb8e13dd283f11aa3fea9b5ad74a3ac430106c"
 *                 from: "0x..."
 *                 to: "0x..."
 *                 value: "1.0"
 *                 valueWei: "1000000000000000000"
 *                 blockNumber: 18000000
 *                 confirmations: 50
 *                 gasLimit: "21000"
 *                 gasPrice: "20000000000"
 *       400:
 *         description: Invalid transaction hash
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Transaction not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             example:
 *               success: false
 *               error:
 *                 message: "Transaction not found"
 *                 code: "NOT_FOUND"
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

/**
 * @swagger
 * /api/v1/transaction/{txHash}/receipt:
 *   get:
 *     tags:
 *       - Transaction
 *     summary: Get transaction receipt
 *     description: Retrieve the receipt for a specific transaction (only available for mined transactions)
 *     parameters:
 *       - in: path
 *         name: txHash
 *         required: true
 *         schema:
 *           type: string
 *           pattern: '^0x[a-fA-F0-9]{64}$'
 *         description: Transaction hash
 *         example: "0xbd1f300eb5445f6a1113aaabafcb8e13dd283f11aa3fea9b5ad74a3ac430106c"
 *     responses:
 *       200:
 *         description: Transaction receipt retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TransactionReceiptResponse'
 *             example:
 *               success: true
 *               data:
 *                 transactionHash: "0xbd1f300eb5445f6a1113aaabafcb8e13dd283f11aa3fea9b5ad74a3ac430106c"
 *                 blockNumber: 18000000
 *                 blockHash: "0x..."
 *                 from: "0x..."
 *                 to: "0x..."
 *                 gasUsed: "21000"
 *                 status: 1
 *                 confirmations: 50
 *       400:
 *         description: Invalid transaction hash
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Transaction receipt not found (may be pending)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

/**
 * @swagger
 * /api/v1/gas/price:
 *   get:
 *     tags:
 *       - Gas
 *     summary: Get current gas prices
 *     description: Retrieve current gas price information including EIP-1559 fields
 *     responses:
 *       200:
 *         description: Gas prices retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GasPriceResponse'
 *             example:
 *               success: true
 *               data:
 *                 gasPrice: "20000000000"
 *                 maxFeePerGas: "25000000000"
 *                 maxPriorityFeePerGas: "1500000000"
 *                 network: "mainnet"
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

/**
 * @swagger
 * /api/v1/gas/estimate:
 *   post:
 *     tags:
 *       - Gas
 *     summary: Estimate gas for a transaction
 *     description: Estimate the amount of gas required for a transaction
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - to
 *             properties:
 *               from:
 *                 type: string
 *                 pattern: '^0x[a-fA-F0-9]{40}$'
 *                 description: Sender address (optional)
 *                 example: "0x..."
 *               to:
 *                 type: string
 *                 pattern: '^0x[a-fA-F0-9]{40}$'
 *                 description: Recipient address (required)
 *                 example: "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"
 *               value:
 *                 type: string
 *                 description: Value in wei (optional)
 *                 example: "1000000000000000000"
 *               data:
 *                 type: string
 *                 pattern: '^0x[a-fA-F0-9]*$'
 *                 description: Transaction data for contract calls (optional)
 *                 example: "0x"
 *           example:
 *             to: "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"
 *             value: "1000000000000000000"
 *     responses:
 *       200:
 *         description: Gas estimate retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GasEstimateResponse'
 *             example:
 *               success: true
 *               data:
 *                 gasEstimate: "21227"
 *                 gasEstimateHex: "0x52eb"
 *       400:
 *         description: Invalid request parameters
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             example:
 *               success: false
 *               error:
 *                 message: "Missing required field: to"
 *                 code: "MISSING_FIELD"
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

/**
 * @swagger
 * /api/v1/network/info:
 *   get:
 *     tags:
 *       - Network
 *     summary: Get network information
 *     description: Retrieve information about the connected Ethereum network
 *     responses:
 *       200:
 *         description: Network information retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/NetworkInfoResponse'
 *             example:
 *               success: true
 *               data:
 *                 chainId: 1
 *                 name: "homestead"
 *                 blockNumber: 18500000
 *                 blockTimestamp: 1705320000
 *                 rpcUrl: "https://eth-mainnet.g.alchemy.com/v2/..."
 *                 network: "mainnet"
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

/**
 * @swagger
 * /api/v1/network/latest-block:
 *   get:
 *     tags:
 *       - Network
 *     summary: Get latest block number
 *     description: Retrieve the latest block number from the network
 *     responses:
 *       200:
 *         description: Latest block number retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     latestBlockNumber:
 *                       type: integer
 *                       example: 18500000
 *                     network:
 *                       type: string
 *                       example: "mainnet"
 *             example:
 *               success: true
 *               data:
 *                 latestBlockNumber: 18500000
 *                 network: "mainnet"
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

/**
 * @swagger
 * /api/v1/wallet/info/{address}:
 *   get:
 *     tags:
 *       - Wallet
 *     summary: Get wallet information
 *     description: Retrieve comprehensive information about an Ethereum wallet/address
 *     parameters:
 *       - in: path
 *         name: address
 *         required: true
 *         schema:
 *           type: string
 *           pattern: '^0x[a-fA-F0-9]{40}$'
 *         description: Ethereum address
 *         example: "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"
 *     responses:
 *       200:
 *         description: Wallet information retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/WalletInfoResponse'
 *             example:
 *               success: true
 *               data:
 *                 address: "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"
 *                 balance: "1.5"
 *                 transactionCount: 42
 *                 network: "mainnet"
 *       400:
 *         description: Invalid address format
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

// This file contains OpenAPI/Swagger documentation for all API endpoints
// It's imported by swagger.js to generate the interactive documentation at /docs
export default {};
