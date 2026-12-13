import { lazy, Suspense } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { LangProvider, useLang } from './contexts/LangContext';
import { ToastProvider } from './contexts/ToastContext';
import { ModalProvider } from './contexts/ModalContext';
import { RevealProvider } from './contexts/RevealContext';
import { GrainOverlay } from './components/effects/GrainOverlay';
import { ScrollProgress } from './components/effects/ScrollProgress';
import { TerrainCanvas } from './components/effects/TerrainCanvas';
import { ViewfinderCursor } from './components/effects/ViewfinderCursor';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { BackToTop } from './components/layout/BackToTop';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Experience } from './components/sections/Experience';
import { Certifications } from './components/sections/Certifications';
import { Contact } from './components/sections/Contact';
import { hasPublicCertifications } from './data/certifications';
import { useMicroEffects } from './lib/useMicroEffects';
import { useScrollEngine } from './lib/useScrollEngine';

const Modal = lazy(() =>
  import('./components/ui/Modal').then((m) => ({ default: m.Modal }))
);

function Divider() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="h-px w-full bg-hairline" />
    </div>
  );
}

function Portfolio() {
  const { t } = useLang();
  const { activeSectionId, headerScrolled, showBackToTop } = useScrollEngine();
  useMicroEffects();

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-lg focus:border focus:border-cream focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-cream"
      >
        {t.common.skipToContent}
      </a>

      <GrainOverlay />
      <TerrainCanvas />
      <ScrollProgress />
      <ViewfinderCursor />

      <Header activeSectionId={activeSectionId} headerScrolled={headerScrolled} />

      <main id="main-content" tabIndex={-1} className="relative z-10">
        <Hero />
        <Divider />
        <About />
        <Divider />
        <Experience />
        <Divider />
        <Projects />
        {hasPublicCertifications() && (
          <>
            <Divider />
            <Certifications />
          </>
        )}
        <Divider />
        <Skills />
        <Divider />
        <Contact />
      </main>

      <Footer />
      <BackToTop visible={showBackToTop} />
      <Suspense fallback={null}>
        <Modal />
      </Suspense>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LangProvider>
        <ToastProvider>
          <ModalProvider>
            <RevealProvider>
              <Portfolio />
            </RevealProvider>
          </ModalProvider>
        </ToastProvider>
      </LangProvider>
    </ThemeProvider>
  );
}
