import { ethers } from 'ethers';

/**
 * Validation middleware for Ethereum addresses
 */
export const validateAddress = (paramName = 'address') => {
  return (req, res, next) => {
    const address = req.params[paramName] || req.body[paramName];

    if (!address) {
      return res.status(400).json({
        success: false,
        error: {
          message: `Missing required parameter: ${paramName}`,
          code: 'MISSING_PARAMETER',
          requestId: req.requestId
        }
      });
    }

    if (!ethers.isAddress(address)) {
      return res.status(400).json({
        success: false,
        error: {
          message: `Invalid Ethereum address: ${address}`,
          code: 'INVALID_ADDRESS',
          requestId: req.requestId
        }
      });
    }

    next();
  };
};

/**
 * Validation middleware for transaction hash
 */
export const validateTxHash = (paramName = 'txHash') => {
  return (req, res, next) => {
    const txHash = req.params[paramName] || req.body[paramName];

    if (!txHash) {
      return res.status(400).json({
        success: false,
        error: {
          message: `Missing required parameter: ${paramName}`,
          code: 'MISSING_PARAMETER',
          requestId: req.requestId
        }
      });
    }

    // Basic validation: should be 66 characters (0x + 64 hex chars)
    if (!/^0x[a-fA-F0-9]{64}$/.test(txHash)) {
      return res.status(400).json({
        success: false,
        error: {
          message: `Invalid transaction hash format: ${txHash}`,
          code: 'INVALID_TX_HASH',
          requestId: req.requestId
        }
      });
    }

    next();
  };
};

/**
 * Validation middleware for block number
 */
export const validateBlockNumber = (paramName = 'blockNumber') => {
  return (req, res, next) => {
    const blockNumber = req.params[paramName];

    if (!blockNumber) {
      return res.status(400).json({
        success: false,
        error: {
          message: `Missing required parameter: ${paramName}`,
          code: 'MISSING_PARAMETER',
          requestId: req.requestId
        }
      });
    }

    // Should be a valid number or 'latest'
    if (blockNumber !== 'latest' && isNaN(parseInt(blockNumber))) {
      return res.status(400).json({
        success: false,
        error: {
          message: `Invalid block number: ${blockNumber}`,
          code: 'INVALID_BLOCK_NUMBER',
          requestId: req.requestId
        }
      });
    }

    next();
  };
};

