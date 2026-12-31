import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Heart,
  ShoppingCart,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Leaf,
  User,
  Package,
  Building2,
  LogIn,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

const CATEGORIES = [
  {
    id: 'dips',
    title: 'Dips & Hummus',
    subtitle: 'Peri Peri, Classic, Chipotle & Cheese',
    badge: 'Bestseller',
  },
  {
    id: 'lavash',
    title: 'Lavash',
    subtitle: 'Multigrain, Herb, Whole Wheat & Seeds',
    badge: 'Crispy Bake',
  },
  {
    id: 'sticks',
    title: 'Sticks',
    subtitle: 'Soup Sticks, Pizza & Chilli Garlic',
    badge: 'Tea-Time',
  },
  {
    id: 'all',
    title: 'All',
    subtitle: 'Explore all 13 artisan snacks & dips',
    badge: 'Full Range',
  },
];

const NAV_LINKS = [
  { id: 'home', label: 'Home', page: 'home' },
  { id: 'shop', label: 'Shop', page: 'shop' },
  { id: 'categories', label: 'Categories', page: 'shop', hasDropdown: true },
  { id: 'about', label: 'About', page: 'about' },
  // { id: 'horeca', label: 'HoReCa', page: 'horeca' },
  { id: 'contact', label: 'Contact', page: 'contact' },
];

export default function Navbar({ products = [] }) {
  const {
    currentPage,
    navigateTo,
    cartCount,
    wishlist,
    setCartOpen,
    addToCart,
  } = useStore();

  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const accountRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setAccountMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleCategorySelect = () => {
    setDropdownOpen(false);
    navigateTo('404');
  };

  const handleAccountAction = () => {
    setAccountMenuOpen(false);
    navigateTo('404');
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_6px_24px_rgba(12,27,34,0.06)] border-b border-[#E6EAEF]'
          : 'bg-white border-b border-[#ECEFF3]'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-14 sm:h-[74px]">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2 sm:gap-2.5 group shrink-0 cursor-pointer text-left"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#EFF6FF] flex items-center justify-center border border-[#BFDBFE] group-hover:scale-105 transition-transform">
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

          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = !link.hasDropdown && currentPage === link.page;
              if (link.hasDropdown) {
                return (
                  <div
                    key={link.id}
                    className="relative"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setDropdownOpen((v) => !v)}
                      className="relative py-2 inline-flex items-center gap-1 text-[14.5px] font-medium text-[#0C1B22] hover:text-[#2563EB] transition-colors cursor-pointer"
                    >
                      {link.label}
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          dropdownOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 4 }}
                          transition={{ duration: 0.15, ease: 'easeOut' }}
                          className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[520px] z-50"
                        >
                          <div className="bg-white rounded-xl border border-[#E6EAEF] shadow-[0_20px_48px_rgba(12,27,34,0.12)] p-4">
                            <div className="grid grid-cols-2 gap-2.5">
                              {CATEGORIES.map((cat) => (
                                <button
                                  key={cat.id}
                                  type="button"
                                  onClick={() => handleCategorySelect(cat.title)}
                                  className="text-left flex items-start justify-between gap-2 p-3 rounded-lg bg-[#F8F9FA] hover:bg-[#EFF6FF] border border-transparent hover:border-[#BFDBFE] transition-all group/item cursor-pointer"
                                >
                                  <div>
                                    <span className="text-[14px] font-bold text-[#0C1B22] group-hover/item:text-[#2563EB] transition-colors">
                                      {cat.title}
                                    </span>
                                    <p className="text-[12px] text-[#5C676E] mt-0.5">
                                      {cat.subtitle}
                                    </p>
                                  </div>
                                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#EFF6FF] text-[#1D4ED8] shrink-0">
                                    {cat.badge}
                                  </span>
                                </button>
                              ))}
                            </div>
                            <div className="mt-3 pt-2.5 border-t border-[#ECEFF3] flex items-center justify-between px-1">
                              <span className="text-[12px] text-[#5C676E]">
                                100% Pure &amp; Small-Batch Crafted in Maharashtra
                              </span>
                              <button
                                type="button"
                                onClick={() => handleCategorySelect('All')}
                                className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#2563EB] hover:underline cursor-pointer"
                              >
                                View All <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => navigateTo(link.page === 'home' ? 'home' : '404')}
                  className={`relative py-2 text-[14.5px] font-medium transition-colors cursor-pointer group/nav ${
                    isActive
                      ? 'text-[#0C1B22] font-semibold'
                      : 'text-[#3B4850] hover:text-[#2563EB]'
                  }`}
                >
                  {link.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#2563EB]"
                    />
                  ) : (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#2563EB] scale-x-0 group-hover/nav:scale-x-100 origin-left transition-transform duration-200" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search products"
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-[#F7F8FA] hover:bg-[#EFF6FF] flex items-center justify-center text-[#0C1B22] hover:text-[#2563EB] transition-colors cursor-pointer"
            >
              <Search className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px]" strokeWidth={1.85} />
            </button>

            <button
              type="button"
              onClick={() => navigateTo('404')}
              aria-label="Wishlist"
              className="relative w-10 h-10 rounded-lg bg-[#F7F8FA] hover:bg-[#EFF6FF] hidden sm:inline-flex items-center justify-center text-[#0C1B22] hover:text-[#2563EB] transition-colors cursor-pointer"
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.85} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#2563EB] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                  {wishlist.length}
                </span>
              )}
            </button>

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

            <span className="hidden sm:block h-6 w-px bg-[#E5E9EE] mx-1.5" />

            <div ref={accountRef} className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setAccountMenuOpen((v) => !v)}
                className="inline-flex items-center gap-2 pl-2 pr-3.5 py-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13.5px] font-semibold shadow-sm hover:shadow-md active:scale-[0.98] transition-all cursor-pointer"
              >
                <span className="w-7 h-7 rounded-md bg-white/20 flex items-center justify-center">
                  <User className="w-3.5 h-3.5" strokeWidth={2.2} />
                </span>
                <span>My Account</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-white/85 transition-transform duration-200 ${
                    accountMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {accountMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                    className="absolute right-0 top-full mt-2.5 w-56 rounded-xl bg-white border border-[#E6EAEF] shadow-[0_18px_40px_rgba(12,27,34,0.12)] p-2 z-50"
                  >
                    <div className="px-3 py-2 border-b border-[#ECEFF3] mb-1">
                      <p className="text-[12px] font-bold text-[#0C1B22]">Welcome to Poshya</p>
                      <p className="text-[11px] text-[#5C676E]">Manage orders &amp; pantry</p>
                    </div>
                    <button
                      type="button"
                      onClick={handleAccountAction}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium text-[#0C1B22] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                    >
                      <User className="w-4 h-4" />
                      <span>My Profile</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleAccountAction}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium text-[#0C1B22] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                    >
                      <Package className="w-4 h-4" />
                      <span>My Orders</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleAccountAction}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-[13px] font-medium text-[#0C1B22] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Heart className="w-4 h-4" />
                        Saved Items
                      </span>
                      {wishlist.length > 0 && (
                        <span className="text-[11px] font-bold px-1.5 py-0.5 rounded-full bg-[#EFF6FF] text-[#1D4ED8]">
                          {wishlist.length}
                        </span>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleAccountAction}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium text-[#0C1B22] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                    >
                      <Building2 className="w-4 h-4" />
                      <span>HoReCa Account</span>
                    </button>
                    <div className="mt-1 pt-1 border-t border-[#ECEFF3]">
                      <button
                        type="button"
                        onClick={handleAccountAction}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-semibold text-[#2563EB] hover:bg-[#EFF6FF] transition-colors cursor-pointer"
                      >
                        <LogIn className="w-4 h-4" />
                        <span>Sign In / Register</span>
                      </button>
                    </div>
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

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-[#ECEFF3] bg-[#F8F9FA] overflow-hidden"
          >
            <div className="max-w-3xl mx-auto px-4 py-4">
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-[#5C676E] absolute left-4" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search hummus, chipotle dip, lavash, sticks..."
                  className="w-full pl-11 pr-10 py-2.5 rounded-lg bg-white border border-[#DCE2E8] text-[14px] text-[#0C1B22] placeholder-[#8A959C] focus:outline-none focus:border-[#2563EB]"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery('');
                  }}
                  className="absolute right-3 p-1 text-[#5C676E] hover:text-[#0C1B22]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {searchQuery.trim().length > 0 && (
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {filteredProducts.length > 0 ? (
                    filteredProducts.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between p-2.5 rounded-lg bg-white border border-[#E6EAEF]"
                      >
                        <div>
                          <p className="text-[13.5px] font-bold text-[#0C1B22]">{item.name}</p>
                          <p className="text-[11.5px] text-[#5C676E]">
                            {item.category} • ₹{item.price}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            addToCart(item, item.weights[0]);
                            setSearchOpen(false);
                          }}
                          className="px-3 py-1.5 rounded-md bg-[#2563EB] text-white text-[12px] font-semibold hover:bg-[#1D4ED8]"
                        >
                          + Add
                        </button>
                      </div>
                    ))
                  ) : (
                    <p className="text-[13px] text-[#5C676E] py-1">
                      No products matched "{searchQuery}".
                    </p>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-[#ECEFF3] bg-white overflow-hidden"
          >
            <div className="px-4 py-4 space-y-2">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => {
                    navigateTo(link.page === 'home' ? 'home' : '404');
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left block px-3 py-2.5 rounded-lg text-[15px] font-medium ${
                    currentPage === link.page && !link.hasDropdown
                      ? 'bg-[#EFF6FF] text-[#1D4ED8] font-semibold'
                      : 'text-[#0C1B22] hover:bg-[#F8F9FA]'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleAccountAction();
                }}
                className="w-full mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#2563EB] text-white text-[14px] font-semibold"
              >
                <User className="w-4 h-4" />
                My Account
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
