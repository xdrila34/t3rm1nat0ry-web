import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ValueStatement from '@/components/ValueStatement';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import FAQ from '@/components/FAQ';
import AboutMe from '@/components/AboutMe';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import CursorSpotlight from '@/components/CursorSpotlight';
import FlyThroughCanvas from '@/components/FlyThroughCanvas';
import JourneyProgress from '@/components/JourneyProgress';
import { useExperienceCapabilities } from '@/lib/capabilities';
import { scrollController } from '@/lib/scrollController';

const Index = () => {
  const { enable3D, isMobile, isSoftwareGl, reducedMotion, finePointer, triggerFallback2D } =
    useExperienceCapabilities();

  // Boot the single central scroll + pointer engine and sync mode changes
  useEffect(() => {
    scrollController.start({ reducedMotion, finePointer, enable3D });
    return () => scrollController.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    scrollController.updateOptions({ reducedMotion, finePointer, enable3D });
    const root = document.documentElement;
    if (enable3D) {
      root.classList.add('mode-3d');
      root.classList.remove('mode-2d');
    } else {
      root.classList.add('mode-2d');
      root.classList.remove('mode-3d');
    }
  }, [reducedMotion, finePointer, enable3D]);

  return (
    <div id="top" className={`min-h-screen relative ${enable3D ? 'mode-3d' : 'mode-2d'}`}>
      {/* Fixed WebGL 3D world (or clean 2D radial backdrop on fallback) */}
      <FlyThroughCanvas
        enable3D={enable3D}
        isMobile={isMobile}
        isSoftwareGl={isSoftwareGl}
        onFallback2D={triggerFallback2D}
      />

      {/* Ambient desktop cursor spotlight */}
      <CursorSpotlight />

      {/* Top navigation & slim journey progress */}
      <Navbar enable3D={enable3D} />
      <JourneyProgress enable3D={enable3D} />

      {/* Real semantic HTML stations layered over the 3D scene (z-index: 1) */}
      <main className="relative z-[1]">
        <Hero enable3D={enable3D} />
        <ValueStatement enable3D={enable3D} />
        <Services enable3D={enable3D} />
        <Portfolio enable3D={enable3D} />
        <FAQ enable3D={enable3D} />
        <AboutMe enable3D={enable3D} />
        <Contact enable3D={enable3D} />
      </main>

      <Footer enable3D={enable3D} />
    </div>
  );
};

export default Index;
