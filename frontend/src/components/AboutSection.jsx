import { ShieldCheck, Sprout, BadgeCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function AboutSection() {
  const { navigateTo } = useStore();

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <p className="text-[11.5px] font-bold tracking-[0.2em] uppercase text-[#2563EB]">
        Our Story
      </p>
      <h1 className="text-[34px] sm:text-[42px] font-extrabold text-[#0C1B22] mt-2 leading-tight">
        Crafted in Small Batches in Maharashtra
      </h1>
      <p className="mt-4 text-[16px] text-[#5C676E] leading-relaxed max-w-2xl">
        Poshya Food International Pvt. Ltd. brings honest, preservative-free spreads, sauces, and pantry staples from our kitchen in Thane to households and commercial kitchens across India.
      </p>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-lg border border-[#E8ECEF] bg-[#F8F9FA]">
          <ShieldCheck className="w-7 h-7 text-[#2563EB] mb-3" />
          <h3 className="font-bold text-[#0C1B22]">100% Pure Ingredients</h3>
          <p className="text-[13.5px] text-[#5C676E] mt-1">
            Zero artificial colours, fillers, or unnecessary preservatives.
          </p>
        </div>
        <div className="p-6 rounded-lg border border-[#E8ECEF] bg-[#F8F9FA]">
          <Sprout className="w-7 h-7 text-[#2563EB] mb-3" />
          <h3 className="font-bold text-[#0C1B22]">Small-Batch Roasting</h3>
          <p className="text-[13.5px] text-[#5C676E] mt-1">
            Freshly stone-ground and packed to lock in natural aroma and nutrition.
          </p>
        </div>
        <div className="p-6 rounded-lg border border-[#E8ECEF] bg-[#F8F9FA]">
          <BadgeCheck className="w-7 h-7 text-[#2563EB] mb-3" />
          <h3 className="font-bold text-[#0C1B22]">Lab Tested Quality</h3>
          <p className="text-[13.5px] text-[#5C676E] mt-1">
            Consistent taste trusted by both home cooks and professional chefs.
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => navigateTo('shop')}
        className="mt-8 inline-flex items-center px-6 py-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14px] font-semibold transition-colors cursor-pointer"
      >
        Explore Our Products →
      </button>
    </section>
  );
}
