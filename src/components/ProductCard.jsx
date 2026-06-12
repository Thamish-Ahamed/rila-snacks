import { motion } from 'framer-motion';
import { Star, ShoppingBag, Check } from 'lucide-react';
import { useState, useRef } from 'react';
import { useCart } from '../context/CartContext.jsx';

export default function ProductCard({ product }) {
  const { addToCart, cart } = useCart();
  const [showAdded, setShowAdded] = useState(false);
  const addingRef = useRef(false);

  // Check if product is already in cart
  const isInCart = cart.some(item => item.id === product.id);

  const handleAddToCart = (e) => {
    // Prevent any default behavior
    if (e) {
      e.preventDefault?.();
      e.stopPropagation?.();
    }
    
    // Check if already processing or out of stock
    if (addingRef.current || !product.inStock) return;
    
    addingRef.current = true;
    
    try {
      console.log('Adding product to cart:', product.id, product.name);
      addToCart(product, 1);
      setShowAdded(true);
      
      setTimeout(() => {
        addingRef.current = false;
      }, 1000);
    } catch (error) {
      console.error('Error adding to cart:', error);
      addingRef.current = false;
    }
  };

  return (
    <motion.article
      layout
      whileHover={{ y: -8 }}
      pointerEvents="auto"
      className="group flex h-full flex-col overflow-hidden rounded-[32px] border border-[#ead8be] bg-white shadow-sm hover:shadow-lg transition duration-300"
    >
      <div className="relative overflow-hidden bg-[#f9f6f0]">
        <img 
          src={product.imageURL} 
          alt={product.name} 
          className="h-72 w-full object-cover transition duration-700 group-hover:scale-110" 
        />
        <div className="absolute inset-x-0 top-4 flex justify-between px-5">
          {product.bestSeller && (
            <span className="rounded-full bg-[#bf6e26]/90 px-3 py-2 text-[0.7rem] uppercase tracking-[0.2em] font-semibold text-white shadow-md">
              ⭐ Best Seller
            </span>
          )}
          <span className={`rounded-full px-3 py-2 text-[0.7rem] uppercase font-medium ml-auto ${product.inStock ? 'bg-green-100/90 text-green-700' : 'bg-red-100/90 text-red-700'}`}>
            {product.inStock ? '✓ In Stock' : '✗ Out of Stock'}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#bf6e26]">{product.category}</p>
          <h3 className="mt-2 text-lg font-bold text-[#2f2418] line-clamp-2">{product.name}</h3>
        </div>

        <p className="text-sm leading-6 text-[#5d3d1c]/80 line-clamp-2">{product.description}</p>

        <div className="mt-auto pt-2 border-t border-[#f0e5d8] flex items-end justify-between gap-4">
          <div>
            <p className="text-2xl font-bold text-[#bf6e26]">₹{product.price}</p>
            <div className="mt-2 inline-flex items-center gap-1.5 text-[#bf6e26]">
              <Star className="h-4 w-4 fill-current" /> 
              <span className="text-sm font-semibold">4.9</span>
            </div>
          </div>
          <button 
            onClick={handleAddToCart}
            onPointerDown={(e) => e.preventDefault()}
            disabled={!product.inStock || isInCart}
            type="button"
            className={`pointer-events-auto cursor-pointer rounded-full px-5 py-3 text-sm font-bold text-white shadow-md transition flex items-center gap-2 group/btn select-none ${
              isInCart
                ? 'bg-green-500 hover:bg-green-600'
                : product.inStock
                ? 'bg-[#bf6e26] hover:bg-[#d67d24] hover:shadow-lg active:scale-95'
                : 'bg-gray-400 cursor-not-allowed'
            }`}
          >
            {isInCart ? (
              <>
                <Check className="h-4 w-4" />
                Added
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4 transition group-hover/btn:scale-110" />
                Add
              </>
            )}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
