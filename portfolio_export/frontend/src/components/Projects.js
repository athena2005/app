import React from "react";
import { ExternalLink, Github, Code, Zap, Bot } from "lucide-react";

const Projects = ({ data }) => {
  const getProjectIcon = (title) => {
    if (title.toLowerCase().includes('management')) return <Code size={24} />;
    if (title.toLowerCase().includes('ai') || title.toLowerCase().includes('review')) return <Bot size={24} />;
    if (title.toLowerCase().includes('dsa') || title.toLowerCase().includes('solver')) return <Zap size={24} />;
    return <Code size={24} />;
  };

  return (
    <section id="projects" className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="heading-2 text-4xl md:text-6xl font-black mb-6 text-lime-400 uppercase tracking-tight">
              Projects
            </h2>
            <p className="body-medium text-xl text-gray-300 max-w-3xl mx-auto">
              Innovative solutions built with cutting-edge technologies
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {data?.map((project, index) => (
              <div
                key={project.id}
                className="bg-page border border-border-medium rounded-lg overflow-hidden hover:border-lime-400/50 transition-all duration-300 group hover:transform hover:scale-105"
              >
                {/* Project Header */}
                <div className="p-6 pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-lime-400 group-hover:scale-110 transition-transform duration-300">
                      {getProjectIcon(project.title)}
                    </div>
                    <div className="flex space-x-2">
                      <a
                        href={project.githubLink}
                        className="text-gray-400 hover:text-lime-400 transition-colors duration-300"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github size={18} />
                      </a>
                      <a
                        href={project.demoLink}
                        className="text-gray-400 hover:text-lime-400 transition-colors duration-300"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink size={18} />
                      </a>
                    </div>
                  </div>
                  
                  <h3 className="heading-4 text-xl font-bold text-lime-400 mb-3 group-hover:text-lime-300 transition-colors duration-300">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-300 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                </div>

                {/* Features List */}
                <div className="px-6 pb-4">
                  <h4 className="text-lime-400 font-semibold text-sm mb-3 uppercase tracking-wider">
                    Key Features
                  </h4>
                  <ul className="space-y-2">
                    {project.features.slice(0, 3).map((feature, idx) => (
                      <li key={idx} className="text-gray-300 text-xs flex items-start">
                        <div className="w-1 h-1 bg-lime-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="px-6 pb-6">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-olive-dark text-lime-400 text-xs rounded border border-lime-400/30 hover:border-lime-400 transition-colors duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project Actions */}
                <div className="px-6 pb-6">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-lime-400 text-black py-2 px-4 rounded-full font-semibold text-sm text-center hover:bg-lime-300 transition-all duration-300 transform hover:scale-105"
                    >
                      View Demo
                    </a>
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 border border-lime-400 text-lime-400 py-2 px-4 rounded-full font-semibold text-sm text-center hover:bg-lime-400 hover:text-black transition-all duration-300 transform hover:scale-105"
                    >
                      View Code
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* More Projects CTA */}
          <div className="mt-16 text-center">
            <p className="text-gray-300 mb-6">
              Want to see more of my work? Check out my GitHub for additional projects and contributions.
            </p>
            <a
              href="https://github.com/madhav-mareddy"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary border-2 border-lime-400 text-lime-400 px-8 py-3 rounded-full font-semibold hover:bg-lime-400 hover:text-black transition-all duration-300 transform hover:scale-105"
            >
              View GitHub Profile
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;