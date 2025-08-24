import React from "react";
import { Code, Database, Wrench, BookOpen, Brain } from "lucide-react";

const Skills = ({ data }) => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code size={24} />,
      skills: data?.languages || [],
      color: "text-lime-400"
    },
    {
      title: "Frameworks & Libraries",
      icon: <Wrench size={24} />,
      skills: data?.frameworks || [],
      color: "text-blue-400"
    },
    {
      title: "Databases & Tools",
      icon: <Database size={24} />,
      skills: [...(data?.databases || []), ...(data?.tools || [])],
      color: "text-purple-400"
    },
    {
      title: "Core Concepts",
      icon: <Brain size={24} />,
      skills: data?.concepts || [],
      color: "text-orange-400"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-page">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="heading-2 text-4xl md:text-6xl font-black mb-6 text-lime-400 uppercase tracking-tight">
              Technical Skills
            </h2>
            <p className="body-medium text-xl text-gray-300 max-w-3xl mx-auto">
              A comprehensive toolkit for building modern software solutions
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {skillCategories.map((category, index) => (
              <div
                key={index}
                className="bg-card border border-border-medium rounded-lg p-8 hover:border-lime-400/50 transition-all duration-300 group"
              >
                <div className="flex items-center mb-6">
                  <div className={`${category.color} group-hover:scale-110 transition-transform duration-300 mr-4`}>
                    {category.icon}
                  </div>
                  <h3 className="heading-4 text-xl font-bold text-lime-400">
                    {category.title}
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {category.skills.map((skill, idx) => (
                    <div
                      key={idx}
                      className="bg-page border border-border-light rounded-lg p-3 text-center hover:border-lime-400/50 hover:bg-olive-dark/20 transition-all duration-300 group/skill"
                    >
                      <span className="text-gray-300 text-sm font-medium group-hover/skill:text-lime-400 transition-colors duration-300">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Proficiency Levels */}
          <div className="bg-card border border-border-medium rounded-lg p-8">
            <h3 className="heading-4 text-2xl font-bold text-lime-400 mb-6 text-center">
              Proficiency Highlights
            </h3>
            
            <div className="grid md:grid-cols-3 gap-6">
              {/* Advanced */}
              <div className="text-center">
                <h4 className="font-semibold text-lime-400 mb-4">Advanced</h4>
                <div className="space-y-2">
                  <div className="bg-page border border-lime-400/50 rounded-lg p-3">
                    <span className="text-lime-400 text-sm font-medium">JavaScript</span>
                  </div>
                  <div className="bg-page border border-lime-400/50 rounded-lg p-3">
                    <span className="text-lime-400 text-sm font-medium">React.js</span>
                  </div>
                  <div className="bg-page border border-lime-400/50 rounded-lg p-3">
                    <span className="text-lime-400 text-sm font-medium">Node.js</span>
                  </div>
                </div>
              </div>

              {/* Intermediate */}
              <div className="text-center">
                <h4 className="font-semibold text-blue-400 mb-4">Intermediate</h4>
                <div className="space-y-2">
                  <div className="bg-page border border-blue-400/50 rounded-lg p-3">
                    <span className="text-blue-400 text-sm font-medium">Python</span>
                  </div>
                  <div className="bg-page border border-blue-400/50 rounded-lg p-3">
                    <span className="text-blue-400 text-sm font-medium">MongoDB</span>
                  </div>
                  <div className="bg-page border border-blue-400/50 rounded-lg p-3">
                    <span className="text-blue-400 text-sm font-medium">C++</span>
                  </div>
                </div>
              </div>

              {/* Learning */}
              <div className="text-center">
                <h4 className="font-semibold text-orange-400 mb-4">Currently Learning</h4>
                <div className="space-y-2">
                  <div className="bg-page border border-orange-400/50 rounded-lg p-3">
                    <span className="text-orange-400 text-sm font-medium">AI/ML</span>
                  </div>
                  <div className="bg-page border border-orange-400/50 rounded-lg p-3">
                    <span className="text-orange-400 text-sm font-medium">System Design</span>
                  </div>
                  <div className="bg-page border border-orange-400/50 rounded-lg p-3">
                    <span className="text-orange-400 text-sm font-medium">Cloud Technologies</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;