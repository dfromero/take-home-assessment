import { useState } from 'react';
import { balanceAPI } from '../services/api';
import CopyButton from './CopyButton';
import { isValidEthereumAddress } from '../utils/validation';

function BalanceController() {
  const [address, setAddress] = useState('');
  const [balance, setBalance] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!address.trim()) {
      setError('Please enter an Ethereum address');
      return;
    }

    if (!isValidEthereumAddress(address.trim())) {
      setError('Invalid Ethereum address format');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const response = await balanceAPI.getBalance(address.trim());
      setBalance(response.data.data);
    } catch (err) {
      setError(err.response?.data?.error?.message || err.message || 'Failed to fetch balance');
      setBalance(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>💰 Balance Check</h2>
      <p style={{ marginBottom: '20px', color: '#666' }}>
        Get the ETH balance of any Ethereum address.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Ethereum Address</label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb"
            disabled={loading}
          />
        </div>
        <button type="submit" className="button" disabled={loading}>
          {loading ? 'Loading...' : 'Get Balance'}
        </button>
      </form>

      {error && (
        <div className="error">
          <strong>Error:</strong> {error}
        </div>
      )}

      {balance && !loading && (
        <div className="result">
          <h3>Balance Information</h3>
          <div className="info-grid">
            <div className="info-item">
              <label>Address</label>
              <value>
                {balance.address}
                <CopyButton text={balance.address} label="address" />
              </value>
            </div>
            <div className="info-item">
              <label>Balance (ETH)</label>
              <value>{parseFloat(balance.balance).toFixed(6)} ETH</value>
            </div>
            <div className="info-item">
              <label>Balance (Wei)</label>
              <value>{balance.balanceWei}</value>
            </div>
            <div className="info-item">
              <label>Network</label>
              <value>{balance.network}</value>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BalanceController;

