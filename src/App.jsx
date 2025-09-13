import React from 'react';
import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import AboutSection from './components/AboutSection.jsx';
import EventSection from './components/EventSection.jsx';
import WhatWeDoSection from './components/WhatWeDoSection.jsx';
import MissionValuesSection from './components/MissionValuesSection.jsx';
import CommunitiesSection from './components/CommunitiesSection.jsx';
import TeamSection from './components/TeamSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';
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