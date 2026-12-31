import { createContext, useContext, useState, useEffect } from 'react';

const StoreContext = createContext(null);

const VALID_PAGES = ['home', 'shop', 'about', 'horeca', 'contact', '404'];

function getPageFromHash() {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (!hash) return 'home';
  return VALID_PAGES.includes(hash) ? hash : '404';
}

export function StoreProvider({ children }) {
  const [currentPage, setCurrentPage] = useState(getPageFromHash);
  const [selectedTab, setSelectedTab] = useState('All');
  const [selectedWeights] = useState({});
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    const onHashChange = () => setCurrentPage(getPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (page) => {
    const next = VALID_PAGES.includes(page) ? page : '404';
    setCurrentPage(next);
    window.location.hash = next === 'home' ? '' : `#${next}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const addToCart = (product, weight) => {
    const packWeight = weight || selectedWeights[product.id] || product.weights?.[0] || '180g';
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id && i.weight === packWeight);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id && i.weight === packWeight ? { ...i, qty: i.qty + 1 } : i,
        );
      }
      return [...prev, { ...product, weight: packWeight, qty: 1 }];
    });
    setCartOpen(true);
  };

  const updateQty = (id, weight, delta) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.id === id && i.weight === weight ? { ...i, qty: i.qty + delta } : i,
        )
        .filter((i) => i.qty > 0),
    );
  };

  const removeFromCart = (id, weight) => {
    setCart((prev) => prev.filter((i) => !(i.id === id && i.weight === weight)));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <StoreContext.Provider
      value={{
        currentPage,
        navigateTo,
        selectedTab,
        setSelectedTab,
        selectedWeights,
        wishlist,
        toggleWishlist,
        cart,
        cartCount,
        cartOpen,
        setCartOpen,
        addToCart,
        updateQty,
        removeFromCart,
        quickViewProduct,
        setQuickViewProduct,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
