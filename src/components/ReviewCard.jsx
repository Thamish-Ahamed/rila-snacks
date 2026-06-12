import { Star } from 'lucide-react';

export default function ReviewCard({ review }) {
  return (
    <div className="relative overflow-hidden rounded-[32px] border border-[#f0dabb] bg-gradient-to-br from-[#fffaf5] via-white to-[#fff0d7] p-8 shadow-[0_20px_60px_rgba(112,72,20,0.10)] transition hover:-translate-y-1">
      <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#f7d8ae]/50 blur-3xl" />
      <p className="relative text-lg leading-8 text-[#2f2418]">“{review.text}”</p>
      <div className="mt-6 flex items-center justify-between gap-4">
        <div>
          <p className="font-semibold text-[#2f2418]">{review.name}</p>
          <p className="text-sm text-[#5d3d1c]/80">{review.location}</p>
        </div>
        <div className="inline-flex items-center gap-1 text-[#d17b22]">
          {Array.from({ length: review.rating }).map((_, index) => (
            <Star key={index} className="h-4 w-4 fill-current" />
          ))}
        </div>
      </div>
    </div>
  );
}
