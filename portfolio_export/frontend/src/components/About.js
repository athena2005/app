import React from "react";
import { Trophy, Target, Coffee } from "lucide-react";

const About = ({ data, achievements }) => {
  return (
    <section id="about" className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="heading-2 text-4xl md:text-6xl font-black mb-6 text-lime-400 uppercase tracking-tight">
              About Me
            </h2>
            <p className="body-medium text-xl text-gray-300 max-w-3xl mx-auto">
              A passionate software engineer with expertise in full-stack development and AI integration
            </p>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Bio Section */}
            <div className="space-y-6">
              <h3 className="heading-4 text-2xl font-bold text-lime-400 mb-4">
                My Journey
              </h3>
              <p className="body-small text-gray-300 leading-relaxed">
                Currently pursuing BTech in Electronics and Computer Engineering at VIT Chennai with a CGPA of 7.99. 
                I'm passionate about creating innovative solutions that bridge the gap between complex problems and elegant code.
              </p>
              <p className="body-small text-gray-300 leading-relaxed">
                My experience spans from developing intern management systems at VOLTA to working on defense technology 
                at Bharat Electronics Limited. I specialize in full-stack development with React.js, Node.js, and cutting-edge 
                AI technologies like Microsoft AutoGen and Google GenAI.
              </p>
              <p className="body-small text-gray-300 leading-relaxed">
                When I'm not coding, you'll find me solving algorithmic challenges on LeetCode or representing my college 
                in tennis tournaments. I believe in continuous learning and pushing the boundaries of what's possible with technology.
              </p>
            </div>

            {/* Highlights Cards */}
            <div className="grid gap-6">
              <div className="bg-page border border-border-medium p-6 rounded-lg hover:border-lime-400/50 transition-all duration-300">
                <div className="flex items-center mb-4">
                  <Target className="text-lime-400 mr-3" size={24} />
                  <h4 className="heading-5 text-xl font-semibold text-lime-400">Focus Areas</h4>
                </div>
                <ul className="space-y-2 text-gray-300">
                  <li>• Full-Stack Web Development</li>
                  <li>• AI Integration & Automation</li>
                  <li>• Data Structures & Algorithms</li>
                  <li>• System Design & Architecture</li>
                </ul>
              </div>

              <div className="bg-page border border-border-medium p-6 rounded-lg hover:border-lime-400/50 transition-all duration-300">
                <div className="flex items-center mb-4">
                  <Coffee className="text-lime-400 mr-3" size={24} />
                  <h4 className="heading-5 text-xl font-semibold text-lime-400">Current Status</h4>
                </div>
                <ul className="space-y-2 text-gray-300">
                  <li>• 🎓 Final Year Student at VIT Chennai</li>
                  <li>• 💼 Open to Software Engineering Roles</li>
                  <li>• 🚀 Building AI-Powered Solutions</li>
                  <li>• 🔍 Exploring New Technologies</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Achievements Section */}
          <div className="bg-page border border-border-medium rounded-lg p-8">
            <h3 className="heading-4 text-2xl font-bold text-lime-400 mb-6 flex items-center">
              <Trophy className="mr-3" size={28} />
              Key Achievements
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {achievements?.map((achievement, index) => (
                <div key={achievement.id} className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-lime-400 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-lime-400 mb-2">{achievement.title}</h4>
                    <p className="text-gray-300 text-sm leading-relaxed">{achievement.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;