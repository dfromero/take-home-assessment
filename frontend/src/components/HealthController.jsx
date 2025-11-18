import { useState, useEffect } from 'react';
import { healthAPI } from '../services/api';

function HealthController() {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const checkHealth = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await healthAPI.check();
      setStatus(response.data.data);
    } catch (err) {
      setError(err.response?.data?.error?.message || err.message || 'Failed to check health');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkHealth();
  }, []);

  return (
    <div className="card">
      <h2>🏥 Health Check</h2>
      <p style={{ marginBottom: '20px', color: '#666' }}>
        Check if the backend server is running and responding.
      </p>
      
      <button className="button" onClick={checkHealth} disabled={loading}>
        {loading ? 'Checking...' : 'Check Health'}
      </button>

      {loading && <div className="loading">Checking server status...</div>}

      {error && (
        <div className="error">
          <strong>Error:</strong> {error}
        </div>
      )}

      {status && !loading && (
        <div className="result">
          <h3>Server Status</h3>
          <div className="info-grid">
            <div className="info-item">
              <label>Status</label>
              <value>{status.status}</value>
            </div>
            <div className="info-item">
              <label>Message</label>
              <value>{status.message}</value>
            </div>
            {status.timestamp && (
              <div className="info-item">
                <label>Timestamp</label>
                <value>{new Date(status.timestamp).toLocaleString()}</value>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default HealthController;

