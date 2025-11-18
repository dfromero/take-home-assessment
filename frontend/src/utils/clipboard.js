/**
 * Copy text to clipboard with fallback support
 * @param {string} text - Text to copy
 * @returns {Promise<boolean>} - Success status
 */
export const copyToClipboard = async (text) => {
  try {
    // Modern Clipboard API (preferred)
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }

    // Fallback for older browsers or non-HTTPS
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    const successful = document.execCommand('copy');
    document.body.removeChild(textArea);

    return successful;
  } catch (err) {
    console.error('Failed to copy text:', err);
    return false;
  }
};

/**
 * Format text for display (truncate if too long)
 * @param {string} text - Text to format
 * @param {number} maxLength - Maximum length before truncation
 * @returns {string} - Formatted text
 */
export const formatForDisplay = (text, maxLength = 50) => {
  if (!text || text.length <= maxLength) return text;

  const start = text.substring(0, 10);
  const end = text.substring(text.length - 8);
  return `${start}...${end}`;
};
