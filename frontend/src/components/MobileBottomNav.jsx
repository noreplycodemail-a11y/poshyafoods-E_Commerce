import { Home, ShoppingBag, ShoppingCart, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function MobileBottomNav() {
  const { currentPage, navigateTo, cartCount, setCartOpen } = useStore();

  const items = [
    {
      id: 'home',
      label: 'Home',
      icon: Home,
      active: currentPage === 'home',
      onClick: () => navigateTo('home'),
    },
    {
      id: 'shop',
      label: 'Shop',
      icon: ShoppingBag,
      active: currentPage === 'shop',
      onClick: () => navigateTo('404'),
    },
    {
      id: 'cart',
      label: 'Cart',
      icon: ShoppingCart,
      badge: cartCount,
      active: false,
      onClick: () => setCartOpen(true),
    },
    {
      id: 'account',
      label: 'Account',
      icon: User,
      active: false,
      onClick: () => navigateTo('404'),
    },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E6EAEF] shadow-[0_-6px_24px_rgba(12,27,34,0.06)]"
    >
      <div className="grid grid-cols-4 h-14 px-2">
        {items.map(({ id, label, icon: Icon, badge, active, onClick }) => (
          <button
            key={id}
            type="button"
            onClick={onClick}
            className={`relative flex flex-col items-center justify-center gap-0.5 text-[10.5px] font-semibold transition-colors cursor-pointer ${
              active ? 'text-[#2563EB]' : 'text-[#5C676E] active:text-[#2563EB]'
            }`}
          >
            <span className="relative inline-flex items-center justify-center">
              <Icon className="w-[18px] h-[18px]" strokeWidth={active ? 2.2 : 1.85} />
              {typeof badge === 'number' && badge > 0 && (
                <span className="absolute -top-1.5 -right-2.5 min-w-[15px] h-[15px] px-1 rounded-full bg-[#2563EB] text-white text-[9px] font-bold flex items-center justify-center ring-2 ring-white">
                  {badge}
                </span>
              )}
            </span>
            <span>{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
