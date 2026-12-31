import OurProducts from '../components/OurProducts';
import { useStore } from '../context/StoreContext';
import HorecaBanner from '../components/HorecaBanner';
import imgPeriPeriHummus from '../assets/imgs/products/product1.jpeg';
import imgClassicHummus from '../assets/imgs/products/product2.jpeg';
import imgChipotleDip from '../assets/imgs/products/product3.jpeg';
import imgNachosCheeseDip from '../assets/imgs/products/product4.jpeg';
import imgSourCreamDip from '../assets/imgs/products/product5.jpeg';
import imgHerbLavash from '../assets/imgs/products/product9.jpeg';
import imgMultigrainLavash from '../assets/imgs/products/product10.jpeg';
import imgPizzaStick from '../assets/imgs/products/product11.jpeg';
import imgChilliFlaxLavash from '../assets/imgs/products/product12.jpeg';
import imgSoupStick from '../assets/imgs/products/product13.jpeg';
import imgChilliGarlicSticks from '../assets/imgs/products/product14.jpeg';
import imgWholeWheatLavash from '../assets/imgs/products/product16.jpeg';
import imgSuperSeedLavash from '../assets/imgs/products/product17.jpeg';

export const PRODUCTS = [
  {
    id: 'peri-peri-hummus',
    name: 'Peri Peri Hummus',
    category: 'Dips & Hummus',
    format: 'Artisan Glass Jar',
    price: 249,
    weights: ['180g', '350g', '875g'],
    rating: 5.0,
    reviews: 184,
    tag: '100% Pure',
    image: imgPeriPeriHummus,
    description: 'Creamy chickpea hummus blended with real peri-peri peppers, herbs, and olive oil.',
  },
  {
    id: 'classic-hummus',
    name: 'Classic Hummus',
    category: 'Dips & Hummus',
    format: 'Artisan Glass Jar',
    price: 229,
    weights: ['180g', '350g', '875g'],
    rating: 4.9,
    reviews: 219,
    tag: 'Zero Preservatives',
    image: imgClassicHummus,
    description: 'Velvety traditional hummus crafted with roasted chickpeas, tahini, lemon, and olive oil.',
  },
  {
    id: 'chipotle-dip',
    name: 'Chipotle Dip',
    category: 'Dips & Hummus',
    format: 'Artisan Glass Jar',
    price: 199,
    weights: ['180g', '350g', '875g'],
    rating: 4.9,
    reviews: 176,
    tag: 'Smoky & Bold',
    image: imgChipotleDip,
    description: 'Smoky roasted chipotle peppers and herbs whipped into a rich, versatile dipping sauce.',
  },
  {
    id: 'nachos-cheese-dip',
    name: 'Nachos Cheese Jalapeno Dip',
    category: 'Dips & Hummus',
    format: 'Artisan Glass Jar',
    price: 219,
    weights: ['180g', '350g', '875g'],
    rating: 4.8,
    reviews: 162,
    tag: 'Chef Choice',
    image: imgNachosCheeseDip,
    description: 'Real aged cheese blended with crisp jalapenos — made for nachos, wraps, and fries.',
  },
  // {
  //   id: 'sour-cream-dip',
  //   name: 'Sour Cream Dip',
  //   category: 'Dips & Hummus',
  //   format: 'Artisan Glass Jar',
  //   price: 209,
  //   weights: ['180g', '350g', '875g'],
  //   rating: 4.9,
  //   reviews: 141,
  //   tag: 'Fresh Herbs',
  //   image: imgSourCreamDip,
  //   description: 'Cool, tangy sour cream dip seasoned with chives, herbs, and cracked pepper.',
  // },
  {
    id: 'multigrain-lavash',
    name: 'Multigrain Lavash',
    category: 'Lavash',
    format: 'Resealable Pouch',
    price: 159,
    weights: ['150g', '300g', '500g'],
    rating: 4.9,
    reviews: 198,
    tag: 'Baked Crunch',
    image: imgMultigrainLavash,
    description: 'Crisp oven-baked multigrain lavash flatbread crackers topped with toasted seeds.',
  },
  {
    id: 'herb-lavash',
    name: 'Herb Lavash',
    category: 'Lavash',
    format: 'Resealable Pouch',
    price: 149,
    weights: ['150g', '300g', '500g'],
    rating: 4.8,
    reviews: 152,
    tag: 'Zero Maida',
    image: imgHerbLavash,
    description: 'Fragrant oregano and garden-herb crisp lavash crackers — pairs perfectly with hummus.',
  },
  {
    id: 'whole-wheat-lavash',
    name: 'Whole Wheat Lavash',
    category: 'Lavash',
    format: 'Resealable Pouch',
    price: 149,
    weights: ['150g', '300g', '500g'],
    rating: 4.9,
    reviews: 133,
    tag: '100% Whole Wheat',
    image: imgWholeWheatLavash,
    description: 'Wholesome 100% whole-wheat baked lavash strips with light sesame crunch.',
  },
  {
    id: 'super-seed-lavash',
    name: 'Super Seed Lavash',
    category: 'Lavash',
    format: 'Resealable Pouch',
    price: 169,
    weights: ['150g', '300g', '500g'],
    rating: 5.0,
    reviews: 121,
    tag: 'Protein Rich',
    image: imgSuperSeedLavash,
    description: 'Loaded with flax, sesame, pumpkin, and chia seeds for guilt-free snacking.',
  },
  {
    id: 'chilli-flax-lavash',
    name: 'Chilli Flax Lavash',
    category: 'Lavash',
    format: 'Resealable Pouch',
    price: 159,
    weights: ['150g', '300g', '500g'],
    rating: 4.8,
    reviews: 109,
    tag: 'Spiced Bake',
    image: imgChilliFlaxLavash,
    description: 'Fiery crushed red chilli and roasted flaxseed lavash crackers with bold crunch.',
  },
  {
    id: 'pizza-stick',
    name: 'Pizza Stick',
    category: 'Sticks',
    format: 'Resealable Pouch',
    price: 139,
    weights: ['150g', '300g', '500g'],
    rating: 4.9,
    reviews: 147,
    tag: 'Kids Favourite',
    image: imgPizzaStick,
    description: 'Crunchy baked breadsticks infused with Italian herbs, tomato, and garlic.',
  },
  {
    id: 'soup-stick',
    name: 'Soup Stick',
    category: 'Sticks',
    format: 'Resealable Pouch',
    price: 129,
    weights: ['150g', '300g', '500g'],
    rating: 4.8,
    reviews: 165,
    tag: 'Olive Oil Baked',
    image: imgSoupStick,
    description: 'Light, golden baked sticks crafted with real flour and extra virgin olive oil.',
  },
  {
    id: 'chilli-garlic-sticks',
    name: 'Chilli Garlic Sticks',
    category: 'Sticks',
    format: 'Resealable Pouch',
    price: 149,
    weights: ['150g', '300g', '500g'],
    rating: 4.9,
    reviews: 118,
    tag: 'Zesty Crunch',
    image: imgChilliGarlicSticks,
    description: 'Crispy roasted garlic and red chilli baked sticks — bold evening snack.',
  },
];

export const PAIRINGS = [
  { dip: 'Peri Peri Hummus', snack: 'Multigrain Lavash' },
  { dip: 'Chipotle Dip', snack: 'Pizza Stick' },
  { dip: 'Classic Hummus', snack: 'Herb Lavash' },
  { dip: 'Nachos Cheese Dip', snack: 'Super Seed Lavash' },
  { dip: 'Sour Cream Dip', snack: 'Soup Stick' },
  { dip: 'Peri Peri Hummus', snack: 'Chilli Garlic Sticks' },
];

export default function ShopPage() {
  const { selectedTab } = useStore();
  const filtered =
    selectedTab === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedTab);

  return (
    <div className="pt-4">
      <OurProducts products={filtered} pairings={PAIRINGS} />
      <HorecaBanner />
    </div>
  );
}
