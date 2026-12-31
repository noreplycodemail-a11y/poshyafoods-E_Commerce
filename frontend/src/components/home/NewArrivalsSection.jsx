import { Plus, ArrowRight } from 'lucide-react';
import imgWholeWheatLavash from '../../assets/imgs/products/product16.jpeg';
import imgPizzaStick from '../../assets/imgs/products/product11.jpeg';
import imgChilliFlaxLavash from '../../assets/imgs/products/product12.jpeg';
import imgSuperSeedLavash from '../../assets/imgs/products/product17.jpeg';

const NEW_ARRIVALS = [
  {
    id: 'whole-wheat-lavash',
    name: 'Whole Wheat Lavash',
    category: 'Lavash',
    note: 'Roasted wheat & sesame · 150g',
    price: 149,
    weights: ['150g', '300g', '500g'],
    rating: 4.9,
    reviews: 133,
    image: imgWholeWheatLavash,
    objectPos: '50% 25%',
    cropClass: 'group-hover:scale-105',
    description: 'Wholesome 100% whole-wheat baked lavash strips with light sesame crunch.',
  },
  {
    id: 'chilli-flax-lavash',
    name: 'Chilli Flax Lavash',
    category: 'Lavash',
    note: 'Flaxseeds & chilli · 150g',
    price: 159,
    weights: ['150g', '300g', '500g'],
    rating: 4.8,
    reviews: 109,
    image: imgChilliFlaxLavash,
    objectPos: '50% 25%',
    cropClass: 'group-hover:scale-105',
    description: 'Fiery crushed red chilli and roasted flaxseed lavash crackers with bold crunch.',
  },
  {
    id: 'pizza-stick',
    name: 'Pizza Stick',
    category: 'Sticks',
    note: 'Italian herbs & garlic · 150g',
    price: 139,
    weights: ['150g', '300g', '500g'],
    rating: 4.9,
    reviews: 147,
    image: imgPizzaStick,
    objectPos: '50% 25%',
    cropClass: 'group-hover:scale-105',
    description: 'Crunchy baked breadsticks infused with Italian herbs, tomato, and garlic.',
  },
  {
    id: 'super-seed-lavash',
    name: 'Super Seed Lavash',
    category: 'Lavash',
    note: '4-seed crunch · 150g',
    price: 169,
    weights: ['150g', '300g', '500g'],
    rating: 5.0,
    reviews: 121,
    image: imgSuperSeedLavash,
    objectPos: '50% 25%',
    cropClass: 'group-hover:scale-105',
    description: 'Loaded with flax, sesame, pumpkin, and chia seeds for guilt-free snacking.',
  },
];

export default function NewArrivalsSection() {
  const openQuickView = (product) => {
    window.dispatchEvent(new CustomEvent('poshya:quick-view', { detail: product }));
  };

  const quickAdd = (e, product) => {
    e.stopPropagation();
    window.dispatchEvent(new CustomEvent('poshya:add-to-cart', { detail: { product } }));
  };

  const scrollToAll = () => {
    window.dispatchEvent(new CustomEvent('poshya:filter-category', { detail: 'All' }));
    const el = document.querySelector('#products');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="new-arrivals"
      className="w-full py-7 sm:py-14 bg-[#FBF7F0]/70 border-y border-[#EFE7DC]/80 scroll-mt-28"
    >
      <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-10">
        {/* Minimal Header */}
        <div className="flex items-end justify-between gap-4 mb-4 sm:mb-8">
          <div>
            <p className="text-[10.5px] sm:text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#C26518]">
              Just Dropped
            </p>
            <h2 className="text-[19px] sm:text-[30px] font-extrabold text-[#3F2C1E] tracking-tight mt-0.5">
              New Arrivals
            </h2>
          </div>

          <button
            type="button"
            onClick={scrollToAll}
            className="inline-flex items-center gap-1.5 text-[12px] sm:text-[13.5px] font-bold text-[#6F5A4C] hover:text-[#C26518] transition-colors cursor-pointer"
          >
            <span>Explore Store</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>

        {/* Clean Minimal Gallery Grid (2x2 on Phone, 4-col Lookbook on Desktop) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {NEW_ARRIVALS.map((item) => (
            <div
              key={item.id}
              onClick={() => openQuickView(item)}
              className="group cursor-pointer"
            >
              {/* Borderless Studio Image Frame */}
              <div className="aspect-[4/4.3] rounded-xl sm:rounded-2xl overflow-hidden bg-white shadow-[0_8px_24px_rgba(63,44,30,0.05)] group-hover:shadow-[0_16px_34px_rgba(63,44,30,0.1)] transition-all duration-300 relative">
                <img
                  src={item.image}
                  alt={item.name}
                  style={{ objectPosition: item.objectPos }}
                  className={`w-full h-full object-cover transition-transform duration-500 ease-out ${item.cropClass}`}
                />

                {/* Minimal Corner Quick-Add Circle */}
                <button
                  type="button"
                  onClick={(e) => quickAdd(e, item)}
                  aria-label={`Add ${item.name} to cart`}
                  className="absolute bottom-2.5 right-2.5 sm:bottom-3.5 sm:right-3.5 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/95 backdrop-blur-sm text-[#3F2C1E] hover:bg-[#3F2C1E] hover:text-white border border-[#E2D6C7] shadow-md flex items-center justify-center transition-all duration-200 cursor-pointer"
                >
                  <Plus className="w-4 h-4" strokeWidth={2.4} />
                </button>
              </div>

              {/* Clean Minimal Typography Below */}
              <div className="pt-2.5 sm:pt-3.5 px-0.5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-[13.5px] sm:text-[16px] font-bold text-[#3F2C1E] group-hover:text-[#C26518] transition-colors truncate">
                    {item.name}
                  </h3>
                  <span className="text-[13.5px] sm:text-[16px] font-extrabold text-[#B45309] shrink-0">
                    ₹{item.price}
                  </span>
                </div>
                <p className="text-[11px] sm:text-[12.5px] text-[#8B7666] truncate mt-0.5">
                  {item.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
