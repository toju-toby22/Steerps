import React from 'react';
import { BookOpen, Users, Briefcase, Star } from 'lucide-react';
const WhatWeDoSection = () => {
  const services = [{
    title: 'Skill Development',
    description: 'Access workshops, resources, and training to develop in-demand professional skills.',
    icon: <BookOpen size={36} className="text-[#246BFF]" />
  }, {
    title: 'Mentorship & Community',
    description: 'Connect with experienced professionals and peers who support your growth journey.',
    icon: <Users size={36} className="text-[#246BFF]" />
  }, {
    title: 'Opportunities',
    description: 'Discover job openings, internships, and projects to advance your career.',
    icon: <Briefcase size={36} className="text-[#246BFF]" />
  }, {
    title: 'Branding & Positioning',
    description: 'Learn to showcase your unique value and build a strong professional presence.',
    icon: <Star size={36} className="text-[#246BFF]" />
  }];
  return <section id="whatwedo" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#102141] mb-6">
            What We Do
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            We empower young professionals through various initiatives designed
            to accelerate career growth and create meaningful connections.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => <div key={index} className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="mb-5">{service.icon}</div>
              <h3 className="text-xl font-bold text-[#102141] mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600">{service.description}</p>
            </div>)}
        </div>
        <div className="mt-12 text-center">
          <a href="#" className="bg-[#246BFF] text-white px-8 py-3 rounded-md inline-block font-medium hover:bg-[#A8C7FF] transition-colors duration-300">
            Explore Opportunities
          </a>
        </div>
      </div>
    </section>;
};
export default WhatWeDoSection;