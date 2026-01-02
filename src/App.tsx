import React from 'react';
import { Hero } from './components/Hero';
import { GestureController } from './components/GestureController';
import { ProblemSection } from './components/ProblemSection';
import { FeaturesSection } from './components/FeaturesSection';
import { DashboardPreview } from './components/DashboardPreview';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans selection:bg-cyan-500/30">
      <GestureController />

      <main className="relative z-10">
        <Hero />
        <ProblemSection />
        <FeaturesSection />
        <DashboardPreview />
      </main>

      <Footer />
    </div>
  );
}

export default App;
