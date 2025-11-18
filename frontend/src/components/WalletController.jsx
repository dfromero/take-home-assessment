import { useState } from 'react';
import { walletAPI } from '../services/api';
import CopyButton from './CopyButton';
import { isValidEthereumAddress } from '../utils/validation';

/**
 * WalletController Component
 *
 * ⚠️  SECURITY NOTE: Transaction sending removed
 *
 * The "Send Transaction" functionality has been permanently removed due to
 * critical security concerns with transmitting private keys over HTTP.
 *
 * ✅ For secure transaction signing, integrate:
 *    - MetaMask: window.ethereum.request({method: 'eth_sendTransaction', params: [...]})
 *    - WalletConnect: https://walletconnect.com/
 *    - Web3Modal: https://web3modal.com/
 *
 * These solutions keep private keys secure in the user's wallet, never exposing
 * them to your application or transmitting them over the network.
 */
function WalletController() {
  const [address, setAddress] = useState('');
  const [walletInfo, setWalletInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGetWalletInfo = async (e) => {
    e?.preventDefault();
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
      const response = await walletAPI.getWalletInfo(address.trim());
      setWalletInfo(response.data.data);
    } catch (err) {
      setError(err.response?.data?.error?.message || err.message || 'Failed to fetch wallet info');
      setWalletInfo(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>👛 Wallet Information</h2>
      <p style={{ marginBottom: '20px', color: '#666' }}>
        Query wallet balance and transaction count for any Ethereum address.
      </p>

      <form onSubmit={handleGetWalletInfo}>
        <div className="form-group">
          <label>Ethereum Address</label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="0x..."
            disabled={loading}
          />
        </div>
        <button type="submit" className="button" disabled={loading}>
          {loading ? 'Loading...' : 'Get Wallet Info'}
        </button>
      </form>

      {error && (
        <div className="error">
          <strong>Error:</strong> {error}
        </div>
      )}

      {walletInfo && !loading && (
        <div className="result">
          <h3>Wallet Information</h3>
          <div className="info-grid">
            <div className="info-item">
              <label>Address</label>
              <value>
                {walletInfo.address}
                <CopyButton text={walletInfo.address} label="address" />
              </value>
            </div>
            <div className="info-item">
              <label>Balance (ETH)</label>
              <value>{parseFloat(walletInfo.balance).toFixed(6)} ETH</value>
            </div>
            <div className="info-item">
              <label>Transaction Count</label>
              <value>{walletInfo.transactionCount}</value>
            </div>
            <div className="info-item">
              <label>Network</label>
              <value>{walletInfo.network}</value>
            </div>
          </div>
        </div>
      )}

      {/* Information box about secure transaction signing */}
      <div style={{
        marginTop: '20px',
        padding: '15px',
        background: '#f0f7ff',
        border: '1px solid #0066cc',
        borderRadius: '5px'
      }}>
        <h4 style={{ margin: '0 0 10px 0', color: '#0066cc' }}>
          🔒 Secure Transaction Signing
        </h4>
        <p style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#333' }}>
          For security, transaction sending has been removed from this interface.
          To send transactions securely, integrate with:
        </p>
        <ul style={{ margin: '0', paddingLeft: '20px', fontSize: '14px', color: '#333' }}>
          <li><strong>MetaMask</strong> - Browser wallet extension</li>
          <li><strong>WalletConnect</strong> - Mobile wallet integration</li>
          <li><strong>Web3Modal</strong> - Universal wallet connection</li>
        </ul>
        <p style={{ margin: '10px 0 0 0', fontSize: '13px', color: '#666', fontStyle: 'italic' }}>
          These solutions keep your private keys secure and never expose them to applications.
        </p>
      </div>
    </div>
  );
}

export default WalletController;
