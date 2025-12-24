// src/App.jsx
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Programs from './components/Programs/Programs';
import SuccessStories from './components/SuccessStories';
import FAQs from './components/FAQs'

const App = () => {
  const [name, setName] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Check localStorage on initial load
  useEffect(() => {
    const savedName = localStorage.getItem('name');
    if (savedName) {
      setName(savedName);
    } else {
      setIsModalOpen(true);
    }
  }, []);

  const handleSaveName = () => {
    if (inputValue.trim()) {
      localStorage.setItem('name', inputValue.trim());
      setName(inputValue.trim());
      setIsModalOpen(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSaveName();
    }
  };

  // Show modal if name not set
  if (!name) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
        <div className="bg-white rounded-xl w-full max-w-md shadow-lg">
          <div className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Enter Your Name</h3>
              <button
                onClick={() => {}} // Can't close without name
                className="text-gray-300 cursor-not-allowed"
                disabled
              >
                ✕
              </button>
            </div>
            <div className="mb-4">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Full name"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                autoFocus
              />
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleSaveName}
                disabled={!inputValue.trim()}
                className={`px-4 py-2 rounded-lg font-medium ${
                  inputValue.trim()
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main app content (only shown when name exists)
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        {/* Hero */}
        <section id="home" className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-20">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Launch Your Career</h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Join our premier internship program and gain real-world experience at top companies
            </p>
            <button
              className="bg-white text-blue-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition"
              onClick={() => alert("Unfortunately that function does not implemented.")}
            >
              Apply Now
            </button>
          </div>
        </section>

        {/* Programs */}
        <section id="programs" className="py-16 px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Our Programs</h2>
          <Programs />
        </section>

        {/* Success Stories */}
        <section id="testimonials" className="py-16 px-6">
          <SuccessStories />
        </section>
      </main>
      <section id='faq'>
        <FAQs />
      </section>
      <Footer />
    </div>
  );
};

export default App;