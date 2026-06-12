import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import {
  loadCartFromStorage,
  saveCartToStorage,
  clearCartFromStorage,
  isValidCartItem,
  validateCart,
  removeDuplicates,
  isLocalStorageAvailable,
} from '../utils/storageUtils.js';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const isMountedRef = useRef(true);

  /**
   * Load cart from localStorage on component mount
   * Only runs once to avoid unnecessary re-renders
   */
  useEffect(() => {
    const loadCart = async () => {
      try {
        const savedCart = loadCartFromStorage();
        if (isMountedRef.current) {
          setCart(savedCart);
          setIsLoaded(true);
        }
      } catch (error) {
        console.error('Error loading cart:', error);
        if (isMountedRef.current) {
          setIsLoaded(true);
        }
      }
    };

    loadCart();

    return () => {
      isMountedRef.current = false;
    };
  }, []); // Only run on mount

  /**
   * Persist cart to localStorage whenever it changes
   * Uses useCallback to maintain referential equality
   */
  useEffect(() => {
    if (!isLoaded) return; // Don't save until initial load is complete

    const saveCart = () => {
      if (isLocalStorageAvailable()) {
        const success = saveCartToStorage(cart);
        if (!success) {
          console.warn('Failed to persist cart to localStorage');
        }
      }
    };

    // Debounce saves to avoid excessive localStorage writes
    const timeoutId = setTimeout(saveCart, 500);

    return () => clearTimeout(timeoutId);
  }, [cart, isLoaded]);

  /**
   * Add product to cart with validation
   * @param {object} product - Product to add
   * @param {number} quantity - Quantity to add (default: 1)
   */
  const addToCart = useCallback((product, quantity = 1) => {
    if (!product || !product.id) {
      console.error('Invalid product:', product);
      return;
    }

    // Validate quantity
    if (!Number.isInteger(quantity) || quantity <= 0) {
      console.warn('Invalid quantity:', quantity);
      return;
    }

    setCart((prevCart) => {
      // Check for existing item
      const existingItem = prevCart.find((item) => item.id === product.id);

      if (existingItem) {
        // Update quantity for existing item
        const newQuantity = existingItem.quantity + quantity;
        const updated = prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: newQuantity } : item
        );
        console.log('Updated cart quantity for product:', product.id, 'New quantity:', newQuantity);
        return updated;
      }

      // Add new item to cart
      const cartItem = {
        id: product.id,
        name: product.name || 'Unknown Product',
        price: product.price || 0,
        imageURL: product.imageURL || '',
        category: product.category || '',
        description: product.description || '',
        quantity,
      };

      if (!isValidCartItem(cartItem)) {
        console.error('Invalid product data:', cartItem);
        return prevCart;
      }

      const updated = [...prevCart, cartItem];
      console.log('Added new item to cart:', cartItem);
      return updated;
    });
  }, []);

  /**
   * Remove product from cart
   * @param {string} productId - Product ID to remove
   */
  const removeFromCart = useCallback((productId) => {
    setCart((prevCart) => {
      const filtered = prevCart.filter((item) => item.id !== productId);
      console.log('Removed product from cart:', productId);
      return filtered;
    });
  }, []);

  /**
   * Update quantity for a product in cart
   * @param {string} productId - Product ID
   * @param {number} quantity - New quantity
   */
  const updateQuantity = useCallback((productId, quantity) => {
    // Validate quantity
    if (!Number.isInteger(quantity)) {
      console.warn('Invalid quantity (not an integer):', quantity);
      return;
    }

    if (quantity < 0) {
      console.warn('Quantity cannot be negative:', quantity);
      return;
    }

    setCart((prevCart) => {
      // Remove item if quantity is 0
      if (quantity === 0) {
        const filtered = prevCart.filter((item) => item.id !== productId);
        console.log('Removed product (qty=0):', productId);
        return filtered;
      }

      // Update quantity
      const updated = prevCart.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      );
      console.log('Updated quantity for product:', productId, 'New quantity:', quantity);
      return updated;
    });
  }, []);

  /**
   * Clear entire cart and remove from localStorage
   */
  const clearCart = useCallback(() => {
    setCart([]);
    clearCartFromStorage();
    console.log('Cart cleared');
  }, []);

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
