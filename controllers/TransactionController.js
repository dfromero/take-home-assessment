import { ethers } from 'ethers';
import { getProvider } from '../services/provider.js';

export class TransactionController {
  static async getTransaction(req, res, next) {
    try {
      const { txHash } = req.params;
      const provider = getProvider();
      const tx = await provider.getTransaction(txHash);

      if (!tx) {
        return res.status(404).json({ success: false, error: { message: 'Transaction not found', code: 'NOT_FOUND' } });
      }

      res.json({
        success: true,
        data: {
          hash: tx.hash,
          from: tx.from,
          to: tx.to,
          value: ethers.formatEther(tx.value),
          valueWei: tx.value.toString(),
          blockNumber: tx.blockNumber,
          confirmations: tx.confirmations,
          gasLimit: tx.gasLimit.toString(),
          gasPrice: tx.gasPrice ? tx.gasPrice.toString() : null
        }
      });
    } catch (error) {
      return next(error);
    }
  }

  static async getTransactionReceipt(req, res, next) {
    try {
      const { txHash } = req.params;
      const provider = getProvider();
      const receipt = await provider.getTransactionReceipt(txHash);

      if (!receipt) {
        return res.status(404).json({ success: false, error: { message: 'Transaction receipt not found', code: 'NOT_FOUND' } });
      }

      res.json({
        success: true,
        data: {
          transactionHash: receipt.hash,
          blockNumber: receipt.blockNumber,
          blockHash: receipt.blockHash,
          from: receipt.from,
          to: receipt.to,
          gasUsed: receipt.gasUsed.toString(),
          status: receipt.status,
          confirmations: receipt.confirmations
        }
      });
    } catch (error) {
      return next(error);
    }
  }
}

