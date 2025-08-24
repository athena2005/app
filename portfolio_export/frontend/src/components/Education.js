import React from "react";
import { GraduationCap, MapPin, Calendar, Award, BookOpen } from "lucide-react";

const Education = ({ data }) => {
  return (
    <section id="education" className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="heading-2 text-4xl md:text-6xl font-black mb-6 text-lime-400 uppercase tracking-tight">
              Education
            </h2>
            <p className="body-medium text-xl text-gray-300 max-w-3xl mx-auto">
              Academic foundation and continuous learning journey
            </p>
          </div>

          {/* Education Timeline */}
          <div className="space-y-8">
            {data?.map((edu, index) => (
              <div key={edu.id} className="relative">
                {/* Timeline Line */}
                {index !== data.length - 1 && (
                  <div className="absolute left-8 top-16 w-0.5 h-40 bg-border-medium"></div>
                )}
                
                {/* Education Card */}
                <div className="bg-page border border-border-medium rounded-lg p-8 ml-0 hover:border-lime-400/50 transition-all duration-300 group">
                  <div className="flex items-start space-x-6">
                    {/* Timeline Dot */}
                    <div className="w-4 h-4 bg-lime-400 rounded-full mt-2 flex-shrink-0 group-hover:scale-125 transition-transform duration-300"></div>
                    
                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="heading-4 text-2xl font-bold text-lime-400 mb-2 group-hover:text-lime-300 transition-colors duration-300">
                            {edu.institution}
                          </h3>
                          <div className="flex items-center text-gray-300 mb-2">
                            <GraduationCap size={16} className="mr-2 text-lime-400" />
                            <span className="font-semibold">{edu.degree}</span>
                          </div>
                          <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-1 sm:space-y-0 text-gray-400 text-sm mb-4">
                            <div className="flex items-center">
                              <Calendar size={14} className="mr-2" />
                              {edu.duration}
                            </div>
                            <div className="flex items-center">
                              <MapPin size={14} className="mr-2" />
                              {edu.location}
                            </div>
                          </div>
                        </div>
                        
                        {/* Performance Badge */}
                        <div className="bg-lime-400/10 border border-lime-400/30 rounded-lg p-4 text-center min-w-[120px]">
                          <div className="flex items-center justify-center mb-2">
                            <Award className="text-lime-400 mr-2" size={20} />
                            <span className="text-lime-400 font-semibold text-sm">Performance</span>
                          </div>
                          <div className="text-2xl font-bold text-lime-400">
                            {edu.cgpa || edu.percentage}
                          </div>
                          <div className="text-xs text-gray-400">
                            {edu.cgpa ? 'CGPA' : 'Percentage'}
                          </div>
                        </div>
                      </div>

                      {/* Coursework */}
                      {edu.coursework && (
                        <div className="mt-6">
                          <h4 className="flex items-center text-lime-400 font-semibold mb-3">
                            <BookOpen size={16} className="mr-2" />
                            Relevant Coursework
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {edu.coursework.map((course, idx) => (
                              <span
                                key={idx}
                                className="px-3 py-1 bg-olive-dark text-lime-400 text-sm rounded-full border border-lime-400/30 hover:border-lime-400 transition-colors duration-300"
                              >
                                {course}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Learning */}
          <div className="mt-16 bg-page border border-border-medium rounded-lg p-8">
            <h3 className="heading-4 text-2xl font-bold text-lime-400 mb-6 text-center">
              Continuous Learning
            </h3>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div className="space-y-2">
                <div className="text-3xl font-bold text-lime-400">250+</div>
                <div className="text-gray-300">LeetCode Problems</div>
                <div className="text-sm text-gray-400">Algorithmic Problem Solving</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-lime-400">3+</div>
                <div className="text-gray-300">Certifications</div>
                <div className="text-sm text-gray-400">Professional Development</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-lime-400">10+</div>
                <div className="text-gray-300">Technologies</div>
                <div className="text-sm text-gray-400">Technical Skills</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;