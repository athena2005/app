import React from "react";
import { Briefcase, MapPin, Calendar, ChevronRight } from "lucide-react";

const Experience = ({ data }) => {
  return (
    <section id="experience" className="py-20 bg-page">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="heading-2 text-4xl md:text-6xl font-black mb-6 text-lime-400 uppercase tracking-tight">
              Experience
            </h2>
            <p className="body-medium text-xl text-gray-300 max-w-3xl mx-auto">
              Professional journey through internships and real-world projects
            </p>
          </div>

          {/* Experience Timeline */}
          <div className="space-y-8">
            {data?.map((exp, index) => (
              <div key={exp.id} className="relative">
                {/* Timeline Line */}
                {index !== data.length - 1 && (
                  <div className="absolute left-8 top-16 w-0.5 h-32 bg-border-medium"></div>
                )}
                
                {/* Experience Card */}
                <div className="bg-card border border-border-medium rounded-lg p-8 ml-0 hover:border-lime-400/50 transition-all duration-300 group">
                  <div className="flex items-start space-x-6">
                    {/* Timeline Dot */}
                    <div className="w-4 h-4 bg-lime-400 rounded-full mt-2 flex-shrink-0 group-hover:scale-125 transition-transform duration-300"></div>
                    
                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                        <div>
                          <h3 className="heading-4 text-2xl font-bold text-lime-400 mb-2">
                            {exp.position}
                          </h3>
                          <div className="flex items-center text-gray-300 mb-2">
                            <Briefcase size={16} className="mr-2" />
                            <span className="font-semibold">{exp.company}</span>
                          </div>
                        </div>
                        
                        <div className="flex flex-col lg:items-end space-y-1">
                          <div className="flex items-center text-gray-400 text-sm">
                            <Calendar size={14} className="mr-2" />
                            {exp.duration}
                          </div>
                          <div className="flex items-center text-gray-400 text-sm">
                            <MapPin size={14} className="mr-2" />
                            {exp.location}
                          </div>
                        </div>
                      </div>

                      {/* Responsibilities */}
                      <div className="space-y-3 mb-6">
                        {exp.responsibilities.map((responsibility, idx) => (
                          <div key={idx} className="flex items-start space-x-3">
                            <ChevronRight size={16} className="text-lime-400 mt-1 flex-shrink-0" />
                            <p className="text-gray-300 leading-relaxed">{responsibility}</p>
                          </div>
                        ))}
                      </div>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-olive-dark text-lime-400 text-sm rounded-full border border-lime-400/30 hover:border-lime-400 transition-colors duration-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Looking Forward Section */}
          <div className="mt-16 bg-card border border-border-medium rounded-lg p-8 text-center">
            <h3 className="heading-4 text-2xl font-bold text-lime-400 mb-4">
              What's Next?
            </h3>
            <p className="body-medium text-gray-300 mb-6 max-w-2xl mx-auto">
              Currently seeking full-time software engineering opportunities where I can contribute to innovative projects 
              and continue growing as a developer.
            </p>
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary bg-lime-400 text-black px-8 py-3 rounded-full font-semibold hover:bg-lime-300 transition-all duration-300 transform hover:scale-105"
            >
              Let's Connect
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;