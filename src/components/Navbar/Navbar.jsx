// src/components/Navbar.jsx
import React, { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-white shadow-md py-4 px-6 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center">
          <div className="w-10 h-10 bg-blue-600 rounded-full"></div>
          <span className="ml-2 text-xl font-bold text-gray-800">InternHub</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          <a href="#home" className="text-gray-600 hover:text-blue-600 font-medium">Home</a>
          <a href="#programs" className="text-gray-600 hover:text-blue-600 font-medium">Programs</a>
          <a href="#testimonials" className="text-gray-600 hover:text-blue-600 font-medium">Success Stories</a>
          <a href="#faq" className="text-gray-600 hover:text-blue-600 font-medium">FAQ</a>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Apply Now
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-gray-600">
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 px-6 py-4 bg-white border-t">
          <div className="flex flex-col space-y-4">
            <a href="#home" className="text-gray-600 hover:text-blue-600 font-medium">Home</a>
            <a href="#programs" className="text-gray-600 hover:text-blue-600 font-medium">Programs</a>
            <a href="#testimonials" className="text-gray-600 hover:text-blue-600 font-medium">Success Stories</a>
            <a href="#faq" className="text-gray-600 hover:text-blue-600 font-medium">FAQ</a>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition w-full">
              Apply Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;