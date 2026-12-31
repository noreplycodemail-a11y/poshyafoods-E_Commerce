import { ShoppingCart, Plus } from 'lucide-react';
import imgPeriPeriHummus from '../../assets/imgs/products/product1.jpeg';
import imgClassicHummus from '../../assets/imgs/products/product2.jpeg';
import imgChipotleDip from '../../assets/imgs/products/product3.jpeg';
import imgMultigrainLavash from '../../assets/imgs/products/product10.jpeg';
import imgPizzaStick from '../../assets/imgs/products/product11.jpeg';
import imgSuperSeedLavash from '../../assets/imgs/products/product17.jpeg';

const COMBOS = [
  {
    id: 'combo-party-dip-lavash',
    name: 'Party Dip & Lavash Box',
    pairing: 'Peri Peri Hummus × Multigrain Lavash',
    badge: 'Save 15%',
    price: 349,
    mrp: 408,
    weight: 'Combo Pack (330g)',
    image: imgPeriPeriHummus,
    pairImages: [
      { src: imgPeriPeriHummus, pos: '50% 76%', alt: 'Peri Peri Hummus' },
      { src: imgMultigrainLavash, pos: '50% 25%', alt: 'Multigrain Lavash' },
    ],
  },
  {
    id: 'combo-movie-night',
    name: 'Smoky Movie Night Pack',
    pairing: 'Chipotle Dip × Pizza Stick',
    badge: 'Save 18%',
    price: 279,
    mrp: 338,
    weight: 'Combo Pack (330g)',
    image: imgChipotleDip,
    pairImages: [
      { src: imgChipotleDip, pos: '50% 76%', alt: 'Chipotle Dip' },
      { src: imgPizzaStick, pos: '50% 25%', alt: 'Pizza Stick' },
    ],
  },
  {
    id: 'combo-protein-duo',
    name: 'Protein Snack & Dip Duo',
    pairing: 'Classic Hummus × Super Seed Lavash',
    badge: 'Save 15%',
    price: 339,
    mrp: 398,
    weight: 'Combo Pack (330g)',
    image: imgClassicHummus,
    pairImages: [
      { src: imgClassicHummus, pos: '50% 76%', alt: 'Classic Hummus' },
      { src: imgSuperSeedLavash, pos: '50% 25%', alt: 'Super Seed Lavash' },
    ],
  },
];

export default function CombosSection() {
  const handleAddCombo = (combo) => {
    window.dispatchEvent(
      new CustomEvent('poshya:add-to-cart', {
        detail: {
          product: { ...combo, weights: [combo.weight] },
          weight: combo.weight,
        },
      }),
    );
  };

  return (
    <section id="combos" className="w-full py-5 sm:py-14 scroll-mt-28">
      <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-10">
        <div className="flex items-end justify-between gap-4 mb-3.5 sm:mb-8">
          <div>
            <p className="text-[10.5px] sm:text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#C26518]">
              Curated Value Boxes
            </p>
            <h2 className="text-[19px] sm:text-[32px] font-extrabold text-[#3F2C1E] tracking-tight mt-0.5">
              Bestseller Combos
            </h2>
          </div>

          <span className="text-[11px] sm:text-[13px] font-semibold text-[#6F5A4C]">
            Dip + Crunch Bundles
          </span>
        </div>

        <div className="flex md:grid md:grid-cols-3 gap-3 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-1 md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {COMBOS.map((combo) => (
            <div
              key={combo.id}
              className="group w-[78%] sm:w-[60%] md:w-auto shrink-0 snap-start rounded-xl bg-white border border-[#E6DFD5] hover:border-[#C26518] p-2.5 sm:p-5 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(63,44,30,0.09)] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Dual Product Visual Stage */}
                <div className="relative rounded-lg sm:rounded-xl bg-[#FBF7F0] p-1.5 sm:p-2.5 border border-[#EFE7DC]">
                  <div className="grid grid-cols-2 gap-1.5 sm:gap-2 relative">
                    {combo.pairImages.map((img) => (
                      <div
                        key={img.alt}
                        className="aspect-square rounded-md sm:rounded-lg overflow-hidden bg-white border border-[#EFE7DC]"
                      >
                        <img
                          src={img.src}
                          alt={img.alt}
                          style={{ objectPosition: img.pos }}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                        />
                      </div>
                    ))}

                    <span
                      aria-hidden="true"
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 sm:w-7 sm:h-7 rounded-full bg-white border border-[#E2D6C7] shadow-sm flex items-center justify-center text-[#C26518]"
                    >
                      <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5" strokeWidth={2.5} />
                    </span>
                  </div>
                </div>

                {/* Minimal Title & Pairing Line */}
                <div className="mt-2.5 sm:mt-3.5">
                  <h3 className="text-[14px] sm:text-[18px] font-extrabold text-[#3F2C1E] group-hover:text-[#B45309] truncate transition-colors">
                    {combo.name}
                  </h3>
                  <p className="text-[11px] sm:text-[13px] font-medium text-[#6F5A4C] truncate mt-0.5">
                    {combo.pairing}
                  </p>
                </div>
              </div>

              {/* Price & 1-Click Add Combo CTA */}
              <div className="mt-2.5 sm:mt-4 pt-2.5 sm:pt-3.5 border-t border-[#F0EAE0] flex items-center justify-between gap-2 sm:gap-3">
                <div className="flex items-baseline gap-1.5 sm:gap-2">
                  <span className="text-[15.5px] sm:text-[20px] font-extrabold text-[#B45309]">
                    ₹{combo.price}
                  </span>
                  <span className="text-[11px] sm:text-[12.5px] text-[#8C7768] line-through font-medium">
                    ₹{combo.mrp}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleAddCombo(combo)}
                  className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-lg bg-gradient-to-r from-[#3F2C1E] to-[#9A4D16] hover:brightness-110 text-white text-[11px] sm:text-[13px] font-bold shadow-xs active:scale-[0.98] transition-all cursor-pointer shrink-0"
                >
                  <ShoppingCart className="w-3 h-3 sm:w-3.5 sm:h-3.5" strokeWidth={2} />
                  <span className="sm:hidden">Add</span>
                  <span className="hidden sm:inline">Add Combo</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
