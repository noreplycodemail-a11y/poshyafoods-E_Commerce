import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function NotFoundSection() {
  const { navigateTo } = useStore();

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
      <p
        className="text-[76px] sm:text-[96px] font-extrabold leading-none text-[#2563EB] italic"
        style={{ fontFamily: 'var(--font-serif)' }}
      >
        404
      </p>

      <h1 className="mt-3 text-[28px] sm:text-[36px] font-extrabold text-[#0C1B22] tracking-tight">
        Page Not Found
      </h1>

      <p className="mt-3 text-[15.5px] text-[#5C676E] max-w-md mx-auto">
        This page is currently unavailable or still being crafted in our kitchen.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
        <button
          type="button"
          onClick={() => navigateTo('home')}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14px] font-semibold shadow-sm transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <button
          type="button"
          onClick={() => navigateTo('shop')}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white hover:bg-[#F7F8FA] border border-[#DCE2E8] text-[#0C1B22] text-[14px] font-semibold transition-colors cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4 text-[#2563EB]" />
          <span>Browse Products</span>
        </button>
      </div>
    </section>
  );
}
