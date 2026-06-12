import { motion } from 'framer-motion';
import { Star, ShoppingBag } from 'lucide-react';

export default function BestSellersSection() {
  const bestSellers = [
    {
      id: 'murukku',
      name: 'Murukku',
      price: 165,
      rating: 4.9,
      reviews: 342,
      image: '/img/p1.jpeg',
      badge: 'Fresh Today',
    },
    {
      id: 'mixture',
      name: 'Mixture',
      price: 210,
      rating: 4.8,
      reviews: 289,
      image: '/img/p2.jpeg',
      badge: 'Best Seller',
    },
    {
      id: 'mysore-pak',
      name: 'Mysore Pak',
      price: 250,
      rating: 5,
      reviews: 401,
      image: '/img/p4.jpeg',
      badge: 'Premium',
    },
    {
      id: 'laddu',
      name: 'Laddu',
      price: 220,
      rating: 4.9,
      reviews: 356,
      image: '/img/p3.jpeg',
      badge: 'Popular',
    },
  ];

  return (
    <section className="py-24 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-[#bf6e26] mb-4">Top Picks</p>
          <h2 className="text-5xl font-bold text-[#2f2418]">Customer Favorites</h2>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide">
          {bestSellers.map((product, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="group flex-shrink-0 w-80 rounded-[28px] border border-border bg-white/95 p-5 shadow-sm transition hover:border-amber-300/40 hover:shadow-md"
            >
              <div className="relative overflow-hidden rounded-[24px] bg-amber-200/10 mb-5">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-64 w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4">
                  <span className="rounded-full bg-amber-300/20 backdrop-blur-lg px-4 py-2 text-xs uppercase font-semibold text-amber-100 border border-amber-300/30">
                    {product.badge}
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-bold text-[#2f2418]">{product.name}</h3>

              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 fill-amber-300 text-amber-300" />
                  <span className="text-sm font-semibold text-[#5d3d1c]">{product.rating}</span>
                  <span className="text-xs text-[#5d3d1c]/70">({product.reviews})</span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <p className="text-2xl font-bold text-[#b66b1f]">₹{product.price}</p>
                <button className="rounded-full bg-amber-300 p-3 text-charcoal transition hover:bg-amber-200 hover:-translate-y-1">
                  <ShoppingBag className="h-5 w-5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
