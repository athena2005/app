import React from "react";
import { Heart, Github, Linkedin, Mail, ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-page border-t border-border-medium py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Footer Content */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            {/* Brand & Description */}
            <div className="mb-8 lg:mb-0">
              <h3 className="text-2xl font-bold text-lime-400 mb-4">
                Madhav.dev
              </h3>
              <p className="text-gray-300 max-w-md leading-relaxed">
                Passionate software engineer building innovative solutions with modern technologies. 
                Let's create something amazing together.
              </p>
            </div>

            {/* Quick Links */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
              <div>
                <h4 className="font-semibold text-lime-400 mb-4">Navigation</h4>
                <ul className="space-y-2">
                  <li>
                    <button
                      onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
                      className="text-gray-300 hover:text-lime-400 transition-colors duration-300 text-sm"
                    >
                      About
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
                      className="text-gray-300 hover:text-lime-400 transition-colors duration-300 text-sm"
                    >
                      Projects
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => document.querySelector('#experience')?.scrollIntoView({ behavior: 'smooth' })}
                      className="text-gray-300 hover:text-lime-400 transition-colors duration-300 text-sm"
                    >
                      Experience
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                      className="text-gray-300 hover:text-lime-400 transition-colors duration-300 text-sm"
                    >
                      Contact
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-lime-400 mb-4">Skills</h4>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>React.js</li>
                  <li>Node.js</li>
                  <li>JavaScript</li>
                  <li>Python</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-lime-400 mb-4">Projects</h4>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>IMS System</li>
                  <li>AI Code Review</li>
                  <li>DSA Solver</li>
                  <li>More on GitHub</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-lime-400 mb-4">Connect</h4>
                <div className="flex space-x-3">
                  <a
                    href="https://github.com/madhav-mareddy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 bg-lime-400/10 rounded-lg flex items-center justify-center text-lime-400 hover:bg-lime-400 hover:text-black transition-all duration-300"
                  >
                    <Github size={16} />
                  </a>
                  <a
                    href="https://linkedin.com/in/madhav-mareddy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 bg-lime-400/10 rounded-lg flex items-center justify-center text-lime-400 hover:bg-lime-400 hover:text-black transition-all duration-300"
                  >
                    <Linkedin size={16} />
                  </a>
                  <a
                    href="mailto:madhav.mareddy@gmail.com"
                    className="w-8 h-8 bg-lime-400/10 rounded-lg flex items-center justify-center text-lime-400 hover:bg-lime-400 hover:text-black transition-all duration-300"
                  >
                    <Mail size={16} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between pt-8 border-t border-border-medium">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <span className="text-gray-300 text-sm">
                © {currentYear} Mareddy Madhav. Made with
              </span>
              <Heart className="text-red-500" size={16} />
              <span className="text-gray-300 text-sm">
                and lots of coffee.
              </span>
            </div>

            <div className="flex items-center space-x-6">
              <span className="text-gray-400 text-sm">
                Built with React.js & Tailwind CSS
              </span>
              <button
                onClick={scrollToTop}
                className="w-10 h-10 bg-lime-400/10 rounded-lg flex items-center justify-center text-lime-400 hover:bg-lime-400 hover:text-black transition-all duration-300 transform hover:scale-110"
              >
                <ArrowUp size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;