import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import EventSection from './components/EventSection';
import WhatWeDoSection from './components/WhatWeDoSection';
import MissionValuesSection from './components/MissionValuesSection';
import CommunitiesSection from './components/CommunitiesSection';
import TeamSection from './components/TeamSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
export function App() {
  return <div className="font-sans bg-white">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <EventSection />
        <WhatWeDoSection />
        <MissionValuesSection />
        <CommunitiesSection />
        <TeamSection />
        <ContactSection />
      </main>
      <Footer />
    </div>;
}