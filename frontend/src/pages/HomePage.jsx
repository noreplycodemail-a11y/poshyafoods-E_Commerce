import Hero from '../components/Hero';
import OurProducts from '../components/OurProducts';
import HorecaBanner from '../components/HorecaBanner';
import { PRODUCTS, PAIRINGS } from './ShopPage';

export default function HomePage() {
  return (
    <>
      <Hero products={PRODUCTS} />
      <OurProducts products={PRODUCTS} pairings={PAIRINGS} />
      <HorecaBanner />
    </>
  );
}
