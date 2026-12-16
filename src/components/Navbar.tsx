import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';

export type PageRoute = 'home' | 'tracking' | 'quote' | 'contact';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, options?: { sectionId?: string; quoteMode?: string }) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isAtTop, setIsAtTop] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const updateScrollState = () => {
      const currentY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, currentY / docHeight)) : 0;

      setScrollProgress(progress);
      setIsAtTop(currentY <= 32);

      if (currentY <= 32) {
        setIsVisible(true);
      } else if (currentY > lastScrollY.current + 4 && currentY > 80) {
        setIsVisible(false);
      } else if (currentY < lastScrollY.current - 4) {
        setIsVisible(true);
      }

      lastScrollY.current = currentY;
    };

    updateScrollState();
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateScrollState();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [currentPage]);

  const navItems: Array<{
    label: string;
    page: PageRoute;
    sectionId?: string;
    isActive: boolean;
  }> = [
    { label: 'Home', page: 'home', sectionId: 'top', isActive: currentPage === 'home' },
    { label: 'Services', page: 'home', sectionId: 'services', isActive: false },
    { label: 'Who Are We', page: 'home', sectionId: 'who-are-we', isActive: false },
    { label: 'Partners', page: 'home', sectionId: 'partners', isActive: false },
    { label: 'Tracking', page: 'tracking', isActive: currentPage === 'tracking' },
    { label: 'Contact', page: 'contact', isActive: currentPage === 'contact' },
  ];

  const handleLinkClick = (page: PageRoute, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, { sectionId });
  };

  const showHeader = isVisible || mobileOpen;

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <div
        role="progressbar"
        aria-label="Page scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollProgress * 100)}
        className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-white/10 pointer-events-none"
      >
        <div
          className="h-full w-full bg-gradient-to-r from-[#D9530F] via-[#F97316] to-[#FB923C] origin-left transition-transform duration-100 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
          showHeader
            ? 'translate-y-0 opacity-100'
            : '-translate-y-full opacity-0 pointer-events-none'
        } ${
          isAtTop && !mobileOpen
            ? 'bg-transparent border-b border-transparent'
            : 'bg-[#081B2B]/90 backdrop-blur-md border-b border-white/10'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand logo lockup */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home', 'top');
          }}
          aria-label="Lionsgate Logistics Ltd. Home"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-lg"
        >
          <BrandLogo size="nav" />
        </a>

        {/* Zone 2: 6 concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 lg:gap-7">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleLinkClick(item.page, item.sectionId)}
              className={`text-sm font-medium underline-offset-8 decoration-orange-400 decoration-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded ${
                item.isActive
                  ? 'text-white underline'
                  : 'text-slate-200 hover:text-white hover:underline'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('quote')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#D9530F] hover:bg-[#C2450A] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#081B2B]"
          >
            Get a Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#081B2B]/95 backdrop-blur-md border-t border-white/10 px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleLinkClick(item.page, item.sectionId)}
              className="w-full text-left block px-3 py-2.5 text-sm font-medium text-slate-200 hover:text-white hover:bg-white/5 rounded-lg cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleLinkClick('quote')}
            className="w-full mt-2 px-4 py-3 text-sm font-semibold text-white bg-[#D9530F] hover:bg-[#C2450A] rounded-lg cursor-pointer"
          >
            Get a Quote
          </button>
        </div>
      )}
      </header>
    </>
  );
}
