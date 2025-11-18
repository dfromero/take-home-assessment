import { useState } from 'react';
import { gasAPI } from '../services/api';
import CopyButton from './CopyButton';
import { isValidEthereumAddress, isValidHexData } from '../utils/validation';

function GasController() {
  const [gasPrice, setGasPrice] = useState(null);
  const [estimateData, setEstimateData] = useState({ from: '', to: '', value: '', data: '' });
  const [gasEstimate, setGasEstimate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [view, setView] = useState('price'); // 'price' or 'estimate'

  const handleGetGasPrice = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await gasAPI.getGasPrice();
      setGasPrice(response.data.data);
    } catch (err) {
      setError(err.response?.data?.error?.message || err.message || 'Failed to fetch gas price');
      setGasPrice(null);
    } finally {
      setLoading(false);
    }
  };

  const handleEstimateGas = async (e) => {
    e.preventDefault();
    if (!estimateData.to) {
      setError('Please enter a recipient address');
      return;
    }

    if (!isValidEthereumAddress(estimateData.to.trim())) {
      setError('Invalid recipient address format');
      return;
    }

    if (estimateData.from && !isValidEthereumAddress(estimateData.from.trim())) {
      setError('Invalid from address format');
      return;
    }

    if (estimateData.data && !isValidHexData(estimateData.data.trim())) {
      setError('Invalid hex data format (must start with 0x)');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const txRequest = {
        to: estimateData.to,
        ...(estimateData.from && { from: estimateData.from }),
        ...(estimateData.value && { value: estimateData.value }),
        ...(estimateData.data && { data: estimateData.data }),
      };
      const response = await gasAPI.estimateGas(txRequest);
      setGasEstimate(response.data.data);
    } catch (err) {
      setError(err.response?.data?.error?.message || err.message || 'Failed to estimate gas');
      setGasEstimate(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>⛽ Gas Operations</h2>
      <p style={{ marginBottom: '20px', color: '#666' }}>
        Get current gas prices or estimate gas for a transaction.
      </p>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
        <button
          type="button"
          className={`button ${view === 'price' ? '' : 'button-secondary'}`}
          onClick={() => {
            setView('price');
            setGasEstimate(null);
            setError(null);
          }}
          style={view !== 'price' ? { background: '#e0e0e0', color: '#333' } : {}}
        >
          Gas Price
        </button>
        <button
          type="button"
          className={`button ${view === 'estimate' ? '' : 'button-secondary'}`}
          onClick={() => {
            setView('estimate');
            setGasPrice(null);
            setError(null);
          }}
          style={view !== 'estimate' ? { background: '#e0e0e0', color: '#333' } : {}}
        >
          Estimate Gas
        </button>
      </div>

      {view === 'price' && (
        <>
          <button className="button" onClick={handleGetGasPrice} disabled={loading}>
            {loading ? 'Loading...' : 'Get Gas Price'}
          </button>

          {gasPrice && !loading && (
            <div className="result">
              <h3>Current Gas Prices</h3>
              <div className="info-grid">
                {gasPrice.gasPrice && (
                  <div className="info-item">
                    <label>Gas Price</label>
                    <value>{gasPrice.gasPrice}</value>
                  </div>
                )}
                {gasPrice.maxFeePerGas && (
                  <div className="info-item">
                    <label>Max Fee Per Gas</label>
                    <value>{gasPrice.maxFeePerGas}</value>
                  </div>
                )}
                {gasPrice.maxPriorityFeePerGas && (
                  <div className="info-item">
                    <label>Max Priority Fee Per Gas</label>
                    <value>{gasPrice.maxPriorityFeePerGas}</value>
                  </div>
                )}
                {gasPrice.network && (
                  <div className="info-item">
                    <label>Network</label>
                    <value>{gasPrice.network}</value>
                  </div>
                )}
              </div>
            </div>
          )}
        </>
      )}

      {view === 'estimate' && (
        <form onSubmit={handleEstimateGas}>
          <div className="form-group">
            <label>Recipient Address (Required)</label>
            <input
              type="text"
              value={estimateData.to}
              onChange={(e) => setEstimateData({ ...estimateData, to: e.target.value })}
              placeholder="0x..."
              disabled={loading}
            />
          </div>
          <div className="form-group">
            <label>From Address (Optional)</label>
            <input
              type="text"
              value={estimateData.from}
              onChange={(e) => setEstimateData({ ...estimateData, from: e.target.value })}
              placeholder="0x..."
              disabled={loading}
            />
          </div>
          <div className="form-group">
            <label>Value in ETH (Optional)</label>
            <input
              type="text"
              value={estimateData.value}
              onChange={(e) => setEstimateData({ ...estimateData, value: e.target.value })}
              placeholder="0.1"
              disabled={loading}
            />
          </div>
          <div className="form-group">
            <label>Data (Optional, hex string)</label>
            <input
              type="text"
              value={estimateData.data}
              onChange={(e) => setEstimateData({ ...estimateData, data: e.target.value })}
              placeholder="0x..."
              disabled={loading}
            />
          </div>
          <button type="submit" className="button" disabled={loading}>
            {loading ? 'Estimating...' : 'Estimate Gas'}
          </button>
        </form>
      )}

      {error && (
        <div className="error">
          <strong>Error:</strong> {error}
        </div>
      )}

      {gasEstimate && !loading && (
        <div className="result">
          <h3>Gas Estimate</h3>
          <div className="info-grid">
            <div className="info-item">
              <label>Gas Estimate</label>
              <value>
                {gasEstimate.gasEstimate}
                <CopyButton text={gasEstimate.gasEstimate} label="gas estimate" />
              </value>
            </div>
            <div className="info-item">
              <label>Gas Estimate (Hex)</label>
              <value>
                {gasEstimate.gasEstimateHex}
                <CopyButton text={gasEstimate.gasEstimateHex} label="hex value" />
              </value>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default GasController;

