import { ArrowUpRight } from 'lucide-react';
import imgDips from '../../assets/imgs/products/product1.jpeg';
import imgLavash from '../../assets/imgs/products/product9.jpeg';
import imgSticks from '../../assets/imgs/products/product11.jpeg';

const CATEGORY_CARDS = [
  {
    id: 'dips',
    title: 'Dips & Hummus',
    count: '4 Items',
    filter: 'Dips & Hummus',
    image: imgDips,
    objectPos: '50% 76%',
  },
  {
    id: 'lavash',
    title: 'Baked Lavash',
    count: '5 Items',
    filter: 'Lavash',
    image: imgLavash,
    objectPos: '50% 25%',
  },
  {
    id: 'sticks',
    title: 'Crispy Sticks',
    count: '3 Items',
    filter: 'Sticks',
    image: imgSticks,
    objectPos: '50% 25%',
  },
];

export default function CategoriesSection() {
  const handleSelect = (category) => {
    window.dispatchEvent(new CustomEvent('poshya:filter-category', { detail: category }));
    const el = document.querySelector('#products');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="categories" className="w-full pt-7 pb-2 sm:pt-12 sm:pb-4 scroll-mt-28">
      <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-10">
        <div className="flex items-end justify-between gap-4 mb-4 sm:mb-7">
          <div>
            <p className="text-[10.5px] sm:text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#C26518]">
              Curated Range
            </p>
            <h2 className="text-[19px] sm:text-[28px] font-extrabold text-[#3F2C1E] tracking-tight mt-0.5">
              Shop by Category
            </h2>
          </div>

          <button
            type="button"
            onClick={() => handleSelect('All')}
            className="text-[12px] sm:text-[13.5px] font-bold text-[#6F5A4C] hover:text-[#C26518] transition-colors cursor-pointer"
          >
            View All →
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2.5 sm:gap-6">
          {CATEGORY_CARDS.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleSelect(cat.filter)}
              className="group text-left rounded-xl bg-[#FBF7F0]/85 hover:bg-white border border-[#E6DFD5] hover:border-[#C26518] p-2 sm:p-4 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(63,44,30,0.09)] transition-all duration-300 flex flex-col-reverse sm:flex-row items-center justify-between gap-2 sm:gap-4 cursor-pointer"
            >
              <div className="min-w-0 w-full text-center sm:text-left">
                <h3 className="text-[12px] sm:text-[18px] font-extrabold text-[#3F2C1E] group-hover:text-[#B45309] truncate transition-colors">
                  {cat.title}
                </h3>
                <div className="mt-0.5 sm:mt-2 inline-flex items-center gap-1.5 text-[10.5px] sm:text-[12.5px] font-semibold text-[#6F5A4C]">
                  <span>{cat.count}</span>
                  <span className="hidden sm:inline-flex w-5 h-5 rounded-full bg-white border border-[#E2D6C7] group-hover:bg-[#3F2C1E] group-hover:border-[#3F2C1E] group-hover:text-white items-center justify-center transition-colors">
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>

              <div className="w-full sm:w-28 aspect-square rounded-lg sm:rounded-xl overflow-hidden bg-white border border-[#EFE7DC] shrink-0">
                <img
                  src={cat.image}
                  alt={cat.title}
                  style={{ objectPosition: cat.objectPos }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
