import Navbar from './common/Navbar';
import HeroSection from './home/HeroSection';
import CategoriesSection from './home/CategoriesSection';
import ProductsSection from './home/ProductsSection';
import CombosSection from './home/CombosSection';
import NewArrivalsSection from './home/NewArrivalsSection';
import FlashDealsSection from './home/FlashDealsSection';
import HorecaSection from './home/HorecaSection';
import Footer from './common/Footer';


export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#3F2C1E] overflow-x-clip">
      {/* 1. NAVBAR & CART */}
      <Navbar />

      <main className="flex-1">
        {/* 2. HERO SLIDER SECTION */}
        <HeroSection />

        {/* 3. SHOP BY CATEGORY */}
        <CategoriesSection />

        {/* 4. OUR PRODUCTS & PAIRING SECTION */}
        <ProductsSection />

        {/* 5. BESTSELLER COMBOS SECTION */}
        <CombosSection />

        {/* 6. NEW ARRIVALS EDITORIAL SECTION */}
        <NewArrivalsSection />

        {/* 7. FLASH DEALS SECTION */}
        <FlashDealsSection />

        {/* 8. HORECA BULK BANNER SECTION */}
        <HorecaSection />
       
      </main>
     

      {/* 5. FOOTER */}
      <Footer />
    </div>
  );
}
