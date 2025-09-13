import React from 'react';
import { Check } from 'lucide-react';
const MissionValuesSection = () => {
  const values = [{
    name: 'Growth',
    emoji: '🌱',
    description: 'Continuous personal and professional development'
  }, {
    name: 'Opportunity',
    emoji: '🌍',
    description: 'Creating and sharing valuable career chances'
  }, {
    name: 'Community',
    emoji: '🤝',
    description: 'Supporting each other through collaboration'
  }, {
    name: 'Empowerment',
    emoji: '⚡',
    description: 'Enabling individuals to reach their full potential'
  }, {
    name: 'Innovation',
    emoji: '💡',
    description: 'Embracing new ideas and approaches'
  }];
  return <section className="py-20 bg-[#F5F9FF]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-[#102141] mb-6">
              Our Mission
            </h2>
            <p className="text-gray-600 mb-6 text-lg">
              To create a thriving ecosystem where young professionals can
              develop skills, build meaningful connections, and access
              opportunities that accelerate their career growth.
            </p>
            <p className="text-gray-600 text-lg">
              We're committed to breaking down barriers to professional success
              and creating an inclusive community where everyone has the support
              they need to excel.
            </p>
          </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-[#102141] mb-6">
              Our Values
            </h2>
            <div className="space-y-4">
              {values.map((value, index) => <div key={index} className="flex items-start">
                  <div className="mr-4 mt-1">
                    <span className="text-2xl">{value.emoji}</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-[#102141]">
                      {value.name}
                    </h3>
                    <p className="text-gray-600">{value.description}</p>
                  </div>
                </div>)}
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default MissionValuesSection;