import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center">
          <a href="#" className="text-2xl font-bold text-[#102141]">
            STEERPS
          </a>
        </div>
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <a href="#" className="text-[#102141] hover:text-[#246BFF] font-medium">
            Home
          </a>
          <a href="#about" className="text-[#102141] hover:text-[#246BFF] font-medium">
            About Us
          </a>
          <a href="#whatwedo" className="text-[#102141] hover:text-[#246BFF] font-medium">
            What We Do
          </a>
          <a href="#communities" className="text-[#102141] hover:text-[#246BFF] font-medium">
            Communities
          </a>
          <a href="#event" className="text-[#102141] hover:text-[#246BFF] font-medium">
            Event
          </a>
          <a href="#team" className="text-[#102141] hover:text-[#246BFF] font-medium">
            Team
          </a>
          <a href="#contact" className="text-[#102141] hover:text-[#246BFF] font-medium">
            Contact
          </a>
          <a href="#" className="bg-[#246BFF] text-white px-5 py-2 rounded-md hover:bg-[#A8C7FF] transition-colors duration-300">
            Join Community
          </a>
        </nav>
        {/* Mobile Menu Button */}
        <button className="md:hidden text-[#102141]" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {/* Mobile Navigation */}
      {isMobileMenuOpen && <div className="md:hidden bg-white w-full py-4 px-4 shadow-lg">
          <div className="flex flex-col space-y-4">
            <a href="#" className="text-[#102141] hover:text-[#246BFF] font-medium" onClick={() => setIsMobileMenuOpen(false)}>
              Home
            </a>
            <a href="#about" className="text-[#102141] hover:text-[#246BFF] font-medium" onClick={() => setIsMobileMenuOpen(false)}>
              About Us
            </a>
            <a href="#whatwedo" className="text-[#102141] hover:text-[#246BFF] font-medium" onClick={() => setIsMobileMenuOpen(false)}>
              What We Do
            </a>
            <a href="#communities" className="text-[#102141] hover:text-[#246BFF] font-medium" onClick={() => setIsMobileMenuOpen(false)}>
              Communities
            </a>
            <a href="#event" className="text-[#102141] hover:text-[#246BFF] font-medium" onClick={() => setIsMobileMenuOpen(false)}>
              Event
            </a>
            <a href="#team" className="text-[#102141] hover:text-[#246BFF] font-medium" onClick={() => setIsMobileMenuOpen(false)}>
              Team
            </a>
            <a href="#contact" className="text-[#102141] hover:text-[#246BFF] font-medium" onClick={() => setIsMobileMenuOpen(false)}>
              Contact
            </a>
            <a href="#" className="bg-[#246BFF] text-white px-5 py-2 rounded-md hover:bg-[#A8C7FF] transition-colors duration-300 inline-block text-center" onClick={() => setIsMobileMenuOpen(false)}>
              Join Community
            </a>
          </div>
        </div>}
    </header>;
};
export default Navbar;