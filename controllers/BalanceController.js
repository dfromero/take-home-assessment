import { ethers } from 'ethers';
import { getProvider } from '../services/provider.js';

export class BalanceController {
  static async getBalance(req, res, next) {
    try {
      const { address } = req.params;
      if (!ethers.isAddress(address)) {
        return res.status(400).json({ success: false, error: { message: 'Invalid Ethereum address', code: 'INVALID_ADDRESS' } });
      }

      const provider = getProvider();
      const balance = await provider.getBalance(address);
      const balanceInEth = ethers.formatEther(balance);

      res.json({
        success: true,
        data: {
          address,
          balance: balanceInEth,
          balanceWei: balance.toString(),
          network: process.env.NETWORK || 'mainnet'
        }
      });
    } catch (error) {
      return next(error);
    }
  }
}

