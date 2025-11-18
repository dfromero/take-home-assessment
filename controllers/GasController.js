import { getProvider } from '../services/provider.js';

export class GasController {
  static async getGasPrice(req, res, next) {
    try {
      const provider = getProvider();
      const feeData = await provider.getFeeData();

      res.json({
        success: true,
        data: {
          gasPrice: feeData.gasPrice ? feeData.gasPrice.toString() : null,
          maxFeePerGas: feeData.maxFeePerGas ? feeData.maxFeePerGas.toString() : null,
          maxPriorityFeePerGas: feeData.maxPriorityFeePerGas ? feeData.maxPriorityFeePerGas.toString() : null,
          network: process.env.NETWORK || 'mainnet'
        }
      });
    } catch (error) {
      return next(error);
    }
  }

  static async estimateGas(req, res, next) {
    try {
      const { from, to, value, data } = req.body;
      const provider = getProvider();

      if (!to) {
        return res.status(400).json({ success: false, error: { message: 'Missing required field: to', code: 'MISSING_FIELD' } });
      }

      const txRequest = {
        to,
        ...(from && { from }),
        ...(value && { value: value }),
        ...(data && { data })
      };

      const gasEstimate = await provider.estimateGas(txRequest);

      res.json({
        success: true,
        data: {
          gasEstimate: gasEstimate.toString(),
          gasEstimateHex: '0x' + gasEstimate.toString(16)
        }
      });
    } catch (error) {
      return next(error);
    }
  }
}

