/**
 * Environment variable validation
 * Validates required environment variables on startup
 */

import logger from './logger.js';

/**
 * Required environment variables
 */
const requiredEnvVars = [
  'RPC_URL'
];

/**
 * Optional environment variables with defaults
 */
const optionalEnvVars = {
  PORT: '3000',
  NETWORK: 'mainnet',
  NODE_ENV: 'development',
  GLOBAL_RATE_LIMIT: '100',
  RPC_TIMEOUT: '12000',
  RPC_RETRY_COUNT: '3',
  RPC_RETRY_DELAY: '250',
  ALLOWED_ORIGINS: '*'
};

/**
 * Validate environment variables
 * Throws error if required vars are missing
 */
export const validateEnv = () => {
  const missingVars = [];

  // Check required variables
  for (const varName of requiredEnvVars) {
    if (!process.env[varName]) {
      missingVars.push(varName);
    }
  }

  if (missingVars.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missingVars.join(', ')}\n` +
      `Please create a .env file with these variables or set them in your environment.`
    );
  }

  // Set defaults for optional variables
  for (const [varName, defaultValue] of Object.entries(optionalEnvVars)) {
    if (!process.env[varName]) {
      process.env[varName] = defaultValue;
      logger.debug(`Using default value for ${varName}`, { varName, defaultValue });
    }
  }

  // Validate RPC_URL format
  const rpcUrl = process.env.RPC_URL;
  if (!rpcUrl.startsWith('http://') && !rpcUrl.startsWith('https://') && !rpcUrl.startsWith('wss://')) {
    throw new Error(
      `Invalid RPC_URL format: ${rpcUrl}\n` +
      `RPC_URL must start with http://, https://, or wss://`
    );
  }

  // Validate numeric values
  const numericVars = ['PORT', 'GLOBAL_RATE_LIMIT', 'RPC_TIMEOUT', 'RPC_RETRY_COUNT', 'RPC_RETRY_DELAY'];
  for (const varName of numericVars) {
    const value = process.env[varName];
    if (value && isNaN(parseInt(value))) {
      throw new Error(`${varName} must be a valid number, got: ${value}`);
    }
  }

  logger.info('Environment variables validated successfully');
  return true;
};

/**
 * Display environment configuration (safe for logging)
 * Note: This function is deprecated - use logger.logStartup() instead
 */
export const displayEnvConfig = () => {
  logger.info('Environment Configuration', {
    nodeEnv: process.env.NODE_ENV,
    port: process.env.PORT,
    network: process.env.NETWORK,
    rpcUrl: process.env.RPC_URL?.replace(/\/[^\/]+$/, '/***'), // Hide API key
    rpcTimeout: `${process.env.RPC_TIMEOUT}ms`,
    globalRateLimit: `${process.env.GLOBAL_RATE_LIMIT} requests/15min`,
    allowedOrigins: process.env.ALLOWED_ORIGINS
  });
};
