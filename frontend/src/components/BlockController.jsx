import { useState } from 'react';
import { blockAPI } from '../services/api';
import CopyButton from './CopyButton';
import { isValidBlockNumber } from '../utils/validation';

function BlockController() {
  const [blockNumber, setBlockNumber] = useState('');
  const [block, setBlock] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [view, setView] = useState('specific'); // 'specific' or 'latest'

  const handleGetBlock = async () => {
    if (view === 'latest') {
      setLoading(true);
      setError(null);
      try {
        const response = await blockAPI.getLatestBlock();
        setBlock(response.data.data);
      } catch (err) {
        setError(err.response?.data?.error?.message || err.message || 'Failed to fetch latest block');
        setBlock(null);
      } finally {
        setLoading(false);
      }
    } else {
      if (!blockNumber.trim()) {
        setError('Please enter a block number');
        return;
      }

      if (!isValidBlockNumber(blockNumber.trim())) {
        setError('Invalid block number (must be a positive integer)');
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const response = await blockAPI.getBlock(blockNumber.trim());
        setBlock(response.data.data);
      } catch (err) {
        setError(err.response?.data?.error?.message || err.message || 'Failed to fetch block');
        setBlock(null);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="card">
      <h2>🧱 Block Information</h2>
      <p style={{ marginBottom: '20px', color: '#666' }}>
        Get information about a specific block or the latest block.
      </p>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
        <button
          type="button"
          className={`button ${view === 'specific' ? '' : 'button-secondary'}`}
          onClick={() => {
            setView('specific');
            setBlock(null);
          }}
          style={view !== 'specific' ? { background: '#e0e0e0', color: '#333' } : {}}
        >
          Specific Block
        </button>
        <button
          type="button"
          className={`button ${view === 'latest' ? '' : 'button-secondary'}`}
          onClick={() => {
            setView('latest');
            setBlock(null);
          }}
          style={view !== 'latest' ? { background: '#e0e0e0', color: '#333' } : {}}
        >
          Latest Block
        </button>
      </div>

      {view === 'specific' && (
        <form onSubmit={(e) => {
          e.preventDefault();
          handleGetBlock();
        }}>
          <div className="form-group">
            <label>Block Number</label>
            <input
              type="number"
              value={blockNumber}
              onChange={(e) => setBlockNumber(e.target.value)}
              placeholder="18000000"
              disabled={loading}
            />
          </div>
          <button type="submit" className="button" disabled={loading}>
            {loading ? 'Loading...' : 'Get Block'}
          </button>
        </form>
      )}

      {view === 'latest' && (
        <button className="button" onClick={handleGetBlock} disabled={loading}>
          {loading ? 'Loading...' : 'Get Latest Block'}
        </button>
      )}

      {error && (
        <div className="error">
          <strong>Error:</strong> {error}
        </div>
      )}

      {block && !loading && (
        <div className="result">
          <h3>Block Information</h3>
          <div className="info-grid">
            <div className="info-item">
              <label>Block Number</label>
              <value>
                {block.number}
                <CopyButton text={block.number?.toString()} label="block number" />
              </value>
            </div>
            <div className="info-item">
              <label>Block Hash</label>
              <value>
                {block.hash}
                <CopyButton text={block.hash} label="hash" />
              </value>
            </div>
            <div className="info-item">
              <label>Timestamp</label>
              <value>{new Date(block.timestamp * 1000).toLocaleString()}</value>
            </div>
            <div className="info-item">
              <label>Transactions</label>
              <value>{block.transactions}</value>
            </div>
            <div className="info-item">
              <label>Gas Used</label>
              <value>{block.gasUsed}</value>
            </div>
            <div className="info-item">
              <label>Gas Limit</label>
              <value>{block.gasLimit}</value>
            </div>
            {block.network && (
              <div className="info-item">
                <label>Network</label>
                <value>{block.network}</value>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default BlockController;

