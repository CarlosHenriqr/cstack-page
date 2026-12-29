import type { LenisOptions } from 'lenis';
import { ReactLenis } from 'lenis/react';
import { useEffect } from 'react';
import { Nav } from './components/Nav';
import { useMetalMotionPreference } from './components/effects/Metal';
import { Fit } from './sections/Fit';
import { Footer } from './sections/Footer';
import { Hero } from './sections/Hero';
import { HowItWorks } from './sections/HowItWorks';
import { Install } from './sections/Install';
import { Playbooks } from './sections/Playbooks';
import { Principles } from './sections/Principles';
import { Problem } from './sections/Problem';
import { Road } from './sections/Road';

// Lenis follows prefers-reduced-motion and the scroll-margin in site.css by itself.
const SCROLL: LenisOptions = { autoRaf: true, anchors: true };

export function App() {
  useMetalMotionPreference();

  // The browser looks for the #section before React has rendered it.
  useEffect(() => {
    if (window.scrollY === 0) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);

  return (
    <>
      <ReactLenis root options={SCROLL} />
      <div className="page" id="top">
        <Nav />
        <main>
          <Hero />
          <Problem />
          <HowItWorks />
          <Playbooks />
          <Principles />
          <Fit />
          <Install />
          <Road />
        </main>
        <Footer />
      </div>
    </>
  );
}
