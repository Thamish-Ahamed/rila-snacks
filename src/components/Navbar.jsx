import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ShoppingBag, Heart, Search, User } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'Categories', href: '#categories' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { getCartCount } = useCart();
  const cartCount = getCartCount();

  const handleSearchClick = () => {
    // Scroll to products section and focus search input
    const searchInput = document.querySelector('input[placeholder="Search snacks"]');
    if (searchInput) {
      searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => searchInput.focus(), 600);
    } else {
      // Fallback: scroll to products section
      const productsSection = document.getElementById('products');
      if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="sticky top-10 z-40 border-b border-[#ead8be] bg-[#fffdf8]/95 backdrop-blur-xl shadow-lg">
      
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
        
        {/* Mobile Menu Button */}
        <button
          type="button"
          className="inline-flex rounded-full border border-[#e9d5b7] bg-white p-2 text-[#5d3d1c] transition hover:bg-[#f7ede0] lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle mobile menu"
        >
          {open ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>

        {/* Logo */}
        {/* Logo */}
<Link
  to="/"
  className="flex flex-col items-center justify-center flex-shrink-0"
>
  <img
    src="/img/logo.jpeg"
    alt="RILA Snacks"
    className="h-14 sm:h-16 lg:h-20 w-auto object-contain transition-transform duration-300 hover:scale-105"
  />

  <span className="hidden sm:block mt-1 text-xs font-semibold uppercase tracking-[0.15em] text-[#bf6e26]">
    The Healthy Choice
  </span>
</Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex lg:flex-1 lg:justify-center">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="group relative text-xs font-bold uppercase tracking-[0.12em] text-[#2f2418] transition duration-300 hover:text-[#bf6e26]"
            >
              {item.label}

              <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-[#bf6e26] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Desktop Icons */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            onClick={handleSearchClick}
            type="button"
            className="rounded-full border border-[#e9d5b7] bg-white p-3 text-[#5d3d1c] transition-all duration-300 hover:bg-[#f7ede0] hover:text-[#bf6e26]"
            aria-label="Search"
          >
            <Search className="h-5 w-5" />
          </button>

          <Link
            to="/admin/login"
            className="rounded-full border border-[#e9d5b7] bg-white p-3 text-[#5d3d1c] transition-all duration-300 hover:bg-[#f7ede0] hover:text-[#bf6e26]"
            aria-label="Admin Login"
          >
            <User className="h-5 w-5" />
          </Link>

          <button
            type="button"
            className="rounded-full border border-[#e9d5b7] bg-white p-3 text-[#5d3d1c] transition-all duration-300 hover:bg-[#f7ede0] hover:text-[#bf6e26]"
            aria-label="Wishlist"
          >
            <Heart className="h-5 w-5" />
          </button>

          <Link
            to="/cart"
            className="relative rounded-full border border-[#e9d5b7] bg-white p-3 text-[#5d3d1c] transition-all duration-300 hover:bg-[#f7ede0] hover:text-[#bf6e26]"
            aria-label="Shopping cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#bf6e26] text-xs font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile Icons */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={handleSearchClick}
            type="button"
            className="rounded-full border border-[#e9d5b7] bg-white p-2 text-[#5d3d1c] transition hover:bg-[#f7ede0]"
            aria-label="Search"
          >
            <Search className="h-5 w-5" />
          </button>

          <button
            type="button"
            className="rounded-full border border-[#e9d5b7] bg-white p-2 text-[#5d3d1c] transition hover:bg-[#f7ede0]"
            aria-label="Wishlist"
          >
            <Heart className="h-5 w-5" />
          </button>

          <Link
            to="/cart"
            className="relative rounded-full border border-[#e9d5b7] bg-white p-2 text-[#5d3d1c] transition hover:bg-[#f7ede0]"
            aria-label="Shopping cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#bf6e26] text-[0.65rem] font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-[#ead8be] bg-[#fffdf8] px-5 py-5 lg:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg border border-[#e9d5b7] bg-white px-4 py-3 text-sm font-medium text-[#2f2418] transition hover:bg-[#f7ede0]"
              >
                {item.label}
              </a>
            ))}

            <Link
              to="/cart"
              onClick={() => setOpen(false)}
              className="rounded-lg border border-[#e9d5b7] bg-white px-4 py-3 text-center text-sm font-semibold text-[#bf6e26] transition hover:bg-[#f7ede0]"
            >
              View Cart {cartCount > 0 && `(${cartCount})`}
            </Link>

            <Link
              to="/admin/login"
              onClick={() => setOpen(false)}
              className="rounded-lg border border-[#e9d5b7] bg-white px-4 py-3 text-center text-sm font-medium text-[#2f2418] transition hover:bg-[#f7ede0]"
            >
              Admin Login
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}