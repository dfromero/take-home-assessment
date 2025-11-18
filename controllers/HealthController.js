import { getProvider } from '../services/provider.js';

export class HealthController {
  static async check(req, res) {
    const startTime = Date.now();

    try {
      // Test RPC connection
      const provider = getProvider();
      let rpcStatus = 'reachable';
      let blockNumber = null;

      try {
        blockNumber = await provider.getBlockNumber();
      } catch (rpcError) {
        rpcStatus = 'unreachable';
      }

      const responseTime = Date.now() - startTime;

      res.json({
        success: true,
        data: {
          status: 'ok',
          message: 'Web3 backend is running',
          uptime: process.uptime(),
          rpc: rpcStatus,
          latestBlock: blockNumber,
          environment: process.env.NODE_ENV || 'development',
          network: process.env.NETWORK || 'mainnet',
          responseTime: `${responseTime}ms`,
          timestamp: new Date().toISOString()
        }
      });
    } catch (error) {
      res.status(503).json({
        success: false,
        error: {
          message: 'Service health check failed',
          code: 'HEALTH_CHECK_FAILED'
        }
      });
    }
  }
}

