import React from 'react';
import { Calendar } from 'lucide-react';
const EventSection = () => {
  return <section id="event" className="py-20 bg-gradient-to-br from-[#102141] to-[#071020] text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <Calendar size={48} className="text-[#246BFF] mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            STEERPS November 2025 Event
          </h2>
          <div className="bg-white/10 inline-block px-6 py-2 rounded-full mb-6">
            <p className="text-lg font-medium">November 2025</p>
          </div>
          <h3 className="text-2xl font-semibold mb-4 text-[#A8C7FF]">
            Future-Ready Skills Summit
          </h3>
          <p className="text-lg mb-8 text-gray-200">
            Join us for our annual flagship event featuring industry leaders,
            hands-on workshops, networking opportunities, and insights into the
            future of work. This is your chance to connect with peers and
            mentors while gaining practical skills for career advancement.
          </p>
          <a href="#" className="bg-[#246BFF] text-white px-8 py-3 rounded-md inline-block font-medium hover:bg-[#A8C7FF] transition-colors duration-300">
            Register Interest
          </a>
        </div>
      </div>
    </section>;
};
export default EventSection;