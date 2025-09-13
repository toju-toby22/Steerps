import React from 'react';
const HeroSection = () => {
  return <section className="w-full min-h-screen bg-gradient-to-br from-white to-[#A8C7FF] flex items-center pt-20">
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#102141] leading-tight mb-6">
              Building the Future of Young Professionals
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-lg">
              STEERPS is a community that helps young people grow their careers,
              gain relevant skills, and connect with life-changing
              opportunities.
            </p>
          </div>
          <div className="md:w-1/2">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" alt="Young professionals networking" className="rounded-lg shadow-xl w-full h-auto object-cover" />
          </div>
        </div>
      </div>
    </section>;
};
export default HeroSection;