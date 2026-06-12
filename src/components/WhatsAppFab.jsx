import { MessageSquare } from 'lucide-react';

export default function WhatsAppFab() {
  return (
    <a
      href="https://wa.me/919994676786?text=Hello%20Rila%20Snacks%2C%20I%20would%20like%20to%20place%20an%20order%20.%20"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-3 rounded-full bg-emerald-500 px-5 py-4 text-sm font-semibold text-white shadow-2xl shadow-emerald-500/30 transition hover:-translate-y-1 hover:bg-emerald-400"
    >
      <MessageSquare className="h-5 w-5" /> WhatsApp Order
    </a>
  );
}
