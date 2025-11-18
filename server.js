import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import compression from 'compression';
import swaggerUi from 'swagger-ui-express';

// Config
import { validateEnv } from './config/validateEnv.js';
import { swaggerSpec } from './config/swagger.js';
import logger from './config/logger.js';

// Controllers
import { HealthController } from './controllers/HealthController.js';
import { BalanceController } from './controllers/BalanceController.js';
import { TransactionController } from './controllers/TransactionController.js';
import { BlockController } from './controllers/BlockController.js';
import { WalletController } from './controllers/WalletController.js';
import { GasController } from './controllers/GasController.js';
import { NetworkController } from './controllers/NetworkController.js';

// Middleware
import { requestIdMiddleware } from './middleware/requestId.js';
import { requestLogger } from './middleware/logger.js';
import { rateLimiter } from './middleware/rateLimiter.js';
import { securityHeaders } from './middleware/security.js';
import { validateAddress, validateTxHash, validateBlockNumber } from './middleware/validator.js';
import { errorHandler } from './middleware/errorHandler.js';
import { requestTimeout } from './middleware/timeout.js';

// Load and validate environment variables
dotenv.config();
validateEnv();

const app = express();
const PORT = process.env.PORT || 3000;

// Apply middleware in correct order (CRITICAL: Order matters!)
// 1. Request ID generation (FIRST - so all logs include request ID)
app.use(requestIdMiddleware);

// 2. Security headers (first layer of defense)
app.use(securityHeaders);

// 3. Compression (reduce bandwidth usage)
app.use(compression());

// 4. Request timeout (prevent hanging requests)
app.use(requestTimeout(30000)); // 30 second timeout for API requests

// 5. Rate limiting (protect against abuse before processing)
app.use(rateLimiter(15 * 60 * 1000, parseInt(process.env.GLOBAL_RATE_LIMIT || '100')));

// 6. Request logging (log after rate limit check, includes request ID)
app.use(requestLogger);

// 6. CORS configuration
const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',').map(origin => origin.trim()) || ['http://localhost:5173'];

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);

    // Check if origin is in allowed list
    if (allowedOrigins.includes(origin) || allowedOrigins.includes('*')) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
  maxAge: 86400 // 24 hours
}));

// 7. Body parsing
app.use(express.json());

// Swagger Documentation - Serve at /docs
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'Web3 Ethereum API Documentation'
}));

// Swagger JSON spec - Available at /docs/swagger.json
app.get('/docs/swagger.json', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.send(swaggerSpec);
});

// API v1 Router
const apiV1 = express.Router();

// Routes - Health Controller (outside API versioning for monitoring)
app.get('/health', HealthController.check);

// Routes - Balance Controller
apiV1.get('/balance/:address', validateAddress('address'), BalanceController.getBalance);

// Routes - Transaction Controller
apiV1.get('/transaction/:txHash', validateTxHash('txHash'), TransactionController.getTransaction);
apiV1.get('/transaction/:txHash/receipt', validateTxHash('txHash'), TransactionController.getTransactionReceipt);

// Routes - Block Controller
apiV1.get('/block/latest', BlockController.getLatestBlock);
apiV1.get('/block/:blockNumber', validateBlockNumber('blockNumber'), BlockController.getBlock);

// Routes - Wallet Controller
// ⚠️  CRITICAL SECURITY WARNING: /wallet/send endpoint DISABLED ⚠️
//
// Accepting private keys in request bodies is a MAJOR security vulnerability!
//
// ❌ NEVER do this in production:
//    - Accept private keys via HTTP requests
//    - Store private keys in .env files
//    - Transmit private keys over any network
//
// ✅ Recommended secure alternatives:
//    1. Client-side signing: Use MetaMask, WalletConnect, or Web3Modal
//    2. Server-side signing (if absolutely required):
//       - Implement proper authentication (JWT, OAuth 2.0)
//       - Use secure key management (AWS KMS, HashiCorp Vault, Azure Key Vault)
//       - Enforce HTTPS only
//       - Add comprehensive audit logging
//       - Implement strict rate limiting (< 5 requests/minute)
//
// If you MUST re-enable (NOT RECOMMENDED FOR PRODUCTION):
// apiV1.post('/wallet/send', rateLimiter(60 * 1000, 5), WalletController.sendTransaction);

apiV1.get('/wallet/:address', validateAddress('address'), WalletController.getWalletInfo);

// Routes - Gas Controller
apiV1.get('/gas/price', GasController.getGasPrice);
apiV1.post('/gas/estimate', GasController.estimateGas);

// Routes - Network Controller
apiV1.get('/network/info', NetworkController.getNetworkInfo);
apiV1.get('/network/latest-block', NetworkController.getLatestBlockNumber);

// Mount API v1 router
app.use('/api/v1', apiV1);

// Centralized error handler (returns consistent format)
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  logger.info('🚀 Web3 Backend Server Started Successfully!');
  logger.logStartup({
    NODE_ENV: process.env.NODE_ENV,
    PORT: PORT,
    NETWORK: process.env.NETWORK,
    RPC_URL: process.env.RPC_URL
  });
  logger.info('📡 API Endpoints', {
    healthCheck: `http://localhost:${PORT}/health`,
    apiV1Base: `http://localhost:${PORT}/api/v1`,
    docs: `http://localhost:${PORT}/docs`
  });
  logger.info('✅ Server is ready to accept requests');
});

