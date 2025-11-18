import { ethers } from 'ethers';
import dotenv from 'dotenv';

dotenv.config();

// Provider cache to avoid recreating providers on every request
const providerCache = new Map();

/**
 * Get a cached provider instance for the specified network
 * Creates a new provider only if one doesn't exist for the given RPC URL
 *
 * @param {string} rpcUrl - Optional RPC URL, defaults to env RPC_URL
 * @returns {ethers.JsonRpcProvider} Cached provider instance
 */
export const getProvider = (rpcUrl = null) => {
  const url = rpcUrl || process.env.RPC_URL || 'https://eth.llamarpc.com';

  // Return cached provider if it exists
  if (providerCache.has(url)) {
    return providerCache.get(url);
  }

  // Create new provider with timeout configuration
  const fetchRequest = new ethers.FetchRequest(url);

  // Set timeout for RPC requests (default: 12 seconds)
  const timeout = parseInt(process.env.RPC_TIMEOUT || '12000');
  fetchRequest.timeout = timeout;

  // Set retry configuration
  fetchRequest.retryCount = parseInt(process.env.RPC_RETRY_COUNT || '3');
  fetchRequest.retryDelay = parseInt(process.env.RPC_RETRY_DELAY || '250');

  const provider = new ethers.JsonRpcProvider(fetchRequest, undefined, {
    staticNetwork: true, // Prevents unnecessary network detection calls
    polling: false // Disable automatic polling for better performance
  });

  // Cache the provider for reuse
  providerCache.set(url, provider);

  return provider;
};

/**
 * Clear the provider cache (useful for testing or network changes)
 */
export const clearProviderCache = () => {
  providerCache.clear();
};

/**
 * Get provider cache statistics
 */
export const getProviderCacheStats = () => {
  return {
    size: providerCache.size,
    urls: Array.from(providerCache.keys())
  };
};

