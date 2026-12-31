import { useState } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';

export default function HorecaSection() {
  const [formOpen, setFormOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="horeca" className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-10 pb-8 sm:pb-16">
      <div className="rounded-xl bg-[#241810] text-white px-4 py-4 sm:px-10 sm:py-8">
        <div className="flex flex-row items-center justify-between gap-3 sm:gap-6">
          <div className="min-w-0">
            <h3 className="text-[14.5px] sm:text-[26px] font-extrabold leading-snug">
              Bulk Packs for Cafes &amp; Kitchens
            </h3>
            <p className="hidden sm:block text-[14px] text-[#D8CBB8] mt-1">
              Wholesale pricing for 875g+ commercial hummus jars, dips &amp; baked snacks.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setFormOpen((v) => !v);
              setSubmitted(false);
            }}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-6 sm:py-3 rounded-lg bg-[#C26518] hover:bg-[#A65311] text-white text-[11.5px] sm:text-[14px] font-bold shrink-0 transition-colors cursor-pointer"
          >
            <span>{formOpen ? 'Close' : 'Request Quote'}</span>
            {formOpen ? <X className="w-4 h-4" /> : <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
          </button>
        </div>

        {formOpen && (
          <div className="mt-5 pt-5 border-t border-white/12">
            {submitted ? (
              <div className="p-4 rounded-lg bg-[#F7F3EC] text-[#3F2C1E] flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#3F2C1E] shrink-0" />
                <p className="text-[13.5px] font-semibold">
                  Thank you for your message. We will get back to you as soon as possible.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="grid grid-cols-1 sm:grid-cols-3 gap-3"
              >
                <input
                  required
                  type="text"
                  placeholder="Cafe / Kitchen Name"
                  className="px-3.5 py-2.5 rounded-lg bg-white text-[#3F2C1E] text-[13.5px] focus:outline-none"
                />
                <input
                  required
                  type="tel"
                  placeholder="Phone / WhatsApp"
                  className="px-3.5 py-2.5 rounded-lg bg-white text-[#3F2C1E] text-[13.5px] focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-[#3F2C1E] hover:bg-[#2A1C12] text-white text-[13.5px] font-bold transition-colors cursor-pointer"
                >
                  Send Bulk Inquiry
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
