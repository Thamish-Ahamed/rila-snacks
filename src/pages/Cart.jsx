import { useCart } from '../context/CartContext.jsx';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, MessageCircle, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart, getCartTotal, getCartCount } = useCart();
  const [showCheckoutConfirm, setShowCheckoutConfirm] = useState(false);
  const [isCheckoutInProgress, setIsCheckoutInProgress] = useState(false);

  /**
   * Format cart items into a WhatsApp message
   * @returns {string} URL-encoded message
   */
  const formatCartMessage = () => {
    let message = "🛍️ *Order from RILA Store*\n\n";
    
    cart.forEach((item, index) => {
      const total = (item.price * item.quantity).toFixed(2);
      message += `${index + 1}. *${item.name}*\n   Qty: ${item.quantity} | ₹${item.price} each = ₹${total}\n\n`;
    });
    
    message += `━━━━━━━━━━━━━━━━━━\n`;
    message += `*Total Amount: ₹${getCartTotal().toFixed(2)}*\n\n`;
    message += `Please confirm this order. Thank you! 🙏`;
    
    return encodeURIComponent(message);
  };

  /**
   * Handle WhatsApp checkout with automatic cart clearing
   */
  const handleCheckout = () => {
    if (cart.length === 0) return;

    try {
      setIsCheckoutInProgress(true);
      
      // Create WhatsApp link
      const whatsappLink = `https://wa.me/919994676786?text=${formatCartMessage()}`;
      
      // Open WhatsApp in new tab
      const whatsappWindow = window.open(whatsappLink, '_blank', 'noopener,noreferrer');
      
      // Clear cart after checkout is initiated
      // Small delay to ensure window opens
      setTimeout(() => {
        clearCart();
        setShowCheckoutConfirm(false);
        setIsCheckoutInProgress(false);
        
        // Optional: Show success message
        if (whatsappWindow) {
          console.log('Order sent to WhatsApp successfully');
        }
      }, 500);
    } catch (error) {
      console.error('Checkout error:', error);
      setIsCheckoutInProgress(false);
      alert('Failed to open WhatsApp. Please try again.');
    }
  };

  return (
    <main className="min-h-screen bg-[#faf7f2] text-[#2f2418]">
      <Navbar />

      <section className="py-20 pt-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h1 className="text-3xl font-semibold text-[#2f2418] mb-8">Your Cart</h1>

          {cart.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-lg text-[#5d3d1c]/70 mb-6">Your cart is empty</p>
              <Link
                to="/"
                className="inline-flex items-center justify-center rounded-full bg-[#bf6e26] px-8 py-4 text-sm font-semibold text-white shadow-lg transition hover:bg-[#d67d24]"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="grid gap-12 lg:grid-cols-3">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 rounded-[16px] border border-[#ead8be] bg-white p-4 hover:shadow-md transition"
                    >
                      {/* Image */}
                      <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-[12px] bg-[#f9f6f0]">
                        <img
                          src={item.imageURL}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      {/* Details */}
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#bf6e26]">
                            {item.category}
                          </p>
                          <h3 className="mt-1 text-base font-bold text-[#2f2418]">{item.name}</h3>
                        </div>
                        <p className="text-sm font-semibold text-[#bf6e26]">₹{item.price}</p>
                      </div>

                      {/* Quantity & Remove */}
                      <div className="flex flex-col items-end justify-between">
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="rounded-full p-2 text-[#bf6e26] hover:bg-red-50 transition"
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>

                        {/* Quantity Controls */}
                        <div className="flex items-center gap-2 rounded-full border border-[#ead8be] bg-white px-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 text-[#5d3d1c] hover:text-[#bf6e26] transition"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="w-6 text-center text-sm font-semibold text-[#2f2418]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 text-[#5d3d1c] hover:text-[#bf6e26] transition"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary */}
              <div className="lg:col-span-1">
                <div className="rounded-[24px] border border-[#ead8be] bg-white p-6 sticky top-32">
                  <h2 className="text-lg font-bold text-[#2f2418] mb-4">Order Summary</h2>

                  <div className="space-y-3 mb-4 border-b border-[#f0e5d8] pb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#5d3d1c]">Subtotal</span>
                      <span className="font-semibold text-[#2f2418]">₹{getCartTotal()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[#5d3d1c]">Shipping</span>
                      <span className="font-semibold text-[#2f2418]">Calculated at checkout</span>
                    </div>
                  </div>

                  <div className="flex justify-between mb-6">
                    <span className="font-bold text-[#2f2418]">Total</span>
                    <span className="text-xl font-bold text-[#bf6e26]">₹{getCartTotal()}</span>
                  </div>

                  <button
                    onClick={() => setShowCheckoutConfirm(true)}
                    disabled={cart.length === 0 || isCheckoutInProgress}
                    className="flex items-center justify-center gap-2 rounded-full w-full bg-green-500 px-6 py-3 text-white font-semibold shadow-lg transition hover:bg-green-600 mb-3 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <MessageCircle className="h-5 w-5" />
                    {isCheckoutInProgress ? 'Processing...' : 'Checkout on WhatsApp'}
                  </button>

                  <Link
                    to="/"
                    className="flex items-center justify-center rounded-full w-full border border-[#ead8be] bg-white px-6 py-3 text-[#2f2418] font-semibold transition hover:bg-[#f9f6f0] mb-3"
                  >
                    Continue Shopping
                  </Link>

                  {cart.length > 0 && (
                    <button
                      onClick={clearCart}
                      className="w-full text-sm text-red-500 hover:text-red-600 font-semibold transition"
                    >
                      Clear Cart
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Checkout Confirmation Modal */}
      {showCheckoutConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="rounded-[24px] bg-white p-6 max-w-md w-full shadow-2xl animate-in">
            <div className="text-center mb-6">
              <div className="flex justify-center mb-4">
                <CheckCircle className="h-12 w-12 text-green-500" />
              </div>
              <h2 className="text-2xl font-bold text-[#2f2418] mb-2">Ready to Checkout?</h2>
              <p className="text-[#5d3d1c]">You'll be redirected to WhatsApp to confirm your order</p>
            </div>

            <div className="bg-[#f9f6f0] rounded-[12px] p-4 mb-6 max-h-48 overflow-y-auto">
              <p className="text-sm font-semibold text-[#2f2418] mb-3">Order Summary:</p>
              <ul className="space-y-2">
                {cart.map((item) => (
                  <li key={item.id} className="text-sm text-[#5d3d1c]">
                    <span className="font-semibold">{item.name}</span>
                    <br />
                    <span className="text-xs">Qty: {item.quantity} × ₹{item.price} = ₹{(item.price * item.quantity).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 pt-3 border-t border-[#ead8be]">
                <p className="text-sm font-bold text-[#bf6e26]">
                  Total: ₹{getCartTotal().toFixed(2)}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowCheckoutConfirm(false)}
                disabled={isCheckoutInProgress}
                className="flex-1 rounded-full border border-[#ead8be] bg-white px-4 py-3 text-[#2f2418] font-semibold transition hover:bg-[#f9f6f0] disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleCheckout}
                disabled={isCheckoutInProgress}
                className="flex-1 flex items-center justify-center gap-2 rounded-full bg-green-500 px-4 py-3 text-white font-semibold shadow-lg transition hover:bg-green-600 disabled:opacity-50"
              >
                <MessageCircle className="h-5 w-5" />
                {isCheckoutInProgress ? 'Opening...' : 'Proceed'}
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
