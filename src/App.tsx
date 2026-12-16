import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar, { PageRoute } from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import WhyChooseUs from './components/WhyChooseUs';
import ProcessSection from './components/ProcessSection';
import IndustriesSection from './components/IndustriesSection';
import TrackingSection from './components/TrackingSection';
import TestimonialsAndFooter from './components/TestimonialsAndFooter';
import { OverviewModal, QuotePage } from './components/QuotePage';
import ContactPage from './components/ContactPage';

function getPageFromHash(): PageRoute {
  const hash = window.location.hash;
  if (hash === '#/tracking') return 'tracking';
  if (hash === '#/quote') return 'quote';
  if (hash === '#/contact') return 'contact';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => getPageFromHash());
  const [quoteMode, setQuoteMode] = useState<string>('Imports & Exports');
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    const onQuotaExceeded = () => {
      setMapsQuotaExceeded(true);
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
    };
  }, []);

  const handleNavigate = (
    page: PageRoute,
    options?: { sectionId?: string; quoteMode?: string }
  ) => {
    if (options?.quoteMode) {
      setQuoteMode(options.quoteMode);
    }

    const targetHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setCurrentPage(page);

    if (page === 'home' && options?.sectionId && options.sectionId !== 'top') {
      requestAnimationFrame(() => {
        const el = document.getElementById(options.sectionId!);
        el?.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenQuote = (defaultMode?: string) => {
    handleNavigate('quote', { quoteMode: defaultMode ?? 'Imports & Exports' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <>
            <Hero
              onOpenQuote={handleOpenQuote}
              onOpenOverview={() => setOverviewOpen(true)}
            />
            <ServicesSection onOpenQuote={handleOpenQuote} />
            <WhyChooseUs onOpenQuote={handleOpenQuote} />
            <ProcessSection />
            <IndustriesSection onOpenQuote={handleOpenQuote} />
          </>
        )}

        {currentPage === 'tracking' && (
          <TrackingSection
            onBackHome={() => handleNavigate('home', { sectionId: 'top' })}
            onGoQuote={() => handleOpenQuote()}
          />
        )}

        {currentPage === 'quote' && (
          <QuotePage
            defaultMode={quoteMode}
            onBackHome={() => handleNavigate('home', { sectionId: 'top' })}
            onGoTracking={() => handleNavigate('tracking')}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            onBackHome={() => handleNavigate('home', { sectionId: 'top' })}
            onOpenQuote={handleOpenQuote}
            onGoTracking={() => handleNavigate('tracking')}
          />
        )}

        <TestimonialsAndFooter
          showCtaBanner={currentPage === 'home'}
          onOpenQuote={handleOpenQuote}
          onNavigate={handleNavigate}
        />
      </main>

      <OverviewModal
        isOpen={overviewOpen}
        onClose={() => setOverviewOpen(false)}
        onOpenQuote={() => handleOpenQuote()}
      />
    </div>
    </MotionConfig>
  );
}
