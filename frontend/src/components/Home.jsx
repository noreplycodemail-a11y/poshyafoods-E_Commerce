import Navbar from './common/Navbar';
import HeroSection from './home/HeroSection';
import ProductsSection from './home/ProductsSection';
import HorecaSection from './home/HorecaSection';
import Footer from './common/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0C1B22] overflow-x-clip">
      {/* 1. NAVBAR & CART */}
      <Navbar />

      <main className="flex-1">
        {/* 2. HERO SLIDER SECTION */}
        <HeroSection />

        {/* 3. OUR PRODUCTS & PAIRING SECTION */}
        <ProductsSection />

        {/* 4. HORECA BULK BANNER SECTION */}
        <HorecaSection />
      </main>

      {/* 5. FOOTER */}
      <Footer />
    </div>
  );
}
