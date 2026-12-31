import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import SpatulaCursor from '../effects/SpatulaCursor';
import VegetableDropEffect from '../effects/VegetableDropEffect';

export default function PublicLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  const isHome = pathname === '/';

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F0E6] text-[#252925]">
      <SpatulaCursor />
      <VegetableDropEffect />
      <Navbar />
      <main className={`flex-1 ${isHome ? '' : 'pt-[72px]'}`}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
