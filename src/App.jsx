import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProblemSection from './components/ProblemSection';
import MotivationSection from './components/MotivationSection';
import ApplicationSection from './components/ApplicationSection';
import MethodologySection from './components/MethodologySection';
import ValidationSection from './components/ValidationSection';
import ScalabilitySection from './components/ScalabilitySection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-background overflow-hidden font-sans text-textMain selection:bg-primary/30">
      {/* Background ambient glow effects */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-secondary/20 blur-[120px] pointer-events-none" />

      <Navbar />

      <main className="relative z-10 flex flex-col items-center w-full">
        <HeroSection />
        <ProblemSection />
        <MotivationSection />
        <ApplicationSection />
        <MethodologySection />
        <ValidationSection />
        <ScalabilitySection />
      </main>

      <Footer />

      {/* Floating Chat Assistant Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <button className="relative flex items-center justify-center w-14 h-14 bg-surface border border-primary/50 rounded-full shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:scale-110 transition-transform group">
          <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping opacity-75" />
          <svg className="w-6 h-6 text-primary relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default App;
