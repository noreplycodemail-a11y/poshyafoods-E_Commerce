import Navbar from './Navbar';
import Footer from './Footer';
import CartDrawer from './CartDrawer';
import QuickViewModal from './QuickViewModal';
import MobileBottomNav from './MobileBottomNav';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../pages/ShopPage';

export default function Layout({ children }) {
  const {
    selectedWeights,
    wishlist,
    toggleWishlist,
    cart,
    cartOpen,
    setCartOpen,
    addToCart,
    updateQty,
    removeFromCart,
    quickViewProduct,
    setQuickViewProduct,
  } = useStore();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0C1B22] pb-14 lg:pb-0 overflow-x-clip">
      <Navbar products={PRODUCTS} />

      <main className="flex-1">{children}</main>

      <Footer />

      <QuickViewModal
        product={quickViewProduct}
        initialWeight={quickViewProduct ? selectedWeights[quickViewProduct.id] : '180g'}
        isWished={quickViewProduct ? wishlist.includes(quickViewProduct.id) : false}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={addToCart}
        onToggleWishlist={toggleWishlist}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={updateQty}
        onRemove={removeFromCart}
      />

      <MobileBottomNav />
    </div>
  );
}
