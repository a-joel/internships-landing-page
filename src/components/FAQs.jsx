// src/components/FAQ.jsx
import React, { useState } from 'react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleQuestion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "Who is eligible to apply for the internship program?",
      answer: "Our program is open to undergraduate and graduate students currently enrolled in an accredited institution. Recent graduates (within the last 6 months) are also eligible. No prior work experience is required for most tracks."
    },
    {
      question: "Are these internships paid?",
      answer: "Yes! All our internships include competitive compensation ranging from $25–$45/hour depending on role and location. Remote interns receive stipends for home office setup, and on-site interns get housing assistance."
    },
    {
      question: "Can international students apply?",
      answer: "Absolutely! We sponsor J-1 visas for international students. You must be enrolled in a degree program outside the U.S. and maintain valid student status throughout the internship period."
    },
    {
      question: "What is the time commitment?",
      answer: "Most programs run 10-12 weeks during summer (June-August). Full-time interns work 40 hours/week. We also offer part-time (20 hrs/week) and flexible schedule options for academic-year internships."
    },
    {
      question: "How are interns matched with companies?",
      answer: "After acceptance, you'll complete a skills assessment and preference form. Our team matches you with 3-5 companies based on your technical abilities, career goals, and cultural fit. You'll interview with your top choices before final placement."
    },
    {
      question: "What if I don't get placed with my preferred company?",
      answer: "92% of interns receive one of their top 3 choices. If we can't find a suitable match, you'll receive a full refund of any program fees, and our career team will help you find alternative opportunities."
    }
  ];

  return (
    <section id="faq" className="py-16 px-4 md:px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600">
            Everything you need to know about our internship program
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden"
            >
              <button
                className="flex justify-between items-center w-full p-6 text-left"
                onClick={() => toggleQuestion(index)}
              >
                <span className="text-lg font-medium text-gray-900">
                  {faq.question}
                </span>
                <svg 
                  className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div
                className={`transition-all duration-300 ease-in-out ${
                  openIndex === index 
                    ? 'max-h-96 opacity-100 pb-6' 
                    : 'max-h-0 opacity-0'
                } overflow-hidden`}
              >
                <div className="px-6 text-gray-600">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            Still have questions?
          </p>
          <a 
            href="mailto:joelvijay319@gmail.com" 
            className="inline-flex items-center text-blue-600 font-medium hover:text-blue-800"
          >
            Contact our support team
            <svg 
              className="w-4 h-4 ml-1" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;