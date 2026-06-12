import { Zap, Leaf, Shield, CheckCircle, Truck, Heart } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    {
      icon: CheckCircle,
      title: 'Premium Quality',
      desc: 'Only finest ingredients used in every batch',
    },
    {
      icon: Zap,
      title: 'Freshly Prepared',
      desc: 'Made daily with traditional methods',
    },
    {
      icon: Heart,
      title: 'Trusted By Customers',
      desc: 'Loved by families for authentic taste',
    },
    {
      icon: Leaf,
      title: 'Traditional Recipes',
      desc: 'Heritage passed through generations',
    },
    {
      icon: Shield,
      title: 'Hygienic & Safe',
      desc: 'Certified preparation with strict standards',
    },
    {
      icon: Truck,
      title: 'Fast Support',
      desc: 'Quick delivery and excellent customer care',
    },
  ];

  return (
    <section className="py-24 bg-[#f8f2e8] border-t border-[#ead8be]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-16 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[#bf6e26] font-semibold">Why Rila Snacks</p>
          <h2 className="mt-4 text-4xl font-semibold text-[#2f2418]">Premium Quality You Can Trust</h2>
          <p className="mt-4 text-lg text-[#5d3d1c]/75 max-w-2xl mx-auto">
            Every snack is crafted with love, quality, and authentic South Indian tradition
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="group rounded-[28px] border border-[#ead8be] bg-white p-7 shadow-sm transition hover:border-[#bf6e26] hover:shadow-md"
              >
                <div className="mb-5 inline-flex items-center justify-center rounded-2xl bg-[#f4d9b0]/30 p-3 group-hover:bg-[#f4d9b0]/50 transition">
                  <Icon className="h-6 w-6 text-[#bf6e26]" />
                </div>
                <h3 className="text-lg font-semibold text-[#2f2418]">{feature.title}</h3>
                <p className="mt-2 text-sm text-[#5d3d1c]/75">{feature.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
