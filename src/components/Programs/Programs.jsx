// src/components/Programs.jsx
import React from 'react';

const clickFunction = () => {
  window.alert("Unfortunately that function does not implemented.");
}

const Programs = () => {
  const programs = [
    {
      id: 1,
      title: "Summer Tech Internship",
      duration: "10-12 weeks",
      location: "Remote / On-site",
      description: "Hands-on experience in software development, data science, or cybersecurity with industry mentors.",
      highlights: ["Real projects", "Mentorship", "Stipend provided"],
      icon: "💻"
    },
    {
      id: 2,
      title: "Startup Accelerator Program",
      duration: "8 weeks",
      location: "Silicon Valley",
      description: "Work directly with early-stage startups to build products and solve real business challenges.",
      highlights: ["Equity options", "Pitch training", "Networking events"],
      icon: "🚀"
    },
    {
      id: 3,
      title: "Global Research Fellowship",
      duration: "12 weeks",
      location: "International",
      description: "Collaborate with leading researchers on cutting-edge projects in AI, biotech, or climate science.",
      highlights: ["Travel grant", "Publication opportunity", "Lab access"],
      icon: "🌍"
    },
    {
      id: 4,
      title: "Design & UX Residency",
      duration: "6-10 weeks",
      location: "Remote",
      description: "Create user-centered designs for products used by millions with guidance from design leaders.",
      highlights: ["Portfolio building", "User testing", "Design system work"],
      icon: "🎨"
    }
  ];

  return (
    <section id="programs" className="py-16 px-4 md:px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Internship Programs
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Choose from specialized tracks designed to launch your career with real-world experience
          </p>
        </div>

        {/* Program Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program) => (
            <div 
              key={program.id}
              className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="p-6">
                <div className="text-4xl mb-4">{program.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{program.title}</h3>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-full">
                    {program.duration}
                  </span>
                  <span className="bg-purple-50 text-purple-700 text-xs px-2 py-1 rounded-full">
                    {program.location}
                  </span>
                </div>
                <p className="text-gray-600 mb-4">{program.description}</p>
                
                <ul className="space-y-2 mb-6">
                  {program.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      <span className="text-gray-700">{highlight}</span>
                    </li>
                  ))}
                </ul>

                <button className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors" onClick={() => clickFunction()}>
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Start Your Journey?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Applications for Summer 2026 open January 15th. Set up alerts to be notified first!
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors" onClick={() => clickFunction()}>
              Apply Now
            </button>
            <button className="px-8 py-3 bg-white border border-gray-300 text-gray-800 hover:bg-gray-50 font-semibold rounded-lg transition-colors" onClick={() => clickFunction()}>
              Download Brochure
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Programs;