import React, { useState, useEffect } from "react";
import { portfolioData } from "./mock";
import Header from "./Header";
import Hero from "./Hero";
import About from "./About";
import Experience from "./Experience";
import Projects from "./Projects";
import Skills from "./Skills";
import Education from "./Education";
import Certifications from "./Certifications";
import Contact from "./Contact";
import Footer from "./Footer";

const Portfolio = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call with mock data
    const loadData = async () => {
      setLoading(true);
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setData(portfolioData);
      setLoading(false);
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-page flex items-center justify-center">
        <div className="text-lime-400 text-xl">Loading portfolio...</div>
      </div>
    );
  }

  return (
    <div className="portfolio-container">
      <Header />
      <Hero data={data.personal} />
      <About data={data.personal} achievements={data.achievements} />
      <Experience data={data.experience} />
      <Projects data={data.projects} />
      <Skills data={data.skills} />
      <Education data={data.education} />
      <Certifications data={data.certifications} />
      <Contact data={data.personal} />
      <Footer />
    </div>
  );
};

export default Portfolio;