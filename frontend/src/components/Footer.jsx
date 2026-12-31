import { useState } from 'react';
import {
  Leaf,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  ArrowUp,
  Instagram,
  Facebook,
  Check,
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import codecrafterLogo from '../assets/imgs/codecrafter-logo.png';

export default function Footer() {
  const { navigateTo } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="bg-[#F7F9FB] border-t border-[#E6EAEF]">
      <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-10 py-8 sm:py-12 lg:py-14">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-5 gap-y-6 lg:gap-10">
          {/* Column 1: Brand & Contact */}
          <div className="col-span-2 lg:col-span-4 space-y-2.5 sm:space-y-4">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="flex items-center gap-2 sm:gap-2.5 group text-left cursor-pointer"
            >
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#EFF6FF] flex items-center justify-center border border-[#BFDBFE]">
                <Leaf className="w-4 h-4 sm:w-5 sm:h-5 text-[#2563EB] fill-[#2563EB]/20" strokeWidth={2.2} />
              </div>
              <div className="leading-none">
                <span className="block text-[15.5px] sm:text-[17px] font-extrabold tracking-tight text-[#0C1B22]">
                  Poshya
                </span>
                <span className="block text-[11px] sm:text-[12px] font-semibold text-[#5C676E] tracking-wide">
                  Foods<span className="text-[#2563EB]">.com</span>
                </span>
              </div>
            </button>

            <p className="hidden sm:block text-[13.5px] text-[#5C676E] leading-relaxed max-w-xs">
              Small-batch hummus, gourmet dips, baked lavash, and crispy sticks crafted with honest ingredients.
            </p>

            <div className="space-y-1.5 sm:space-y-2 text-[12px] sm:text-[13px] text-[#3B4850] pt-0.5 sm:pt-1">
              <div className="flex items-center gap-2 sm:gap-2.5">
                <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#2563EB] shrink-0" />
                <span>Main Thane, Maharashtra - 421306</span>
              </div>
              <a
                href="tel:+919892460926"
                className="flex items-center gap-2 sm:gap-2.5 hover:text-[#2563EB] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#2563EB] shrink-0" />
                <span>+91 98924 60926</span>
              </a>
              <a
                href="mailto:poshyafoods2026@gmail.com"
                className="flex items-center gap-2 sm:gap-2.5 hover:text-[#2563EB] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#2563EB] shrink-0" />
                <span>poshyafoods2026@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Column 2: Shop */}
          <div className="col-span-1 lg:col-span-2">
            <h4 className="text-[12px] sm:text-[13.5px] font-extrabold uppercase tracking-wider text-[#0C1B22] mb-2.5 sm:mb-4">
              Shop
            </h4>
            <ul className="space-y-1.5 sm:space-y-2.5 text-[12.5px] sm:text-[13.5px] text-[#5C676E]">
              {['Dips & Hummus', 'Baked Lavash', 'Crispy Sticks', 'All Products'].map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => navigateTo('shop')}
                    className="hover:text-[#2563EB] transition-colors cursor-pointer"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="col-span-1 lg:col-span-2">
            <h4 className="text-[12px] sm:text-[13.5px] font-extrabold uppercase tracking-wider text-[#0C1B22] mb-2.5 sm:mb-4">
              Company
            </h4>
            <ul className="space-y-1.5 sm:space-y-2.5 text-[12.5px] sm:text-[13.5px] text-[#5C676E]">
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('about')}
                  className="hover:text-[#2563EB] transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('horeca')}
                  className="hover:text-[#2563EB] transition-colors cursor-pointer"
                >
                  HoReCa / Bulk
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('contact')}
                  className="hover:text-[#2563EB] transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('404')}
                  className="hover:text-[#2563EB] transition-colors cursor-pointer"
                >
                  Track Order
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter & Social */}
          <div className="col-span-2 lg:col-span-4">
            <h4 className="text-[12px] sm:text-[13.5px] font-extrabold uppercase tracking-wider text-[#0C1B22] mb-2 sm:mb-4">
              Newsletter
            </h4>
            <p className="text-[12px] sm:text-[13px] text-[#5C676E] mb-2.5 sm:mb-3.5">
              Fresh batch alerts &amp; seasonal combo offers.
            </p>

            <form onSubmit={handleSubscribe} className="flex items-center gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 min-w-0 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-lg bg-white border border-[#DCE2E8] text-[12.5px] sm:text-[13.5px] text-[#0C1B22] placeholder-[#8A959C] focus:outline-none focus:border-[#2563EB]"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[12.5px] sm:text-[13.5px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
              >
                {subscribed ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Joined</span>
                  </>
                ) : (
                  <>
                    <span>Join</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-3.5 sm:mt-5 flex items-center gap-2.5">
              <a
                href="#footer"
                aria-label="Instagram"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('404');
                }}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-white border border-[#DCE2E8] hover:border-[#2563EB] hover:text-[#2563EB] text-[#3B4850] flex items-center justify-center transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </a>
              <a
                href="#footer"
                aria-label="Facebook"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('404');
                }}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-white border border-[#DCE2E8] hover:border-[#2563EB] hover:text-[#2563EB] text-[#3B4850] flex items-center justify-center transition-colors"
              >
                <Facebook className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Dark Slate Bar */}
      <div className="bg-[#060E1B] text-[#B7C2CD] border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-10 py-3 sm:py-3.5 flex flex-col lg:flex-row items-center justify-between gap-2.5 sm:gap-4 text-[11px] sm:text-[12.5px]">
          <span className="text-center">© 2026 Poshya Food International Pvt. Ltd. All rights reserved.</span>

          <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-6">
            <button
              type="button"
              onClick={() => navigateTo('404')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => navigateTo('404')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => navigateTo('404')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Refund Policy
            </button>
            <button
              type="button"
              onClick={() => navigateTo('404')}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/8 border border-white/15 hover:border-[#2563EB] text-white text-[12px] font-semibold transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Admin</span>
            </button>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://codecrafter.co.in/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:opacity-90 transition-opacity"
            >
              <span className="text-[#B7C2CD]">Designed by</span>
              <img
                src={codecrafterLogo}
                alt="CodeCrafter Web Solutions"
                className="h-6 w-auto object-contain"
              />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="w-8 h-8 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
