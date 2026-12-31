import { useState, useEffect } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  ArrowUp,
  Instagram,
  Facebook,
  Check,
} from 'lucide-react';
import poshyaLogo from '../../assets/imgs/logo-1.png';
import codecrafterLogo from '../../assets/imgs/codecrafter-logo.png';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 280);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3000);
  };

  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
    <footer id="footer" className="bg-[#F7F9FB] border-t border-[#E6EAEF]">
      <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-10 py-8 sm:py-12 lg:py-14">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-5 gap-y-6 lg:gap-10">
          {/* Brand & Contact */}
          <div className="col-span-2 lg:col-span-4 space-y-2.5 sm:space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#home');
              }}
              className="inline-flex items-center"
            >
              <img
                src={poshyaLogo}
                alt="Poshya Foods"
                className="h-22 sm:h-18 w-auto object-contain"
              />
            </a>

            <p className="hidden sm:block text-[13.5px] text-[#6F5A4C] leading-relaxed max-w-xs">
              Small-batch hummus, gourmet dips, baked lavash, and crispy sticks crafted with honest ingredients.
            </p>

            <div className="space-y-1.5 sm:space-y-2 text-[12px] sm:text-[13px] text-[#564031] pt-0.5">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#3F2C1E] shrink-0" />
                <span>Main Thane, Maharashtra - 421306</span>
              </div>
              <a href="tel:+919892460926" className="flex items-center gap-2 hover:text-[#3F2C1E] transition-colors">
                <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#3F2C1E] shrink-0" />
                <span>+91 98924 60926</span>
              </a>
              <a
                href="mailto:poshyafoods2026@gmail.com"
                className="flex items-center gap-2 hover:text-[#3F2C1E] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#3F2C1E] shrink-0" />
                <span>poshyafoods2026@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Shop */}
          <div className="col-span-1 lg:col-span-2">
            <h4 className="text-[12px] sm:text-[13.5px] font-extrabold uppercase tracking-wider text-[#3F2C1E] mb-2.5 sm:mb-4">
              Shop
            </h4>
            <ul className="space-y-1.5 sm:space-y-2.5 text-[12.5px] sm:text-[13.5px] text-[#6F5A4C]">
              {['Dips & Hummus', 'Baked Lavash', 'Crispy Sticks', 'All Products'].map((item) => (
                <li key={item}>
                  <a
                    href="#products"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('#products');
                    }}
                    className="hover:text-[#3F2C1E] transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="col-span-1 lg:col-span-2">
            <h4 className="text-[12px] sm:text-[13.5px] font-extrabold uppercase tracking-wider text-[#3F2C1E] mb-2.5 sm:mb-4">
              Company
            </h4>
            <ul className="space-y-1.5 sm:space-y-2.5 text-[12.5px] sm:text-[13.5px] text-[#6F5A4C]">
              {[
                { label: 'Our Story', href: '#home' },
                { label: 'Featured Range', href: '#products' },
                { label: 'HoReCa / Bulk', href: '#horeca' },
                { label: 'Contact', href: '#footer' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="hover:text-[#3F2C1E] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div className="col-span-2 lg:col-span-4">
            <h4 className="text-[12px] sm:text-[13.5px] font-extrabold uppercase tracking-wider text-[#3F2C1E] mb-2 sm:mb-4">
              Newsletter
            </h4>
            <p className="text-[12px] sm:text-[13px] text-[#6F5A4C] mb-2.5 sm:mb-3.5">
              Fresh batch alerts &amp; seasonal combo offers.
            </p>

            <form onSubmit={handleSubscribe} className="flex items-center gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 min-w-0 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-lg bg-white border border-[#DCE2E8] text-[12.5px] sm:text-[13.5px] text-[#3F2C1E] placeholder-[#8C7768] focus:outline-none focus:border-[#3F2C1E]"
              />
              <button
                type="submit"
                className="px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-lg bg-[#3F2C1E] hover:bg-[#2A1C12] text-white text-[12.5px] sm:text-[13.5px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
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
                onClick={(e) => e.preventDefault()}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-white border border-[#DCE2E8] hover:border-[#3F2C1E] hover:text-[#3F2C1E] text-[#564031] flex items-center justify-center transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </a>
              <a
                href="#footer"
                aria-label="Facebook"
                onClick={(e) => e.preventDefault()}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-white border border-[#DCE2E8] hover:border-[#3F2C1E] hover:text-[#3F2C1E] text-[#564031] flex items-center justify-center transition-colors"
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
          <span className="text-center">
            © 2026 Poshya Food International Pvt. Ltd. All rights reserved.
          </span>

          <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-6">
            <a href="#footer" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#footer" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </a>
            <a href="#footer" className="hover:text-white transition-colors">
              Refund Policy
            </a>
            {/* <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/8 border border-white/15 text-white text-[11.5px] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-[#3F2C1E]" />
              <span>Admin</span>
            </span> */}
          </div>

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
        </div>
      </div>
    </footer>

    {showTop && (
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className="fixed bottom-16 right-4 sm:right-6 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-[#3F2C1E] to-[#C26518] text-white shadow-[0_10px_24px_rgba(63,44,30,0.3)] hover:scale-105 hover:brightness-110 flex items-center justify-center transition-all cursor-pointer"
      >
        <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>
    )}
    </>
  );
}
