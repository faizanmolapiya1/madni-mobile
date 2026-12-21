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
      {/* Vivid Luminous Crystal-Refraction Ambient Canvas Behind All Glass Panes */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      >
        {/* Base Deep Sapphire-Navy Atmospheric Gradient */}
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#071b3b_0%,#0b254f_36%,#081933_70%,#050d1d_100%)]" />

        {/* Subtle Crystal Refraction Grid */}
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />

        {/* Bright Floating Bokeh Orbs & Light Beams so Glass Panes Visibly Refract */}
        <div className="absolute -top-24 -left-20 w-[520px] h-[520px] rounded-full bg-sky-400/30 blur-[110px]" />
        <div className="absolute top-12 right-1/4 w-[420px] h-[420px] rounded-full bg-indigo-500/30 blur-[120px]" />
        <div className="absolute top-[18%] -right-24 w-[480px] h-[480px] rounded-full bg-brand-orange/30 blur-[115px]" />
        <div className="absolute top-[52%] -left-24 w-[440px] h-[440px] rounded-full bg-cyan-400/25 blur-[120px]" />
        <div className="absolute bottom-[-8%] right-[18%] w-[520px] h-[460px] rounded-full bg-orange-500/25 blur-[130px]" />
        <div className="absolute bottom-[15%] left-[35%] w-[360px] h-[360px] rounded-full bg-blue-400/25 blur-[110px]" />
      </div>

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
