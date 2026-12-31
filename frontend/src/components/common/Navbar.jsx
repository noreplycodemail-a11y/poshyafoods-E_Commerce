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
  Truck,
  Sparkles,
  Phone,
} from 'lucide-react';
import { PRODUCTS } from '../home/ProductsSection';
import CartDrawer from './CartDrawer';
import poshyaLogo from '../../assets/imgs/logo-1.png';

const CATEGORIES = [
  { name: 'Dips & Hummus', sub: 'Peri Peri, Classic & Chipotle', tag: 'Bestseller' },
  { name: 'Lavash', sub: 'Multigrain, Herb & Super Seed', tag: 'Oven-Baked' },
  { name: 'Sticks', sub: 'Pizza, Soup & Chilli Garlic', tag: 'Tea-Time' },
];

export default function Navbar({ products = PRODUCTS }) {
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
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

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const updateQty = (id, weight, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id && i.weight === weight ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0),
    );
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const scrollToSection = (href) => {
    setMobileMenuOpen(false);
    setCategoryOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[0_8px_28px_rgba(63,44,30,0.08)] border-b border-[#E6DFD5]'
            : 'bg-white border-b border-[#ECE6DD]'
        }`}
      >
        {/* Top E-Commerce Announcement Bar */}
        <div className="bg-[#3F2C1E] text-[#FBF7F0] text-[11px] sm:text-[12px]">
          <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-10 h-8 sm:h-9 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 truncate">
              <Truck className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
              <span className="font-medium truncate">
                Free Pan-India Delivery above <strong className="text-[#FDE68A]">₹499</strong> • 100% Zero Preservatives
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-4 shrink-0 text-[#E7D8C6]">
              <a
                href="tel:+919892460926"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Phone className="w-3 h-3 text-[#F59E0B]" />
                <span>+91 98924 60926</span>
              </a>
              <span className="text-white/25">|</span>
              <button
                type="button"
                onClick={() => scrollToSection('#horeca')}
                className="hover:text-[#FDE68A] font-semibold transition-colors cursor-pointer"
              >
                HoReCa Bulk Orders →
              </button>
            </div>
          </div>
        </div>

        {/* Main Storefront Navbar Row */}
        <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between gap-3 h-16 sm:h-[84px]">
            {/* Brand Logo */}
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
                className="h-9 sm:h-18 w-auto object-contain group-hover:scale-[1.03] transition-transform"
              />
            </a>

            {/* Primary Links + Shop Categories Dropdown */}
            <nav className="hidden lg:flex items-center gap-8 shrink-0">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#home');
                }}
                className="text-[14px] font-semibold text-[#3F2C1E] hover:text-[#C26518] transition-colors"
              >
                Home
              </a>

              <div
                className="relative"
                onMouseEnter={() => setCategoryOpen(true)}
                onMouseLeave={() => setCategoryOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => scrollToSection('#products')}
                  className="inline-flex items-center gap-1 py-2 text-[14px] font-semibold text-[#3F2C1E] hover:text-[#C26518] transition-colors cursor-pointer"
                >
                  <span>Shop</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${categoryOpen ? 'rotate-180 text-[#C26518]' : ''}`}
                  />
                </button>

                <AnimatePresence>
                  {categoryOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 top-full w-72 rounded-xl bg-white border border-[#E6DFD5] shadow-[0_18px_40px_rgba(63,44,30,0.12)] p-2 z-50"
                    >
                      {CATEGORIES.map((cat) => (
                        <button
                          key={cat.name}
                          type="button"
                          onClick={() => {
                            window.dispatchEvent(
                              new CustomEvent('poshya:filter-category', { detail: cat.name }),
                            );
                            scrollToSection('#products');
                          }}
                          className="w-full flex items-center justify-between gap-2 p-2.5 rounded-lg hover:bg-[#FBF7F0] text-left group/item transition-colors cursor-pointer"
                        >
                          <div>
                            <p className="text-[13.5px] font-bold text-[#3F2C1E] group-hover/item:text-[#C26518]">
                              {cat.name}
                            </p>
                            <p className="text-[11.5px] text-[#6F5A4C]">{cat.sub}</p>
                          </div>
                          <span className="px-2 py-0.5 rounded-full bg-[#F7F3EC] border border-[#E2D6C7] text-[10px] font-bold text-[#B45309] shrink-0">
                            {cat.tag}
                          </span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <a
                href="#horeca"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#horeca');
                }}
                className="text-[14px] font-semibold text-[#564031] hover:text-[#C26518] transition-colors"
              >
                HoReCa
              </a>

              <a
                href="#footer"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#footer');
                }}
                className="text-[14px] font-semibold text-[#564031] hover:text-[#C26518] transition-colors"
              >
                Contact
              </a>
            </nav>

            {/* Right E-Commerce Actions: Search Icon, Wishlist, Cart Pill, Account */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen((v) => !v)}
                aria-label="Search products"
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                  searchOpen
                    ? 'bg-[#3F2C1E] border-[#3F2C1E] text-white'
                    : 'bg-[#FBF7F0] hover:bg-[#F7F3EC] border-[#E6DFD5] text-[#3F2C1E] hover:text-[#C26518]'
                }`}
              >
                <Search className="w-4 h-4" strokeWidth={1.9} />
              </button>

              <a
                href="#products"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#products');
                }}
                aria-label="Wishlist"
                className="relative w-9 h-9 rounded-lg bg-[#FBF7F0] hover:bg-[#F7F3EC] border border-[#E6DFD5] hidden sm:inline-flex items-center justify-center text-[#3F2C1E] hover:text-[#C26518] transition-colors"
              >
                <Heart className="w-[17px] h-[17px]" strokeWidth={1.9} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-[#C26518] text-white text-[9.5px] font-bold flex items-center justify-center ring-2 ring-white">
                    {wishlistCount}
                  </span>
                )}
              </a>

              <button
                type="button"
                onClick={() => setCartOpen(true)}
                aria-label="Open Cart"
                className="relative inline-flex items-center gap-2 h-8 sm:h-9 px-2.5 sm:px-3.5 rounded-lg bg-[#FBF7F0] hover:bg-[#F4ECE1] border border-[#E2D6C7] text-[#3F2C1E] transition-colors cursor-pointer"
              >
                <span className="relative flex items-center">
                  <ShoppingCart className="w-4 h-4 text-[#C26518]" strokeWidth={2} />
                  <span className="ml-1.5 text-[12px] font-extrabold text-[#3F2C1E]">
                    {cartCount}
                  </span>
                </span>
                <span className="hidden xl:inline text-[12.5px] font-bold text-[#6F5A4C] border-l border-[#DFD2C2] pl-2">
                  {cartSubtotal > 0 ? `₹${cartSubtotal}` : 'Cart'}
                </span>
              </button>

              <div ref={accountRef} className="relative hidden sm:block">
                <button
                  type="button"
                  onClick={() => setAccountOpen((v) => !v)}
                  className="inline-flex items-center gap-1.5 h-9 pl-2 pr-3 rounded-lg bg-gradient-to-r from-[#3F2C1E] to-[#5A3A23] hover:brightness-110 text-white text-[13px] font-semibold shadow-sm transition-all cursor-pointer"
                >
                  <span className="w-6 h-6 rounded-md bg-white/15 flex items-center justify-center">
                    <User className="w-3.5 h-3.5" strokeWidth={2.2} />
                  </span>
                  <span>Account</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${accountOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                <AnimatePresence>
                  {accountOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      className="absolute right-0 top-full mt-2 w-52 rounded-xl bg-white border border-[#E6DFD5] shadow-lg p-2 z-50"
                    >
                      <div className="px-3 py-2 border-b border-[#EFE8DE] mb-1">
                        <p className="text-[12.5px] font-extrabold text-[#3F2C1E] flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-[#C26518]" />
                          <span>Poshya Store</span>
                        </p>
                        <p className="text-[11px] text-[#6F5A4C]">Pantry &amp; Bulk Orders</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setAccountOpen(false);
                          setCartOpen(true);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg text-[13px] font-medium text-[#564031] hover:bg-[#FBF7F0] hover:text-[#B45309] transition-colors cursor-pointer"
                      >
                        My Bag ({cartCount})
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setAccountOpen(false);
                          scrollToSection('#horeca');
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg text-[13px] font-medium text-[#564031] hover:bg-[#FBF7F0] hover:text-[#B45309] transition-colors cursor-pointer"
                      >
                        Bulk / HoReCa Quote
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle Menu"
                className="lg:hidden w-8 h-8 flex items-center justify-center rounded-lg text-[#3F2C1E] hover:bg-[#FBF7F0]"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Expandable Search Bar Below Navbar (Desktop & Mobile) */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-[#ECE6DD] bg-[#FBF7F0] overflow-hidden"
            >
              <div className="max-w-3xl mx-auto px-3.5 sm:px-6 py-3">
                <div className="flex items-center gap-2 bg-white border border-[#E2D6C7] focus-within:border-[#C26518] rounded-lg px-3.5 py-2 transition-colors">
                  <Search className="w-4 h-4 text-[#6F5A4C] shrink-0" />
                  <input
                    type="text"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search hummus, dips, lavash, sticks..."
                    className="flex-1 text-[13.5px] bg-transparent outline-none text-[#3F2C1E] placeholder-[#8C7768]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="text-[12px] text-[#6F5A4C] hover:text-[#3F2C1E] cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery('');
                    }}
                    aria-label="Close search"
                    className="text-[#6F5A4C] hover:text-[#3F2C1E] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {searchQuery.trim().length > 0 && (
                  <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-60 overflow-y-auto">
                    {filteredProducts.length === 0 ? (
                      <p className="text-[13px] text-[#6F5A4C] py-2">
                        No matching products found.
                      </p>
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
                          className="flex items-center gap-2.5 p-2 rounded-lg bg-white border border-[#E6DFD5] hover:border-[#C26518] text-left cursor-pointer transition-colors"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-10 h-10 rounded-md object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-[13px] font-bold text-[#3F2C1E] truncate">
                              {item.name}
                            </p>
                            <p className="text-[11.5px] font-semibold text-[#B45309]">
                              ₹{item.price}
                            </p>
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

        {/* Mobile Drawer Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden border-t border-[#ECE6DD] bg-white overflow-hidden"
            >
              <div className="px-3.5 py-3 space-y-1">
                {[
                  { label: 'Home', href: '#home' },
                  { label: 'All Products', href: '#products' },
                  { label: 'HoReCa Bulk Packs', href: '#horeca' },
                  { label: 'Contact Us', href: '#footer' },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="block px-3 py-2.5 rounded-lg text-[13.5px] font-semibold text-[#3F2C1E] hover:bg-[#FBF7F0] hover:text-[#B45309]"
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
