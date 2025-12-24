// src/components/Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-blue-500 rounded-full"></div>
              <span className="ml-2 text-xl font-bold">InternHub</span>
            </div>
            <p className="text-gray-400">
              Connecting students with world-class internship opportunities since 2025.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#programs" className="text-gray-400 hover:text-white transition">Programs</a></li>
              <li><a href="#companies" className="text-gray-400 hover:text-white transition">Companies</a></li>
              <li><a href="#testimonials" className="text-gray-400 hover:text-white transition">Success Stories</a></li>
              <li><a href="#faq" className="text-gray-400 hover:text-white transition">FAQ</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition">Internship Guide</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Resume Tips</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Career Resources</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Blog</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <address className="text-gray-400 not-italic">
              <p>123 Innovation Drive</p>
              <p>Tenkasi, Tamil Nadu, India</p>
              <p className="mt-2">Email: joelvijay319@gmail.com</p>
              <p>Phone: (+91) 741-8283366</p>
            </address>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400">
          <p>© {new Date().getFullYear()} InternHub. All rights reserved.</p>
          <div className="flex justify-center space-x-4 mt-2">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
            <a href="#" className="hover:text-white transition">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;