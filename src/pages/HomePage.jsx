import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import ProductCard from '../components/ProductCard.jsx';
import GalleryGrid from '../components/GalleryGrid.jsx';
import ReviewCard from '../components/ReviewCard.jsx';
import WhatsAppFab from '../components/WhatsAppFab.jsx';
import CategorySection from '../components/CategorySection.jsx';
import BestSellersSection from '../components/BestSellersSection.jsx';
import WhyChooseUs from '../components/WhyChooseUs.jsx';
import useProducts from '../hooks/useProducts.jsx';

const testimonials = [
  { name: 'Priya', location: 'Chennai', rating: 5, text: 'The Jaggery Sesame Balls are incredible! Rich, nutty flavor and I love knowing they\'re packed with calcium. A guilt-free indulgence.' },
  { name: 'Arjun', location: 'Bengaluru', rating: 5, text: 'Jaggery Black Gram Laddus are my go-to protein snack. Tastes amazing and I feel the nutritional difference. Highly recommend!' },
  { name: 'Divya', location: 'Hyderabad', rating: 5, text: 'The Jaggery Coconut Balls are pure heaven! Fresh coconut taste, naturally sweet, and no refined sugar. Perfect for my family.' },
];

const categories = ['All', 'Savory Crunch', 'Snack Mix', 'Crisps', 'Sweet Delights', 'Premium Sweets'];

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const { products, loading } = useProducts(search, category);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      alert('Please fill in all fields');
      return;
    }

    const whatsappMessage = `Hello Rila Snacks!\n\nName: ${contactName}\nEmail: ${contactEmail}\n\nMessage: ${contactMessage}`;
    const whatsappUrl = `https://wa.me/919994676786?text=${encodeURIComponent(whatsappMessage)}`;
    
    window.open(whatsappUrl, '_blank');
    
    // Reset form
    setContactName('');
    setContactEmail('');
    setContactMessage('');
  };

  return (
    <main className="relative overflow-hidden bg-[#faf7f2] text-[#2f2418]">
      <Navbar />

      <section id="home" className="relative overflow-hidden bg-[#faf7f2] section-pattern pb-24 pt-28">
        <div className="absolute inset-x-0 top-0 h-[460px] bg-[radial-gradient(circle_at_top,_rgba(240,138,36,0.18),_transparent_60%)] opacity-70" />
        <div className="absolute left-10 top-28 h-28 w-28 rounded-full bg-[#f4c26b]/20 blur-3xl" />
        <div className="absolute right-10 top-24 h-20 w-20 rounded-full bg-[#bf6e26]/20 blur-3xl" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.95fr_0.9fr] lg:items-center">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative z-10">
              <span className="inline-flex rounded-full border border-[#eed9c0] bg-white/90 px-4 py-2 text-xs uppercase tracking-[0.35em] text-[#8d5a33]">
                Fresh snacks made daily
              </span>
              <h1 className="mt-6 max-w-3xl text-5xl font-serif font-semibold leading-tight tracking-tight text-[#2f2418] sm:text-6xl">
                Premium Snacks Crafted For Every Occasion
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5d3d1c]/85">
                Shop handmade sweets and savory treats prepared with fresh ingredients, traditional recipes, and a premium presentation for gifting or everyday indulgence.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href="#products"
                  className="inline-flex items-center justify-center rounded-full bg-[#bf6e26] px-8 py-4 text-sm font-semibold text-white shadow-lg transition hover:bg-[#d67d24]"
                >
                  Explore Products
                </a>
                <a
                  href="https://wa.me/919994676786?text=Hello%20Rila%20Snacks%2C%20I%20would%20like%20to%20order."
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-[#e9d5b7] bg-white px-8 py-4 text-sm font-semibold text-[#2f2418] transition hover:border-[#bf6e26] hover:text-[#bf6e26]"
                >
                  Order on WhatsApp
                </a>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="relative z-10">
              <div className="relative overflow-hidden rounded-[44px] border border-[#ead8be] bg-white shadow-glow">
                <img
                  src="/img/r2.jpeg"
                  alt="Premium South Indian snacks"
                  className="h-[520px] w-full object-cover"
                />
                <div className="absolute bottom-6 left-6 rounded-3xl bg-white/90 p-5 shadow-sm backdrop-blur-sm">
                  <p className="text-xs uppercase tracking-[0.35em] text-[#bf6e26]">Handmade Selection</p>
                  <p className="mt-2 text-2xl font-semibold text-[#2f2418]">The Coconut Treat You'll Crave Again.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <WhyChooseUs />

      <section id="products" className="border-t border-[#ead8be] bg-[#ffffff] py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.32em] text-[#bf6e26]">Featured Products</p>
              <h2 className="mt-3 text-4xl font-semibold text-[#2f2418]">Discover handcrafted sweets and savory favorites</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-[minmax(0,300px)_minmax(0,260px)]">
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search snacks"
                className="w-full rounded-full border border-[#ead8be] bg-white px-5 py-3 text-sm text-[#2f2418] outline-none placeholder:text-[#917251] shadow-sm"
              />
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="w-full rounded-full border border-[#ead8be] bg-white px-5 py-3 text-sm text-[#2f2418] outline-none shadow-sm"
              >
                {categories.map((option) => (
                  <option key={option} value={option} className="bg-white text-[#2f2418]">
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {loading
              ? Array.from({ length: 6 }).map((_, idx) => (
                  <div key={idx} className="h-96 rounded-[32px] bg-white p-6 shadow-sm animate-pulse" />
                ))
              : products.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>

      <section id="categories" className="bg-[#f8f2e8] py-24">
        <CategorySection />
      </section>

      <section id="about" className="border-t border-[#ead8be] bg-[#ffffff] py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.95fr_0.9fr] lg:items-center">
          <div className="space-y-8 rounded-[40px] border border-[#ead8be] bg-white p-10 shadow-glow">
            <p className="text-sm uppercase tracking-[0.3em] text-[#bf6e26]">About Us</p>
            <h2 className="text-4xl font-semibold text-[#2f2418]">Rila Healthy Choice brings you the pure goodness of traditional jaggery with a modern touch.</h2>
            <div className="space-y-4 text-[#5d3d1c]/80">
              <p>
                From classic jaggery and jaggery powder to specialty blends and organic variants, we craft natural sweeteners and healthy snacks for every preference. We're committed to quality, transparency, and making wholesome choices accessible to all.
              </p>
              <p>
                Every product is carefully crafted with fresh, locally-sourced ingredients, following traditional recipes combined with modern quality standards. Our mission is to bring the heritage and health benefits of jaggery to your everyday life.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-[#fff4e7] p-6">
                <p className="font-semibold text-[#2f2418]">Pure & Natural</p>
                <p className="mt-2 text-sm text-[#5d3d1c]/80">100% natural jaggery with no added preservatives or artificial sweeteners.</p>
              </div>
              <div className="rounded-3xl bg-[#fff4e7] p-6">
                <p className="font-semibold text-[#2f2418]">Traditional Methods</p>
                <p className="mt-2 text-sm text-[#5d3d1c]/80">Crafted using time-honored techniques passed down through generations.</p>
              </div>
              <div className="rounded-3xl bg-[#fff4e7] p-6">
                <p className="font-semibold text-[#2f2418]">Health Conscious</p>
                <p className="mt-2 text-sm text-[#5d3d1c]/80">Rich in minerals and nutrients, a healthier alternative to refined sugar.</p>
              </div>
              <div className="rounded-3xl bg-[#fff4e7] p-6">
                <p className="font-semibold text-[#2f2418]">Quality Assured</p>
                <p className="mt-2 text-sm text-[#5d3d1c]/80">Every batch is tested for purity and freshness with transparent sourcing.</p>
              </div>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="overflow-hidden rounded-[36px] border border-[#ead8be] bg-white shadow-glow">
              <img src="/img/g1.jpeg" alt="Traditional jaggery making" className="h-80 w-full object-cover" />
            </div>
            <div className="overflow-hidden rounded-[36px] border border-[#ead8be] bg-white shadow-glow">
              <img src="/img/r1.jpeg" alt="Premium healthy snacks" className="h-80 w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section id="reviews" className="bg-[#f8f2e8] py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 text-center">
            <p className="text-sm uppercase tracking-[0.32em] text-[#bf6e26]">Customer Reviews</p>
            <h2 className="mt-3 text-4xl font-semibold text-[#2f2418]">Loved locally for taste and trust.</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {testimonials.map((review) => (
              <ReviewCard key={review.name} review={review} />
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="border-t border-[#ead8be] bg-[#ffffff] py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_0.95fr] lg:items-start">
            <div className="space-y-6 rounded-[40px] border border-[#ead8be] bg-white p-10 shadow-glow">
              <p className="text-sm uppercase tracking-[0.32em] text-[#bf6e26]">Contact</p>
              <h2 className="text-4xl font-semibold text-[#2f2418]">Visit our shop or message us directly.</h2>
              <div className="grid gap-4 text-[#5d3d1c]/80">
                <div className="rounded-3xl bg-[#fff5e7] p-5">
                  <p className="font-semibold text-[#2f2418]">Shop Address</p>
                  <p className="mt-1">28 Ayakudi, Palani, Tamil Nadu</p>
                </div>
                <div className="rounded-3xl bg-[#fff5e7] p-5">
                  <p className="font-semibold text-[#2f2418]">Phone Number</p>
                  <p className="mt-1">+91 99947 76786</p>
                </div>
                <div className="rounded-3xl bg-[#fff5e7] p-5">
                  <p className="font-semibold text-[#2f2418]">Email</p>
                  <p className="mt-1">orders@rilasnacks.com</p>
                </div>
                <div className="rounded-3xl bg-[#fff5e7] p-5">
                  <p className="font-semibold text-[#2f2418]">Business Hours</p>
                  <p className="mt-1">Mon–Sat 9:00 AM – 8:00 PM</p>
                </div>
              </div>
              <a
                href="https://wa.me/919994676786?text=Hello%20Rila%20Snacks%2C%20I%20would%20like%20to%20order."
                target="_blank"
                rel="noreferrer"
                className="inline-flex rounded-full bg-[#0f9d58] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#0c7a47]"
              >
                Message on WhatsApp
              </a>
            </div>

            <div className="space-y-6">
              <form onSubmit={handleContactSubmit} className="rounded-[40px] border border-[#ead8be] bg-white p-10 shadow-glow">
                <p className="text-sm uppercase tracking-[0.32em] text-[#bf6e26]">Get in touch</p>
                <h3 className="mt-3 text-3xl font-semibold text-[#2f2418]">Send us a message</h3>
                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  <label className="space-y-2 text-sm text-[#5d3d1c]/80">
                    Name
                    <input
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full rounded-3xl border border-[#ead8be] bg-[#fffdf7] px-4 py-3 text-[#2f2418] outline-none transition focus:border-[#bf6e26]"
                      placeholder="Your name"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-[#5d3d1c]/80">
                    Email
                    <input
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="w-full rounded-3xl border border-[#ead8be] bg-[#fffdf7] px-4 py-3 text-[#2f2418] outline-none transition focus:border-[#bf6e26]"
                      placeholder="you@example.com"
                    />
                  </label>
                </div>
                <label className="mt-5 block text-sm text-[#5d3d1c]/80">
                  Message
                  <textarea
                    rows="4"
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    className="mt-3 w-full rounded-[28px] border border-[#ead8be] bg-[#fffdf7] px-4 py-4 text-[#2f2418] outline-none transition focus:border-[#bf6e26]"
                    placeholder="What would you like to order?"
                  />
                </label>
                <button
                  type="submit"
                  className="mt-6 inline-flex items-center justify-center rounded-full bg-[#bf6e26] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#d67d24]"
                >
                  Submit Message
                </button>
              </form>

              <div className="overflow-hidden rounded-[40px] border border-[#ead8be] bg-white shadow-glow">
                <iframe
                  title="Rila Snacks Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.123456789!2d77.37!3d10.12!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00a00000000001%3A0x0!2sAyakudi%2C%20Palani%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000"
                  className="h-full min-h-[420px] w-full border-0"
                  loading="lazy"
                  allowFullScreen=""
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFab />
    </main>
  );
}
