import { getProvider } from '../services/provider.js';

export class BlockController {
  static async getBlock(req, res, next) {
    try {
      const { blockNumber } = req.params;
      const provider = getProvider();
      const block = await provider.getBlock(parseInt(blockNumber), true);

      if (!block) {
        return res.status(404).json({ success: false, error: { message: 'Block not found', code: 'NOT_FOUND' } });
      }

      res.json({
        success: true,
        data: {
          number: block.number,
          hash: block.hash,
          timestamp: block.timestamp,
          transactions: block.transactions.length,
          gasUsed: block.gasUsed.toString(),
          gasLimit: block.gasLimit.toString()
        }
      });
    } catch (error) {
      return next(error);
    }
  }

  static async getLatestBlock(req, res, next) {
    try {
      const provider = getProvider();
      const blockNumber = await provider.getBlockNumber();
      const block = await provider.getBlock(blockNumber, true);

      res.json({
        success: true,
        data: {
          number: block.number,
          hash: block.hash,
          timestamp: block.timestamp,
          transactions: block.transactions.length,
          gasUsed: block.gasUsed.toString(),
          gasLimit: block.gasLimit.toString(),
          network: process.env.NETWORK || 'mainnet'
        }
      });
    } catch (error) {
      return next(error);
    }
  }
}

