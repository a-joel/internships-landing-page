// src/components/SuccessStories.jsx
import React from 'react';

const SuccessStories = () => {
  const testimonials = [
    {
      id: 1,
      name: "Aisha Rahman",
      role: "Former Data Science Intern → Full-time Data Analyst",
      company: "TechGlobal Inc.",
      companyLogo: "https://placehold.co/80x40/4f46e5/white?text=TG",
      avatar: "https://placehold.co/80x80/e0e7ff/4f46e5?text=AR",
      quote: "The internship gave me hands-on experience with real datasets. I built a customer churn model that's now used company-wide – and they offered me a full-time role before graduation!",
      outcome: "Hired full-time with $85k salary"
    },
    {
      id: 2,
      name: "Marcus Chen",
      role: "Software Engineering Intern → Startup Co-founder",
      company: "Innovate Labs",
      companyLogo: "https://placehold.co/80x40/ec4899/white?text=IL",
      avatar: "https://placehold.co/80x80/fce7f3/ec4899?text=MC",
      quote: "My team shipped a feature used by 50k+ users during my 10-week internship. The experience gave me the confidence to launch my own edtech startup with two fellow interns!",
      outcome: "Raised $500k seed funding"
    },
    {
      id: 3,
      name: "Diego Morales",
      role: "UX Design Intern → Product Designer",
      company: "Nexus Design",
      companyLogo: "https://placehold.co/80x40/0d9488/white?text=ND",
      avatar: "https://placehold.co/80x80/ccfbf1/0d9488?text=DM",
      quote: "I redesigned the onboarding flow for their flagship app. User retention increased by 30% in 2 months – my portfolio piece that helped me land my dream job!",
      outcome: "Portfolio featured in Design Week"
    },
    {
      id: 4,
      name: "Priya Sharma",
      role: "Research Intern → PhD Candidate",
      company: "BioNova Labs",
      companyLogo: "https://placehold.co/80x40/dc2626/white?text=BN",
      avatar: "https://placehold.co/80x80/fecaca/dc2626?text=PS",
      quote: "Working alongside Nobel laureates on CRISPR diagnostics was transformative. My research contributed to a published paper in Nature – now I'm pursuing a PhD with full funding.",
      outcome: "Published in Nature Journal"
    }
  ];

  return (
    <section id="testimonials" className="py-16 px-4 md:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Success Stories from Our Alumni
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            See how our internship program transformed careers and launched industry leaders
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="bg-gray-50 rounded-2xl p-6 md:p-8 border border-gray-200 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start mb-6">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name} 
                  className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm"
                />
                <div className="ml-4">
                  <h3 className="font-bold text-lg text-gray-900">{testimonial.name}</h3>
                  <p className="text-blue-600 font-medium">{testimonial.role}</p>
                  <div className="flex items-center mt-1">
                    <img 
                      src={testimonial.companyLogo} 
                      alt={testimonial.company} 
                      className="h-6"
                    />
                  </div>
                </div>
              </div>
              
              <blockquote className="text-gray-700 italic mb-6 text-lg">
                "{testimonial.quote}"
              </blockquote>
              
              <div className="flex items-center justify-between">
                <div className="bg-green-50 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  {testimonial.outcome}
                </div>
                <div className="text-gray-400">★★★★★</div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Banner */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white text-center">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold mb-2">
              Join 1,200+ Alumni Changing the World
            </h3>
            <p className="text-blue-100 mb-6 text-lg">
              92% hired full-time • Avg. salary increase: 45% • 78% promoted within 1 year
            </p>
            <button className="bg-white text-blue-700 hover:bg-blue-50 font-bold py-3 px-8 rounded-lg transition-colors">
              Become Our Next Success Story
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;