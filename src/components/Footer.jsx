import { Instagram, Mail, MapPin, Phone, Facebook, Twitter } from 'lucide-react';

const links = ['Home', 'Products', 'Categories', 'About', 'Contact'];

export default function Footer() {
  return (
    <footer className="border-t border-[#ead8be] bg-[#2f2418] px-5 py-16 text-white sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div className="space-y-4">
          <div>
            <p className="text-2xl font-bold text-[#f0d4b8]">Rila Snacks</p>
            <p className="text-xs uppercase tracking-[0.3em] text-[#bf6e26] mt-1">Fresh Snacks & Treats</p>
          </div>
          <p className="max-w-xl text-sm text-gray-300">
            Handcrafted savoury snacks made daily with traditional flavors, premium ingredients, and warm South Indian hospitality.
          </p>
          <div className="space-y-2 text-sm text-gray-400">
            <div className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-[#bf6e26]" />
              <span>28 Ayakudi, Palani, Tamil Nadu</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-[#bf6e26]" />
              <span>+91 99947 76786</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-[#bf6e26]" />
              <span>orders@rilasnacks.com</span>
            </div>
          </div>
        </div>

        <div className="grid gap-4">
          <p className="text-sm uppercase tracking-[0.2em] text-[#bf6e26] font-semibold">Quick Links</p>
          <div className="grid gap-3 text-sm text-gray-300">
            {links.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="transition hover:text-[#bf6e26]">
                {item}
              </a>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          <p className="text-sm uppercase tracking-[0.2em] text-[#bf6e26] font-semibold">Follow Us</p>
          <div className="flex items-center gap-4">
            <Facebook className="h-5 w-5 text-gray-300 hover:text-[#bf6e26] cursor-pointer transition" />
            <Instagram className="h-5 w-5 text-gray-300 hover:text-[#bf6e26] cursor-pointer transition" />
            <Twitter className="h-5 w-5 text-gray-300 hover:text-[#bf6e26] cursor-pointer transition" />
          </div>
          <p className="text-sm text-gray-400 mt-3">Contact us for custom catering, festival boxes, or wholesale orders.</p>
        </div>
      </div>
      <div className="mt-12 border-t border-[#5d3d1c] pt-8 text-center text-sm text-gray-400">
        <p>© 2026 Rila Snacks. All rights reserved. | Crafted with ❤️ in Palani</p>
      </div>
    </footer>
  );
}
