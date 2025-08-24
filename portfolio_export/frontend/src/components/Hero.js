import React from "react";
import { ChevronDown, Code, Database, Cpu } from "lucide-react";

const Hero = ({ data }) => {
  const scrollToAbout = () => {
    const aboutSection = document.querySelector("#about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="hero-section min-h-screen flex items-center justify-center relative bg-page overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-olive-dark/10 to-transparent"></div>
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

      {/* Floating Icons */}
      <div className="absolute top-20 left-10 text-lime-400/20 animate-float">
        <Code size={40} />
      </div>
      <div className="absolute top-40 right-20 text-lime-400/20 animate-float-delayed">
        <Database size={35} />
      </div>
      <div className="absolute bottom-40 left-20 text-lime-400/20 animate-float">
        <Cpu size={45} />
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Heading */}
          <h1 className="hero-title text-6xl md:text-8xl font-black mb-8 text-lime-400 leading-none tracking-tight">
            MAREDDY
            <br />
            <span className="text-gray-300">MADHAV</span>
          </h1>

          {/* Subtitle */}
          <p className="body-large text-2xl md:text-3xl mb-8 text-lime-400 font-semibold">
            {data?.title || "Software Engineering Student & Full-Stack Developer"}
          </p>

          {/* Bio */}
          <p className="body-medium text-lg md:text-xl mb-12 text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {data?.bio || "Passionate about building innovative solutions with cutting-edge technologies"}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <button
              onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary bg-lime-400 text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-lime-300 transition-all duration-300 transform hover:scale-105"
            >
              VIEW MY WORK
            </button>
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-secondary border-2 border-lime-400 text-lime-400 px-8 py-4 rounded-full font-semibold text-lg hover:bg-lime-400 hover:text-black transition-all duration-300 transform hover:scale-105"
            >
              GET IN TOUCH
            </button>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="text-3xl font-bold text-lime-400 mb-2">250+</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">LeetCode Problems</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-lime-400 mb-2">3+</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Major Projects</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-lime-400 mb-2">2</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Internships</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-lime-400 mb-2">7.99</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">CGPA</div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <button
            onClick={scrollToAbout}
            className="animate-bounce text-lime-400 hover:text-lime-300 transition-colors duration-300"
          >
            <ChevronDown size={32} />
          </button>
        </div>
      </div>

      <style jsx>{`
        .bg-grid-pattern {
          background-image: radial-gradient(circle, rgba(217, 251, 6, 0.1) 1px, transparent 1px);
          background-size: 50px 50px;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;