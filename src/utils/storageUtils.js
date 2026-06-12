/**
 * Storage Utility Functions for Cart Persistence
 * Handles localStorage operations with error handling and data validation
 */

const STORAGE_KEY = 'rilaCart_v2'; // Versioned to avoid conflicts

/**
 * Validates if localStorage is available in the browser
 * @returns {boolean} True if localStorage is accessible
 */
export const isLocalStorageAvailable = () => {
  try {
    const test = '__localStorage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch (error) {
    console.warn('localStorage is not available:', error);
    return false;
  }
};

/**
 * Validates cart item structure
 * @param {object} item - Cart item to validate
 * @returns {boolean} True if item has required fields
 */
export const isValidCartItem = (item) => {
  if (!item || typeof item !== 'object') return false;
  
  const requiredFields = ['id', 'name', 'price', 'quantity'];
  const hasAllFields = requiredFields.every(field => field in item);
  
  if (!hasAllFields) {
    console.warn('Invalid cart item - missing required fields:', item);
    return false;
  }

  // Additional validation
  if (typeof item.id !== 'string' || !item.id.trim()) {
    console.warn('Invalid item ID:', item.id);
    return false;
  }

  if (typeof item.price !== 'number' || item.price < 0) {
    console.warn('Invalid item price:', item.price);
    return false;
  }

  if (typeof item.quantity !== 'number' || item.quantity <= 0) {
    console.warn('Invalid item quantity:', item.quantity);
    return false;
  }

  return true;
};

/**
 * Validates entire cart data structure
 * @param {array} cart - Cart array to validate
 * @returns {array} Validated cart items
 */
export const validateCart = (cart) => {
  if (!Array.isArray(cart)) {
    console.warn('Cart is not an array:', cart);
    return [];
  }

  const validatedCart = cart.filter(item => isValidCartItem(item));
  
  if (validatedCart.length !== cart.length) {
    console.warn(`Removed ${cart.length - validatedCart.length} invalid items from cart`);
  }

  return validatedCart;
};

/**
 * Removes duplicate items from cart (keeps first occurrence)
 * @param {array} cart - Cart array
 * @returns {array} Cart without duplicates
 */
export const removeDuplicates = (cart) => {
  const seen = new Set();
  return cart.filter(item => {
    if (seen.has(item.id)) {
      console.warn(`Removed duplicate item: ${item.id}`);
      return false;
    }
    seen.add(item.id);
    return true;
  });
};

/**
 * Saves cart to localStorage with error handling
 * @param {array} cart - Cart array to save
 * @returns {boolean} True if save was successful
 */
export const saveCartToStorage = (cart) => {
  if (!isLocalStorageAvailable()) {
    return false;
  }

  try {
    const validatedCart = validateCart(cart);
    const uniqueCart = removeDuplicates(validatedCart);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(uniqueCart));
    return true;
  } catch (error) {
    console.error('Failed to save cart to localStorage:', error);
    // If quota exceeded, try to clear old data
    if (error.name === 'QuotaExceededError') {
      console.warn('localStorage quota exceeded');
    }
    return false;
  }
};

/**
 * Retrieves cart from localStorage with validation
 * @returns {array} Cart array or empty array if failed
 */
export const loadCartFromStorage = () => {
  if (!isLocalStorageAvailable()) {
    return [];
  }

  try {
    const savedCart = localStorage.getItem(STORAGE_KEY);
    
    if (!savedCart) {
      return [];
    }

    const parsedCart = JSON.parse(savedCart);
    const validatedCart = validateCart(parsedCart);
    
    return validatedCart;
  } catch (error) {
    console.error('Failed to load cart from localStorage:', error);
    // If corrupted, clear it
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.error('Failed to remove corrupted cart:', e);
    }
    return [];
  }
};

/**
 * Clears cart from localStorage
 * @returns {boolean} True if clear was successful
 */
export const clearCartFromStorage = () => {
  if (!isLocalStorageAvailable()) {
    return false;
  }

  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Failed to clear cart from localStorage:', error);
    return false;
  }
};

/**
 * Gets size of cart data in bytes
 * @returns {number} Size in bytes
 */
export const getStorageSize = () => {
  if (!isLocalStorageAvailable()) {
    return 0;
  }

  try {
    const savedCart = localStorage.getItem(STORAGE_KEY);
    return savedCart ? new Blob([savedCart]).size : 0;
  } catch (error) {
    return 0;
  }
};
