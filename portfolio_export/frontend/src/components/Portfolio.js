import React, { useState, useEffect } from "react";
import axios from "axios";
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
import { useToast } from "../hooks/use-toast";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Portfolio = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { toast } = useToast();

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const response = await axios.get(`${API}/portfolio`);
        
        if (response.data.success) {
          setData(response.data.data);
        } else {
          throw new Error('Failed to load portfolio data');
        }
      } catch (err) {
        console.error('Error loading portfolio data:', err);
        setError('Failed to load portfolio data. Please try refreshing the page.');
        
        toast({
          title: "Error Loading Data",
          description: "Failed to load portfolio data. Please check your connection and try again.",
          variant: "destructive"
        });
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [toast]);

  if (loading) {
    return (
      <div className="min-h-screen bg-page flex items-center justify-center">
        <div className="text-center">
          <div className="loading-spinner mx-auto mb-4"></div>
          <div className="text-lime-400 text-xl">Loading portfolio...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-page flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="text-red-400 text-6xl mb-4">⚠️</div>
          <h2 className="text-lime-400 text-2xl font-bold mb-4">Oops! Something went wrong</h2>
          <p className="text-gray-300 mb-8">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="btn-primary bg-lime-400 text-black px-8 py-3 rounded-full font-semibold hover:bg-lime-300 transition-all duration-300"
          >
            Try Again
          </button>
        </div>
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