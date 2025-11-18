import { isAddress } from 'ethers';

/**
 * Validates an Ethereum address
 * @param {string} address - The address to validate
 * @returns {boolean} - True if valid, false otherwise
 */
export const isValidEthereumAddress = (address) => {
  if (!address || typeof address !== 'string') {
    return false;
  }

  // Remove whitespace
  const trimmedAddress = address.trim();

  // Check if it's a valid Ethereum address using ethers.js
  return isAddress(trimmedAddress);
};

/**
 * Validates a transaction hash
 * @param {string} hash - The transaction hash to validate
 * @returns {boolean} - True if valid, false otherwise
 */
export const isValidTransactionHash = (hash) => {
  if (!hash || typeof hash !== 'string') {
    return false;
  }

  const trimmedHash = hash.trim();

  // Transaction hash should be 66 characters (0x + 64 hex characters)
  const hashRegex = /^0x[a-fA-F0-9]{64}$/;
  return hashRegex.test(trimmedHash);
};

/**
 * Validates a block number
 * @param {string|number} blockNumber - The block number to validate
 * @returns {boolean} - True if valid, false otherwise
 */
export const isValidBlockNumber = (blockNumber) => {
  if (blockNumber === 'latest') {
    return true;
  }

  const num = parseInt(blockNumber, 10);
  return !isNaN(num) && num >= 0;
};

/**
 * Validates an ETH amount
 * @param {string} amount - The amount to validate
 * @returns {boolean} - True if valid, false otherwise
 */
export const isValidEthAmount = (amount) => {
  if (!amount || typeof amount !== 'string') {
    return false;
  }

  const trimmedAmount = amount.trim();

  // Check if it's a valid number and greater than 0
  const amountRegex = /^\d+(\.\d+)?$/;
  if (!amountRegex.test(trimmedAmount)) {
    return false;
  }

  const num = parseFloat(trimmedAmount);
  return !isNaN(num) && num > 0;
};

/**
 * Validates hex data (for contract interactions)
 * @param {string} data - The hex data to validate
 * @returns {boolean} - True if valid, false otherwise
 */
export const isValidHexData = (data) => {
  if (!data || typeof data !== 'string') {
    return false;
  }

  const trimmedData = data.trim();

  // Hex data should start with 0x and contain only hex characters
  const hexRegex = /^0x[a-fA-F0-9]*$/;
  return hexRegex.test(trimmedData);
};
