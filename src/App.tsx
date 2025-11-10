import { useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { FeaturesSection } from './components/FeaturesSection';
import { SocialProofSection } from './components/SocialProofSection';
import { ExplainerSection } from './components/ExplainerSection';
import { LeadCaptureSection } from './components/LeadCaptureSection';
import { PricingSection } from './components/PricingSection';
import { Footer } from './components/Footer';
import { EmailModal } from './components/EmailModal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <div className="min-h-screen bg-black text-white overflow-x-hidden font-['Syne']">
        <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center p-6 md:p-8 bg-black/80 backdrop-blur-xl border-b border-white/5">
          <div className="text-xl md:text-2xl font-bold tracking-tight cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            trw.ai
          </div>
          <button className="text-xs md:text-sm tracking-wide font-medium border border-white/30 px-4 md:px-6 py-2.5 hover:bg-white/10 hover:border-white/60 transition-all duration-300 backdrop-blur-sm">
            LOGIN
          </button>
        </nav>

        <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-600 via-blue-500 to-cyan-600 z-50" />

        <HeroSection
          onJoinClick={() => setIsModalOpen(true)}
          onLearnMoreClick={() => scrollToSection('explainer')}
        />

        <ProblemSection />

        <FeaturesSection />

        <SocialProofSection />

        <ExplainerSection onGetStartedClick={() => setIsModalOpen(true)} />

        <div id="lead-capture">
          <LeadCaptureSection />
        </div>

        <PricingSection />

        <Footer />
      </div>

      <EmailModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}

export default App;
