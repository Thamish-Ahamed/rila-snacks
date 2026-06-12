import { motion } from 'framer-motion';

export default function CategorySection() {
  const categories = [
    {
      name: 'Sweets',
      image: '/img/p5.jpeg',
    },
    {
      name: 'Savories',
      image: '/img/r2.jpeg',
    },
    {
      name: 'Jelly',
      image: '/img/r1.jpeg',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="mb-16 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-[#bf6e26] font-semibold">Shop by Category</p>
        <h2 className="mt-4 text-4xl font-bold text-[#2f2418]">Explore Our Collections</h2>
        <p className="mt-3 text-lg text-[#5d3d1c]/75 max-w-2xl mx-auto">Discover our handpicked range of traditional snacks and premium treats</p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.02 }}
            className="group relative h-80 overflow-hidden rounded-[32px] border border-[#ead8be] bg-white shadow-md hover:shadow-lg cursor-pointer transition duration-300"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <h3 className="text-2xl font-bold text-white">{cat.name}</h3>
              <p className="mt-3 text-xs text-white/70 group-hover:text-white transition">View Products →</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
