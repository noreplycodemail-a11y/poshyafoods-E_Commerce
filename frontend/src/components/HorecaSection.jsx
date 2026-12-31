import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function HorecaSection() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <p className="text-[11.5px] font-bold tracking-[0.2em] uppercase text-[#2563EB]">
        HoReCa &amp; Wholesale
      </p>
      <h1 className="text-[32px] sm:text-[40px] font-extrabold text-[#0C1B22] mt-2">
        Bulk Packs for Cafes, Restaurants &amp; Cloud Kitchens
      </h1>
      <p className="mt-3 text-[15.5px] text-[#5C676E]">
        Request wholesale pricing for 875g+ commercial jars, sauces, spreads, and whole spices.
      </p>

      {submitted ? (
        <div className="mt-8 p-6 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] flex items-center gap-3 text-[#0C1B22]">
          <CheckCircle2 className="w-6 h-6 text-[#2563EB] shrink-0" />
          <p className="text-[14.5px] font-semibold">
            Thank you! Our Thane HoReCa team will call you within 24 hours.
          </p>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="mt-8 p-6 sm:p-8 rounded-lg border border-[#E8ECEF] bg-[#F8F9FA] grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <input
            required
            type="text"
            placeholder="Business / Kitchen Name"
            className="px-4 py-3 rounded-lg bg-white border border-[#DCE2E8] text-[14px] focus:outline-none focus:border-[#2563EB]"
          />
          <input
            required
            type="tel"
            placeholder="Phone / WhatsApp Number"
            className="px-4 py-3 rounded-lg bg-white border border-[#DCE2E8] text-[14px] focus:outline-none focus:border-[#2563EB]"
          />
          <input
            required
            type="email"
            placeholder="Business Email"
            className="px-4 py-3 rounded-lg bg-white border border-[#DCE2E8] text-[14px] focus:outline-none focus:border-[#2563EB]"
          />
          <input
            type="text"
            placeholder="Estimated Monthly Quantity (kg)"
            className="px-4 py-3 rounded-lg bg-white border border-[#DCE2E8] text-[14px] focus:outline-none focus:border-[#2563EB]"
          />
          <textarea
            rows={3}
            placeholder="Products interested in (e.g., Eggless Mayo 875g, Hummus, Lavash)"
            className="sm:col-span-2 px-4 py-3 rounded-lg bg-white border border-[#DCE2E8] text-[14px] focus:outline-none focus:border-[#2563EB]"
          />
          <button
            type="submit"
            className="sm:col-span-2 py-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-[14.5px] transition-colors cursor-pointer"
          >
            Submit Bulk Inquiry
          </button>
        </form>
      )}
    </section>
  );
}
