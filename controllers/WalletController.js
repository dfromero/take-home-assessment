import { ethers } from 'ethers';
import { getProvider } from '../services/provider.js';

/**
 * WalletController
 *
 * ⚠️  SECURITY NOTE: Transaction sending functionality removed
 *
 * The sendTransaction endpoint has been permanently removed due to critical
 * security concerns with accepting private keys via HTTP requests.
 *
 * ✅ Recommended alternatives for transaction signing:
 *    1. Client-side signing: MetaMask, WalletConnect, Web3Modal
 *    2. Server-side signing with secure key management:
 *       - AWS KMS, HashiCorp Vault, Azure Key Vault
 *       - Proper authentication (JWT, OAuth 2.0)
 *       - Comprehensive audit logging
 *       - HTTPS only with certificate pinning
 *
 * See documentation for implementing secure transaction signing.
 */
export class WalletController {
  /**
   * REMOVED: sendTransaction() method
   *
   * This method previously accepted private keys in request bodies, which is
   * a MAJOR security vulnerability. It has been permanently removed.
   *
   * For secure transaction signing, implement client-side signing with
   * MetaMask or WalletConnect in your frontend application.
   */

  /**
   * Get wallet information
   * Returns balance and transaction count for an Ethereum address
   */
  static async getWalletInfo(req, res, next) {
    try {
      const { address } = req.params;

      if (!ethers.isAddress(address)) {
        return res.status(400).json({
          success: false,
          error: {
            message: 'Invalid Ethereum address',
            code: 'INVALID_ADDRESS',
            requestId: req.requestId
          }
        });
      }

      const provider = getProvider();
      const balance = await provider.getBalance(address);
      const transactionCount = await provider.getTransactionCount(address);

      res.json({
        success: true,
        data: {
          address,
          balance: ethers.formatEther(balance),
          balanceWei: balance.toString(),
          transactionCount,
          network: process.env.NETWORK || 'mainnet'
        }
      });
    } catch (error) {
      return next(error);
    }
  }
}
