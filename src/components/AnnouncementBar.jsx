import { useEffect, useState } from 'react';

export default function AnnouncementBar() {
  const [scrollPosition, setScrollPosition] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setScrollPosition((prev) => (prev + 1) % 100);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed top-0 inset-x-0 z-50 bg-amber-50/95 border-b border-amber-200/50 py-2 px-4 overflow-hidden">
      <div className="mx-auto max-w-7xl flex items-center justify-center gap-4 whitespace-nowrap">
        <div className="text-amber-700 text-xs font-semibold tracking-widest uppercase">
          ✨ Fresh Snacks Prepared Daily with Traditional Recipes ✨ Fresh Snacks Prepared Daily with Traditional Recipes ✨
        </div>
      </div>
    </div>
  );
}
