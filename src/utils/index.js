/**
 * Creates a URL path for a given page name
 * @param {string} pageName - The name of the page (e.g., "Home", "Services", "Contact")
 * @returns {string} - The URL path (e.g., "/", "/services", "/contact")
 */
export function createPageUrl(pageName) {
  // Remove any query parameters to get the base page name
  const [basePage, queryString] = pageName.split('?');
  
  // Convert page name to lowercase and create path
  const path = basePage.toLowerCase() === 'home' 
    ? '/' 
    : `/${basePage.toLowerCase().replace(/\s+/g, '-')}`;
  
  // Add query string if it exists
  return queryString ? `${path}?${queryString}` : path;
}

/**
 * Formats a number with commas (e.g., 1000 -> 1,000)
 * @param {number} num - The number to format
 * @returns {string} - Formatted number string
 */
export function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/**
 * Truncates text to a specified length
 * @param {string} text - The text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} - Truncated text with ellipsis if needed
 */
export function truncateText(text, maxLength = 100) {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
}

/**
 * Generates a slug from a string
 * @param {string} str - The string to convert to slug
 * @returns {string} - URL-friendly slug
 */
export function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Delays execution for specified milliseconds
 * @param {number} ms - Milliseconds to delay
 * @returns {Promise} - Promise that resolves after delay
 */
export function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Validates email format
 * @param {string} email - Email address to validate
 * @returns {boolean} - True if valid email format
 */
export function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Debounces a function call
 * @param {Function} func - Function to debounce
 * @param {number} wait - Milliseconds to wait
 * @returns {Function} - Debounced function
 */
export function debounce(func, wait = 300) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}