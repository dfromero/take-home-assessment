import { getProvider } from '../services/provider.js';

export class NetworkController {
  static async getNetworkInfo(req, res, next) {
    try {
      const provider = getProvider();
      const network = await provider.getNetwork();
      const blockNumber = await provider.getBlockNumber();
      const block = await provider.getBlock(blockNumber);

      res.json({
        success: true,
        data: {
          chainId: network.chainId.toString(),
          name: network.name,
          blockNumber,
          blockTimestamp: block.timestamp,
          rpcUrl: process.env.RPC_URL || 'https://eth.llamarpc.com',
          network: process.env.NETWORK || 'mainnet'
        }
      });
    } catch (error) {
      next(error);
    }
  }

  static async getLatestBlockNumber(req, res, next) {
    try {
      const provider = getProvider();
      const blockNumber = await provider.getBlockNumber();

      res.json({
        success: true,
        data: {
          latestBlockNumber: blockNumber,
          network: process.env.NETWORK || 'mainnet'
        }
      });
    } catch (error) {
      next(error);
    }
  }
}