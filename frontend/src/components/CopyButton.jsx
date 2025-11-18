import { useState } from 'react';
import { copyToClipboard } from '../utils/clipboard';

function CopyButton({ text, label = 'Copy' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const success = await copyToClipboard(text);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="copy-button"
      title={`Copy ${label}`}
      style={{
        marginLeft: '8px',
        padding: '4px 8px',
        fontSize: '12px',
        background: copied ? '#27ae60' : '#3498db',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        transition: 'all 0.2s ease'
      }}
    >
      {copied ? '✓ Copied!' : '📋 Copy'}
    </button>
  );
}

export default CopyButton;
