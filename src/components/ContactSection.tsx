import React from 'react';
import { Mail, Phone, Instagram, Linkedin, Twitter } from 'lucide-react';
const ContactSection = () => {
  return <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#102141] mb-6">
            Contact Us
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Have questions or want to get involved? Reach out to us directly.
          </p>
        </div>
        <div className="flex flex-col md:flex-row gap-12 max-w-5xl mx-auto">
          <div className="md:w-1/2">
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Your Name
                </label>
                <input type="text" id="name" placeholder="Your Name" className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#246BFF] focus:border-transparent" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Your Email
                </label>
                <input type="email" id="email" placeholder="Your Email" className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#246BFF] focus:border-transparent" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea id="message" rows={5} placeholder="Your Message" className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#246BFF] focus:border-transparent"></textarea>
              </div>
              <button type="submit" className="bg-[#246BFF] text-white px-6 py-3 rounded-md font-medium hover:bg-[#A8C7FF] transition-colors duration-300">
                Send Message
              </button>
            </form>
          </div>
          <div className="md:w-1/2">
            <div className="bg-gray-50 p-8 rounded-lg h-full">
              <h3 className="text-2xl font-bold text-[#102141] mb-6">
                Get in Touch
              </h3>
              <div className="space-y-6">
                <div className="flex items-center">
                  <Mail className="text-[#246BFF] mr-4" size={24} />
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <a href="mailto:contact@steerps.com" className="text-[#102141] hover:text-[#246BFF]">
                      contact@steerps.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center">
                  <Phone className="text-[#246BFF] mr-4" size={24} />
                  <div>
                    <p className="text-sm text-gray-500">Phone</p>
                    <a href="tel:+1234567890" className="text-[#102141] hover:text-[#246BFF]">
                      +1 (234) 567-890
                    </a>
                  </div>
                </div>
                <div className="pt-4">
                  <p className="text-gray-600 mb-4">
                    Follow us on social media:
                  </p>
                  <div className="flex space-x-4">
                    <a href="#" className="text-[#102141] hover:text-[#246BFF]">
                      <Instagram size={24} />
                    </a>
                    <a href="#" className="text-[#102141] hover:text-[#246BFF]">
                      <Linkedin size={24} />
                    </a>
                    <a href="#" className="text-[#102141] hover:text-[#246BFF]">
                      <Twitter size={24} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default ContactSection;