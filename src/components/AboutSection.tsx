import React from 'react';
const AboutSection = () => {
  return <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img src="https://images.unsplash.com/photo-1543269865-cbf427effbad?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" alt="People collaborating" className="rounded-lg shadow-lg w-full h-auto object-cover" />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-[#102141] mb-6">
              About Us
            </h2>
            <p className="text-gray-600 mb-6 text-lg">
              STEERPS was founded with a simple mission: to create a supportive
              community where young professionals can thrive. We believe in the
              power of connection, skill development, and opportunity creation.
            </p>
            <p className="text-gray-600 mb-8 text-lg">
              Our community brings together ambitious individuals from diverse
              backgrounds, creating a space where ideas flourish, connections
              are made, and careers are launched.
            </p>
            <a href="#" className="text-[#246BFF] font-medium hover:text-[#A8C7FF] transition-colors duration-300 inline-flex items-center mb-8">
              Learn More About Our Mission
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mt-4">
              <a href="#" className="bg-[#246BFF] text-white px-8 py-3 rounded-md text-center font-medium hover:bg-[#A8C7FF] transition-colors duration-300">
                Join Discord
              </a>
              <a href="#" className="border-2 border-[#246BFF] text-[#246BFF] px-8 py-3 rounded-md text-center font-medium hover:bg-gray-50 transition-colors duration-300">
                Join WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default AboutSection;