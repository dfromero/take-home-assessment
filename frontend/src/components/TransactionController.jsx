import { useState } from 'react';
import { transactionAPI } from '../services/api';
import CopyButton from './CopyButton';
import { isValidTransactionHash } from '../utils/validation';

function TransactionController() {
  const [txHash, setTxHash] = useState('');
  const [transaction, setTransaction] = useState(null);
  const [receipt, setReceipt] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [view, setView] = useState('transaction'); // 'transaction' or 'receipt'

  const handleGetTransaction = async () => {
    if (!txHash.trim()) {
      setError('Please enter a transaction hash');
      return;
    }

    if (!isValidTransactionHash(txHash.trim())) {
      setError('Invalid transaction hash format (must be 0x followed by 64 hex characters)');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const response = await transactionAPI.getTransaction(txHash.trim());
      setTransaction(response.data.data);
      setReceipt(null);
    } catch (err) {
      setError(err.response?.data?.error?.message || err.message || 'Failed to fetch transaction');
      setTransaction(null);
    } finally {
      setLoading(false);
    }
  };

  const handleGetReceipt = async () => {
    if (!txHash.trim()) {
      setError('Please enter a transaction hash');
      return;
    }

    if (!isValidTransactionHash(txHash.trim())) {
      setError('Invalid transaction hash format (must be 0x followed by 64 hex characters)');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const response = await transactionAPI.getTransactionReceipt(txHash.trim());
      setReceipt(response.data.data);
      setTransaction(null);
    } catch (err) {
      setError(err.response?.data?.error?.message || err.message || 'Failed to fetch receipt');
      setReceipt(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>📝 Transaction Lookup</h2>
      <p style={{ marginBottom: '20px', color: '#666' }}>
        Get transaction details or receipt by transaction hash.
      </p>

      <form onSubmit={(e) => {
        e.preventDefault();
        if (view === 'transaction') handleGetTransaction();
        else handleGetReceipt();
      }}>
        <div className="form-group">
          <label>Transaction Hash</label>
          <input
            type="text"
            value={txHash}
            onChange={(e) => setTxHash(e.target.value)}
            placeholder="0x..."
            disabled={loading}
          />
        </div>
        
        <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
          <button
            type="button"
            className={`button ${view === 'transaction' ? '' : 'button-secondary'}`}
            onClick={() => setView('transaction')}
            style={view !== 'transaction' ? { background: '#e0e0e0', color: '#333' } : {}}
          >
            Get Transaction
          </button>
          <button
            type="button"
            className={`button ${view === 'receipt' ? '' : 'button-secondary'}`}
            onClick={() => setView('receipt')}
            style={view !== 'receipt' ? { background: '#e0e0e0', color: '#333' } : {}}
          >
            Get Receipt
          </button>
        </div>

        <button type="submit" className="button" disabled={loading}>
          {loading ? 'Loading...' : view === 'transaction' ? 'Get Transaction' : 'Get Receipt'}
        </button>
      </form>

      {error && (
        <div className="error">
          <strong>Error:</strong> {error}
        </div>
      )}

      {transaction && !loading && (
        <div className="result">
          <h3>Transaction Details</h3>
          <div className="info-grid">
            <div className="info-item">
              <label>Hash</label>
              <value>
                {transaction.hash}
                <CopyButton text={transaction.hash} label="hash" />
              </value>
            </div>
            <div className="info-item">
              <label>From</label>
              <value>
                {transaction.from}
                <CopyButton text={transaction.from} label="address" />
              </value>
            </div>
            <div className="info-item">
              <label>To</label>
              <value>
                {transaction.to || 'Contract Creation'}
                {transaction.to && <CopyButton text={transaction.to} label="address" />}
              </value>
            </div>
            <div className="info-item">
              <label>Value (ETH)</label>
              <value>{transaction.value} ETH</value>
            </div>
            <div className="info-item">
              <label>Block Number</label>
              <value>{transaction.blockNumber || 'Pending'}</value>
            </div>
            <div className="info-item">
              <label>Confirmations</label>
              <value>{transaction.confirmations || 0}</value>
            </div>
            <div className="info-item">
              <label>Gas Limit</label>
              <value>{transaction.gasLimit}</value>
            </div>
            {transaction.gasPrice && (
              <div className="info-item">
                <label>Gas Price</label>
                <value>{transaction.gasPrice}</value>
              </div>
            )}
          </div>
        </div>
      )}

      {receipt && !loading && (
        <div className="result">
          <h3>Transaction Receipt</h3>
          <div className="info-grid">
            <div className="info-item">
              <label>Transaction Hash</label>
              <value>
                {receipt.transactionHash}
                <CopyButton text={receipt.transactionHash} label="hash" />
              </value>
            </div>
            <div className="info-item">
              <label>Block Number</label>
              <value>{receipt.blockNumber}</value>
            </div>
            <div className="info-item">
              <label>Block Hash</label>
              <value>{receipt.blockHash}</value>
            </div>
            <div className="info-item">
              <label>From</label>
              <value>{receipt.from}</value>
            </div>
            <div className="info-item">
              <label>To</label>
              <value>{receipt.to || 'Contract Creation'}</value>
            </div>
            <div className="info-item">
              <label>Gas Used</label>
              <value>{receipt.gasUsed}</value>
            </div>
            <div className="info-item">
              <label>Status</label>
              <value>{receipt.status === 1 ? '✅ Success' : '❌ Failed'}</value>
            </div>
            <div className="info-item">
              <label>Confirmations</label>
              <value>{receipt.confirmations}</value>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TransactionController;

