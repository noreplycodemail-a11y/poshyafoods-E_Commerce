import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Heart,
  ShoppingCart,
  Menu,
  X,
  ChevronDown,
  User,
} from 'lucide-react';
import { PRODUCTS } from '../home/ProductsSection';
import CartDrawer from './CartDrawer';
import poshyaLogo from '../../assets/imgs/logo-1.png';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'HoReCa', href: '#horeca' },
  { label: 'Contact', href: '#footer' },
];

export default function Navbar({ products = PRODUCTS }) {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistCount, setWishlistCount] = useState(0);
  const accountRef = useRef(null);

  useEffect(() => {
    const onAddToCart = (e) => {
      const { product, weight } = e.detail || {};
      if (!product) return;
      const packWeight = weight || product.weights?.[0] || '180g';
      setCart((prev) => {
        const existing = prev.find((i) => i.id === product.id && i.weight === packWeight);
        return existing
          ? prev.map((i) => (i === existing ? { ...i, qty: i.qty + 1 } : i))
          : [...prev, { ...product, weight: packWeight, qty: 1 }];
      });
      setCartOpen(true);
    };

    const onWishlistSync = (e) => {
      setWishlistCount(e.detail?.count || 0);
    };

    window.addEventListener('poshya:add-to-cart', onAddToCart);
    window.addEventListener('poshya:wishlist-sync', onWishlistSync);
    return () => {
      window.removeEventListener('poshya:add-to-cart', onAddToCart);
      window.removeEventListener('poshya:wishlist-sync', onWishlistSync);
    };
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const updateQty = (id, weight, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id && i.weight === weight ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0),
    );
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onOutside = (e) => {
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setAccountOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const scrollToSection = (href) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_6px_24px_rgba(12,27,34,0.06)] border-b border-[#E6EAEF]'
          : 'bg-white border-b border-[#ECEFF3]'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-14 sm:h-[74px]">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#home');
            }}
            className="flex items-center group shrink-0"
          >
            <img
              src={poshyaLogo}
              alt="Poshya Foods"
              className="h-9 sm:h-12 w-auto object-contain group-hover:scale-[1.03] transition-transform"
            />
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="relative group py-2 text-[14.5px] font-medium text-[#3B4850] hover:text-[#2563EB] transition-colors"
              >
                {link.label}
                <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#2563EB] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search products"
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-[#F7F8FA] hover:bg-[#EFF6FF] flex items-center justify-center text-[#0C1B22] hover:text-[#2563EB] transition-colors cursor-pointer"
            >
              <Search className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px]" strokeWidth={1.85} />
            </button>

            <a
              href="#products"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#products');
              }}
              aria-label="Wishlist"
              className="relative w-10 h-10 rounded-lg bg-[#F7F8FA] hover:bg-[#EFF6FF] hidden sm:inline-flex items-center justify-center text-[#0C1B22] hover:text-[#2563EB] transition-colors"
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.85} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#2563EB] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                  {wishlistCount}
                </span>
              )}
            </a>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="Open Cart"
              className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-[#F7F8FA] hover:bg-[#EFF6FF] flex items-center justify-center text-[#0C1B22] hover:text-[#2563EB] transition-colors cursor-pointer"
            >
              <ShoppingCart className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px]" strokeWidth={1.85} />
              <span className="absolute -top-1 -right-1 min-w-[15px] h-[15px] sm:min-w-[17px] sm:h-[17px] px-1 rounded-full bg-[#2563EB] text-white text-[9px] sm:text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                {cartCount}
              </span>
            </button>

            <div ref={accountRef} className="relative hidden sm:block ml-1">
              <button
                type="button"
                onClick={() => setAccountOpen((v) => !v)}
                className="inline-flex items-center gap-2 pl-2 pr-3.5 py-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13.5px] font-semibold shadow-sm transition-all cursor-pointer"
              >
                <span className="w-7 h-7 rounded-md bg-white/20 flex items-center justify-center">
                  <User className="w-3.5 h-3.5" strokeWidth={2.2} />
                </span>
                <span>My Account</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${accountOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {accountOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    className="absolute right-0 top-full mt-2 w-48 rounded-xl bg-white border border-[#E6EAEF] shadow-lg p-2 z-50"
                  >
                    <p className="px-3 py-1.5 text-[12px] font-bold text-[#0C1B22] border-b border-[#ECEFF3]">
                      Poshya Pantry
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setAccountOpen(false);
                        setCartOpen(true);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg text-[13px] font-medium text-[#3B4850] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                    >
                      View My Cart ({cartCount})
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="lg:hidden w-8 h-8 flex items-center justify-center rounded-lg text-[#0C1B22] hover:bg-[#F7F8FA]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Search Drawer */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-[#ECEFF3] bg-[#FAFBFC] overflow-hidden"
          >
            <div className="max-w-3xl mx-auto px-4 py-3.5">
              <div className="flex items-center gap-2 bg-white border border-[#DCE2E8] focus-within:border-[#2563EB] rounded-lg px-3.5 py-2">
                <Search className="w-4 h-4 text-[#5C676E]" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search hummus, dips, lavash, sticks..."
                  className="flex-1 text-[13.5px] bg-transparent outline-none text-[#0C1B22]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-[12px] text-[#5C676E] hover:text-[#0C1B22] cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>

              {searchQuery && (
                <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto">
                  {filteredProducts.length === 0 ? (
                    <p className="text-[13px] text-[#5C676E] py-2">No matching products found.</p>
                  ) : (
                    filteredProducts.slice(0, 6).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          setSearchQuery('');
                          window.dispatchEvent(new CustomEvent('poshya:quick-view', { detail: item }));
                        }}
                        className="flex items-center gap-2.5 p-2 rounded-lg bg-white border border-[#ECEFF3] hover:border-[#2563EB] text-left transition-colors cursor-pointer"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-10 h-10 rounded object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-[13px] font-bold text-[#0C1B22] truncate">{item.name}</p>
                          <p className="text-[12px] font-semibold text-[#2563EB]">₹{item.price}</p>
                        </div>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden border-t border-[#ECEFF3] bg-white overflow-hidden"
          >
            <div className="px-4 py-3 space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className="block px-3 py-2.5 rounded-lg text-[14px] font-semibold text-[#0C1B22] hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>

    <CartDrawer
      open={cartOpen}
      onClose={() => setCartOpen(false)}
      items={cart}
      onUpdateQty={updateQty}
      onRemove={(id, weight) =>
        setCart((prev) => prev.filter((i) => !(i.id === id && i.weight === weight)))
      }
    />
    </>
  );
}
