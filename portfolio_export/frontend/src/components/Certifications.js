import React from "react";
import { Award, ExternalLink, Calendar, CheckCircle } from "lucide-react";

const Certifications = ({ data }) => {
  return (
    <section id="certifications" className="py-20 bg-page">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="heading-2 text-4xl md:text-6xl font-black mb-6 text-lime-400 uppercase tracking-tight">
              Certifications
            </h2>
            <p className="body-medium text-xl text-gray-300 max-w-3xl mx-auto">
              Professional certifications and continuous skill development
            </p>
          </div>

          {/* Certifications Grid */}
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {data?.map((cert, index) => (
              <div
                key={cert.id}
                className="bg-card border border-border-medium rounded-lg p-6 hover:border-lime-400/50 transition-all duration-300 group hover:transform hover:scale-105"
              >
                {/* Certificate Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="text-lime-400 group-hover:scale-110 transition-transform duration-300">
                    <Award size={32} />
                  </div>
                  <a
                    href={cert.credentialLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-lime-400 transition-colors duration-300"
                  >
                    <ExternalLink size={18} />
                  </a>
                </div>

                {/* Certificate Title */}
                <h3 className="heading-4 text-xl font-bold text-lime-400 mb-2 group-hover:text-lime-300 transition-colors duration-300">
                  {cert.title}
                </h3>

                {/* Issuer */}
                <div className="flex items-center mb-4">
                  <CheckCircle size={16} className="text-lime-400 mr-2" />
                  <span className="text-gray-300 font-semibold">{cert.issuer}</span>
                </div>

                {/* Description */}
                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                  {cert.description}
                </p>

                {/* View Credential Button */}
                <a
                  href={cert.credentialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-lime-400 text-black py-2 px-4 rounded-full font-semibold text-sm text-center hover:bg-lime-300 transition-all duration-300 transform hover:scale-105 block"
                >
                  View Credential
                </a>
              </div>
            ))}
          </div>

          {/* Skills Validation */}
          <div className="mt-16 bg-card border border-border-medium rounded-lg p-8">
            <h3 className="heading-4 text-2xl font-bold text-lime-400 mb-6 text-center">
              Validated Skills
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-page border border-lime-400/30 rounded-lg p-6 hover:border-lime-400 transition-colors duration-300">
                  <div className="text-lime-400 mb-4">
                    <Award size={32} className="mx-auto" />
                  </div>
                  <h4 className="font-bold text-lime-400 mb-2">Data Analytics</h4>
                  <p className="text-gray-300 text-sm">Deloitte Job Simulation</p>
                </div>
              </div>
              
              <div className="text-center">
                <div className="bg-page border border-lime-400/30 rounded-lg p-6 hover:border-lime-400 transition-colors duration-300">
                  <div className="text-lime-400 mb-4">
                    <Award size={32} className="mx-auto" />
                  </div>
                  <h4 className="font-bold text-lime-400 mb-2">Full-Stack Development</h4>
                  <p className="text-gray-300 text-sm">Udemy Bootcamp</p>
                </div>
              </div>
              
              <div className="text-center">
                <div className="bg-page border border-lime-400/30 rounded-lg p-6 hover:border-lime-400 transition-colors duration-300">
                  <div className="text-lime-400 mb-4">
                    <Award size={32} className="mx-auto" />
                  </div>
                  <h4 className="font-bold text-lime-400 mb-2">Programming</h4>
                  <p className="text-gray-300 text-sm">IIT-Bombay Certification</p>
                </div>
              </div>
            </div>
          </div>

          {/* Learning Journey CTA */}
          <div className="mt-16 text-center">
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Continuous learning is at the heart of my professional development. 
              I regularly pursue new certifications to stay current with industry trends and technologies.
            </p>
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-secondary border-2 border-lime-400 text-lime-400 px-8 py-3 rounded-full font-semibold hover:bg-lime-400 hover:text-black transition-all duration-300 transform hover:scale-105"
            >
              Discuss Opportunities
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;