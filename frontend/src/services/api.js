import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

// Create axios instance with CORS credentials
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Enable CORS credentials
});

// API v1 endpoints (with /api/v1 prefix)
const apiV1 = axios.create({
  baseURL: `${API_BASE_URL}/api/v1`,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// Health check endpoint (no API versioning)
export const healthAPI = {
  check: () => api.get('/health'),
};

// All other endpoints use API v1
export const balanceAPI = {
  getBalance: (address) => apiV1.get(`/balance/${address}`),
};

export const transactionAPI = {
  getTransaction: (txHash) => apiV1.get(`/transaction/${txHash}`),
  getTransactionReceipt: (txHash) => apiV1.get(`/transaction/${txHash}/receipt`),
};

export const blockAPI = {
  getBlock: (blockNumber) => apiV1.get(`/block/${blockNumber}`),
  getLatestBlock: () => apiV1.get('/block/latest'),
};

export const walletAPI = {
  // Note: /wallet/send endpoint is DISABLED on the backend for security
  sendTransaction: (data) => apiV1.post('/wallet/send', data),
  getWalletInfo: (address) => apiV1.get(`/wallet/${address}`),
};

export const gasAPI = {
  getGasPrice: () => apiV1.get('/gas/price'),
  estimateGas: (data) => apiV1.post('/gas/estimate', data),
};

export const networkAPI = {
  getNetworkInfo: () => apiV1.get('/network/info'),
  getLatestBlockNumber: () => apiV1.get('/network/latest-block'),
};

export default apiV1;

