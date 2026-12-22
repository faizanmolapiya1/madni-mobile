import React, { Suspense, lazy, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { WhatsAppFloatingButton } from './WhatsAppFloatingButton';
import { AccountModal } from './AccountModal';
import { ToastContainer } from './ToastContainer';
import { ALL_PRODUCTS, SHOP_BRANDS } from '../data/products';

const NotFoundPage = lazy(() =>
  import('../pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

export const Layout: React.FC = () => {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, search]);

  const isInvalidProduct =
    pathname.startsWith('/product/') &&
    !ALL_PRODUCTS.some((p) => p.slug === pathname.slice('/product/'.length));

  const isInvalidBrand =
    pathname.startsWith('/brand/') &&
    !SHOP_BRANDS.some(
      (b) => b.slug.toLowerCase() === pathname.slice('/brand/'.length).toLowerCase()
    );

  if (isInvalidProduct || isInvalidBrand) {
    return (
      <Suspense fallback={null}>
        <NotFoundPage />
      </Suspense>
    );
  }

  return (
    <div className="relative min-h-screen flex flex-col bg-[#06152b] text-slate-100 overflow-x-clip">
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>

      <WhatsAppFloatingButton />
      <AccountModal />
      <ToastContainer />
    </div>
  );
};
