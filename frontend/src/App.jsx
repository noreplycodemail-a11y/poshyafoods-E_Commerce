import { StoreProvider, useStore } from './context/StoreContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import AboutPage from './pages/AboutPage';
import HorecaPage from './pages/HorecaPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

const PAGE_MAP = {
  home: <HomePage />,
  shop: <ShopPage />,
  about: <AboutPage />,
  horeca: <HorecaPage />,
  contact: <ContactPage />,
  404: <NotFoundPage />,
};

function PageSwitch() {
  const { currentPage } = useStore();
  return <Layout>{PAGE_MAP[currentPage] || <NotFoundPage />}</Layout>;
}

export default function App() {
  return (
    <StoreProvider>
      <PageSwitch />
    </StoreProvider>
  );
}
