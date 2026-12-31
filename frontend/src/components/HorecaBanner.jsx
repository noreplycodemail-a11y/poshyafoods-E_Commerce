import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function HorecaBanner() {
  const { navigateTo } = useStore();

  return (
    <section id="horeca" className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-10 pb-8 sm:pb-16">
      <div className="rounded-xl bg-[#0C1B22] text-white px-4 py-3.5 sm:px-10 sm:py-8 flex flex-row items-center justify-between gap-2.5 sm:gap-6">
        <h3 className="min-w-0 text-[14px] sm:text-[26px] font-extrabold leading-snug">
          Bulk Packs for Cafes &amp; Kitchens
        </h3>
        <button
          type="button"
          onClick={() => navigateTo('horeca')}
          className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-6 sm:py-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[11.5px] sm:text-[14px] font-bold shrink-0 transition-colors cursor-pointer"
        >
          <span>Request Quote</span>
          <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
      </div>
    </section>
  );
}
