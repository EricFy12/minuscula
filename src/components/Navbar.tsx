import { useEffect, useMemo, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

type NavbarProps = {
  currentPath: string;
  onOpenReservation?: () => void;
};

type NavLink = {
  name: string;
  href: string;
  isActive?: boolean;
};

function normalizePath(path: string) {
  if (!path || path === '/') return '/';
  return path.endsWith('/') ? path.slice(0, -1) : path;
}

export default function Navbar({ currentPath, onOpenReservation }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const normalizedPath = normalizePath(currentPath);

  const sectionHref = (sectionId: string) =>
    normalizedPath === '/' ? `#${sectionId}` : `/#${sectionId}`;

  const navLinks = useMemo<NavLink[]>(
    () => [
      {
        name: 'Inici',
        href: normalizedPath === '/' ? '#inicio' : '/',
        isActive: normalizedPath === '/',
      },
      {
        name: 'Carta',
        href: '/carta',
        isActive: normalizedPath === '/carta',
      },
      {
        name: 'Vins',
        href: '/vins',
        isActive: normalizedPath === '/vins',
      },
      { name: 'Experiències', href: sectionHref('experiencies') },
      { name: 'Nosaltres', href: sectionHref('espai') },
      { name: 'Contacte', href: sectionHref('contacte') },
    ],
    [normalizedPath],
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [normalizedPath]);

  const isOverlayMode = normalizedPath === '/' && !isScrolled;
  const shellClass = isOverlayMode
    ? 'border-b border-[rgba(214,174,132,0.18)] bg-[rgba(26,18,15,0.45)] shadow-[0_10px_28px_rgba(8,5,4,0.2)] backdrop-blur-[4px]'
    : 'border-b border-[rgba(214,174,132,0.22)] bg-[rgba(26,18,15,0.72)] shadow-[0_16px_36px_rgba(7,5,4,0.34)] backdrop-blur-[8px]';

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${shellClass}`}
      >
        <div className="container-custom">
          <div className="flex h-[5.8rem] items-center justify-between px-1 sm:px-2 lg:px-3">
            <a
              href={normalizedPath === '/' ? '#inicio' : '/'}
              className="group flex items-center gap-3 rounded-full border border-[rgba(214,174,132,0.14)] bg-[rgba(41,28,24,0.36)] px-2.5 py-2 pr-3 shadow-[0_8px_24px_rgba(7,5,4,0.22)] transition-colors duration-300 hover:border-[rgba(214,174,132,0.28)]"
            >
              <img
                src="/images/logo-la-miniscula.png"
                alt="La Minúscula"
                className="h-10 w-10 rounded-full bg-[#ece2d5] object-contain shadow-[0_7px_16px_rgba(0,0,0,0.35)] md:h-[2.95rem] md:w-[2.95rem]"
              />
              <span className="font-serif text-[1.72rem] leading-none text-[#F6EEE6] drop-shadow-[0_2px_12px_rgba(0,0,0,0.42)]">
                La <span className="text-gold">Minúscula</span>
              </span>
            </a>

            <div className="hidden items-center gap-8 md:flex">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  aria-current={link.isActive ? 'page' : undefined}
                  className={`group relative pb-1.5 text-[0.95rem] font-medium tracking-[0.03em] transition-colors duration-300 focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A69]/75 focus-visible:ring-offset-2 focus-visible:ring-offset-[rgba(26,18,15,0.9)] ${
                    link.isActive
                      ? 'text-[#F6EEE6]'
                      : 'text-[#D7C4B6] hover:text-[#C98A69]'
                  }`}
                >
                  {link.name}
                  <span
                    className={`pointer-events-none absolute -bottom-[2px] left-1/2 h-px -translate-x-1/2 rounded-full transition-all duration-400 ${
                      link.isActive
                        ? 'w-[calc(100%-0.35rem)] bg-[linear-gradient(90deg,rgba(214,174,132,0.45)_0%,rgba(214,174,132,0.95)_48%,rgba(201,138,105,0.6)_100%)]'
                        : 'w-0 bg-[linear-gradient(90deg,rgba(201,138,105,0.55)_0%,rgba(201,138,105,0.95)_100%)] group-hover:w-[calc(100%-0.45rem)]'
                    }`}
                  />
                </a>
              ))}
            </div>

            <div className="hidden md:block">
              <button
                type="button"
                onClick={onOpenReservation}
                className="inline-flex items-center justify-center rounded-full border border-[#D6AE84]/42 bg-[linear-gradient(135deg,#B87353_0%,#9F5F45_100%)] px-5 py-2.5 text-[0.77rem] font-semibold uppercase tracking-[0.12em] text-[#FDF2E6] shadow-[0_12px_28px_rgba(91,48,33,0.34)] transition-all duration-300 hover:-translate-y-[1px] hover:border-[#E0BC97]/55 hover:bg-[linear-gradient(135deg,#C98A69_0%,#A8674C_100%)] hover:shadow-[0_18px_34px_rgba(91,48,33,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0BC97]/75 focus-visible:ring-offset-2 focus-visible:ring-offset-[rgba(26,18,15,0.9)]"
              >
                Reservar
              </button>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="rounded-full border border-[rgba(214,174,132,0.2)] bg-[rgba(42,28,24,0.45)] p-2 text-[#F6EEE6] transition-all duration-300 hover:border-[rgba(214,174,132,0.34)] hover:bg-[rgba(60,40,34,0.52)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A69]/75 focus-visible:ring-offset-2 focus-visible:ring-offset-[rgba(26,18,15,0.9)] md:hidden"
              aria-label={isMobileMenuOpen ? 'Tancar menú' : 'Obrir menú'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            id="mobile-nav"
            className="fixed inset-x-4 top-[5.95rem] z-40 rounded-2xl border border-[rgba(214,174,132,0.24)] bg-[rgba(26,18,15,0.93)] p-6 shadow-[0_26px_48px_rgba(6,4,3,0.5)] backdrop-blur-lg md:hidden"
          >
            <div className="flex flex-col items-center gap-6">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`w-full rounded-lg px-4 py-2 text-center font-serif text-2xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A69]/75 focus-visible:ring-offset-2 focus-visible:ring-offset-[rgba(26,18,15,0.9)] ${
                    link.isActive
                      ? 'text-[#F6EEE6]'
                      : 'text-[#D7C4B6] hover:text-[#C98A69]'
                  }`}
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.54 }}
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenReservation?.();
                }}
                className="mt-2 inline-flex items-center justify-center rounded-full border border-[#D6AE84]/42 bg-[linear-gradient(135deg,#B87353_0%,#9F5F45_100%)] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FDF2E6] shadow-[0_12px_28px_rgba(91,48,33,0.34)] transition-all duration-300 hover:border-[#E0BC97]/55 hover:bg-[linear-gradient(135deg,#C98A69_0%,#A8674C_100%)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0BC97]/75 focus-visible:ring-offset-2 focus-visible:ring-offset-[rgba(26,18,15,0.9)]"
              >
                Reservar
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
