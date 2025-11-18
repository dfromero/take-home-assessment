import { useState } from 'react';
import { networkAPI } from '../services/api';
import CopyButton from './CopyButton';

function NetworkController() {
  const [networkInfo, setNetworkInfo] = useState(null);
  const [latestBlock, setLatestBlock] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [view, setView] = useState('info'); // 'info' or 'block'

  const handleGetNetworkInfo = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await networkAPI.getNetworkInfo();
      setNetworkInfo(response.data.data);
    } catch (err) {
      setError(err.response?.data?.error?.message || err.message || 'Failed to fetch network info');
      setNetworkInfo(null);
    } finally {
      setLoading(false);
    }
  };

  const handleGetLatestBlock = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await networkAPI.getLatestBlockNumber();
      setLatestBlock(response.data.data);
    } catch (err) {
      setError(err.response?.data?.error?.message || err.message || 'Failed to fetch latest block');
      setLatestBlock(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>🌐 Network Information</h2>
      <p style={{ marginBottom: '20px', color: '#666' }}>
        Get network information or the latest block number.
      </p>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
        <button
          type="button"
          className={`button ${view === 'info' ? '' : 'button-secondary'}`}
          onClick={() => {
            setView('info');
            setLatestBlock(null);
            setError(null);
          }}
          style={view !== 'info' ? { background: '#e0e0e0', color: '#333' } : {}}
        >
          Network Info
        </button>
        <button
          type="button"
          className={`button ${view === 'block' ? '' : 'button-secondary'}`}
          onClick={() => {
            setView('block');
            setNetworkInfo(null);
            setError(null);
          }}
          style={view !== 'block' ? { background: '#e0e0e0', color: '#333' } : {}}
        >
          Latest Block
        </button>
      </div>

      {view === 'info' && (
        <button className="button" onClick={handleGetNetworkInfo} disabled={loading}>
          {loading ? 'Loading...' : 'Get Network Info'}
        </button>
      )}

      {view === 'block' && (
        <button className="button" onClick={handleGetLatestBlock} disabled={loading}>
          {loading ? 'Loading...' : 'Get Latest Block Number'}
        </button>
      )}

      {error && (
        <div className="error">
          <strong>Error:</strong> {error}
        </div>
      )}

      {networkInfo && !loading && (
        <div className="result">
          <h3>Network Information</h3>
          <div className="info-grid">
            <div className="info-item">
              <label>Chain ID</label>
              <value>
                {networkInfo.chainId}
                <CopyButton text={networkInfo.chainId?.toString()} label="chain ID" />
              </value>
            </div>
            <div className="info-item">
              <label>Network Name</label>
              <value>{networkInfo.name}</value>
            </div>
            <div className="info-item">
              <label>Current Block</label>
              <value>
                {networkInfo.blockNumber}
                <CopyButton text={networkInfo.blockNumber?.toString()} label="block number" />
              </value>
            </div>
            <div className="info-item">
              <label>Block Timestamp</label>
              <value>{new Date(networkInfo.blockTimestamp * 1000).toLocaleString()}</value>
            </div>
            <div className="info-item">
              <label>RPC URL</label>
              <value>{networkInfo.rpcUrl}</value>
            </div>
            <div className="info-item">
              <label>Network</label>
              <value>{networkInfo.network}</value>
            </div>
          </div>
        </div>
      )}

      {latestBlock && !loading && (
        <div className="result">
          <h3>Latest Block Number</h3>
          <div className="info-grid">
            <div className="info-item">
              <label>Latest Block Number</label>
              <value>
                {latestBlock.latestBlockNumber}
                <CopyButton text={latestBlock.latestBlockNumber?.toString()} label="block number" />
              </value>
            </div>
            <div className="info-item">
              <label>Network</label>
              <value>{latestBlock.network}</value>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default NetworkController;

