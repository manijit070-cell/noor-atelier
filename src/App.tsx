import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ExhibitionHomePage } from './pages/ExhibitionHomePage';
import { CollectionsPage } from './pages/CollectionsPage';
import { SavoirFairePage } from './pages/SavoirFairePage';
import { SalonPage } from './pages/SalonPage';
import { initUnifiedScroll, scrollToTop } from './lib/scroll';

function ScrollManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    scrollToTop();
  }, [pathname]);

  return null;
}

export function App() {
  useEffect(() => {
    return initUnifiedScroll();
  }, []);

  return (
    <BrowserRouter>
      <ScrollManager />
      <a
        href="#main-exhibition"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#F7F2E8] focus:px-4 focus:py-2 focus:text-[#171412]"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-exhibition" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<ExhibitionHomePage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/savoir-faire" element={<SavoirFairePage />} />
          <Route path="/salon" element={<SalonPage />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
