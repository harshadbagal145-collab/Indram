import React from 'react';
import { MotionConfig } from 'framer-motion';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FlavorExplorer } from './components/FlavorExplorer';
import { WhiteLabelStudio } from './components/WhiteLabelStudio';
import { FestiveGifting } from './components/FestiveGifting';
import { FoundingBrosStory } from './components/FoundingBrosStory';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF4E8] text-[#2B1810] overflow-x-clip">
        <Preloader />
        <Navbar />
        <main className="overflow-x-clip">
          <HeroSection />
          <FlavorExplorer />
          <WhiteLabelStudio />
          <FestiveGifting />
          <FoundingBrosStory />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
