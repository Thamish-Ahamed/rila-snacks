export default function GalleryGrid() {
  const images = [
    '/img/r1.jpeg',
    '/img/r2.jpeg',
    '/img/r3.jpeg',
    '/img/r4.jpeg',
    '/img/p3.jpeg',
    '/img/p5.jpeg',
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((src, index) => (
        <div key={index} className="overflow-hidden rounded-[28px] bg-white/95 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
          <img src={src} alt={`Gallery shot ${index + 1}`} className="h-72 w-full object-cover transition duration-700 hover:scale-105" />
        </div>
      ))}
    </div>
  );
}
