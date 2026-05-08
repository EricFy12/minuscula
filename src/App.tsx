import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import './App.css';

import Navbar from './components/Navbar';
import Footer from './sections/Footer';
import { ExperienceModal, type ExperienceId } from './sections/Experiences';

import HomePage from './pages/HomePage';
import CartaPage from './pages/CartaPage';
import VinsPage from './pages/VinsPage';

const validRoutes = new Set(['/', '/carta', '/vins']);

function normalizePath(pathname: string) {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

function getCurrentPath() {
  const normalized = normalizePath(window.location.pathname);
  return validRoutes.has(normalized) ? normalized : '/';
}

function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 1800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[linear-gradient(180deg,#f8f4ed_0%,#eee4d8_100%)]"
    >
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 flex flex-col items-center"
        >
          <img
            src="/images/logo-la-miniscula.png"
            alt="Logotip de La Minúscula"
            className="mb-4 h-16 w-16 object-contain opacity-90 md:h-20 md:w-20"
          />
          <span className="font-serif text-4xl text-[#2e2925] md:text-5xl">
            La Minúscula
          </span>
        </motion.div>

        <div className="mx-auto h-[2px] w-52 overflow-hidden rounded bg-[#2e2925]/15">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="h-full w-full bg-[#b77657]"
          />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-4 text-xs uppercase tracking-[0.18em] text-[#5e5751]"
        >
          Preparant una experiència a foc lent
        </motion.p>
      </div>
    </motion.div>
  );
}

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);
  const [currentPath, setCurrentPath] = useState(getCurrentPath);
  const [currentHash, setCurrentHash] = useState(window.location.hash);
  const [activeExperienceId, setActiveExperienceId] = useState<ExperienceId | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(getCurrentPath());
      setCurrentHash(window.location.hash);
    };

    const handleHashChange = () => {
      setCurrentHash(window.location.hash);
    };

    const handleDocumentClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement;
      const anchor = target.closest('a');

      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('#') || anchor.target === '_blank' || anchor.hasAttribute('download')) return;

      const url = new URL(anchor.href, window.location.origin);
      const normalized = normalizePath(url.pathname);

      if (url.origin !== window.location.origin || !validRoutes.has(normalized)) return;

      event.preventDefault();
      window.history.pushState({}, '', `${normalized}${url.hash}`);
      setCurrentPath(normalized);
      setCurrentHash(url.hash);
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handleHashChange);
    document.addEventListener('click', handleDocumentClick);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handleHashChange);
      document.removeEventListener('click', handleDocumentClick);
    };
  }, []);

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isLoading]);

  useEffect(() => {
    const failsafe = setTimeout(() => {
      setIsLoading(false);
      setShowContent(true);
    }, 3200);

    return () => clearTimeout(failsafe);
  }, []);

  useEffect(() => {
    if (!showContent) return;

    if (currentHash) {
      const id = currentHash.replace('#', '');
      const target = document.getElementById(id);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
      return;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [showContent, currentPath, currentHash]);

  const openExperienceModal = (experienceId: ExperienceId) => {
    setActiveExperienceId(experienceId);
  };

  const closeExperienceModal = () => {
    setActiveExperienceId(null);
  };

  const openReservationModal = () => {
    openExperienceModal('reserva-habitual');
  };

  const activePage = useMemo(() => {
    if (currentPath === '/carta') return <CartaPage onOpenReservation={openReservationModal} />;
    if (currentPath === '/vins') return <VinsPage />;
    return <HomePage onOpenExperience={openExperienceModal} onOpenReservation={openReservationModal} />;
  }, [currentPath]);

  const handleLoadingComplete = () => {
    setIsLoading(false);
    setTimeout(() => setShowContent(true), 100);
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}
      </AnimatePresence>

      {showContent && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <Navbar currentPath={currentPath} onOpenReservation={openReservationModal} />
          {activePage}
          <Footer
            onOpenReservation={openReservationModal}
            variant={currentPath === '/vins' ? 'dark' : 'light'}
          />
          <AnimatePresence>
            {activeExperienceId && (
              <ExperienceModal
                activeId={activeExperienceId}
                onClose={closeExperienceModal}
              />
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </>
  );
}

export default App;
