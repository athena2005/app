import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, Github, Linkedin, MessageCircle } from "lucide-react";
import { useToast } from "../hooks/use-toast";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Contact = ({ data }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Validate form data
      if (!formData.name.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
        throw new Error('Please fill in all required fields');
      }

      // Submit to backend API
      const response = await axios.post(`${API}/contact`, formData);

      if (response.data.success) {
        toast({
          title: "Message Sent!",
          description: response.data.message || "Thank you for reaching out. I'll get back to you soon!",
        });

        // Reset form
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error(response.data.error || 'Failed to send message');
      }

    } catch (error) {
      console.error('Error sending message:', error);
      
      const errorMessage = error.response?.data?.detail || error.message || 'Failed to send message. Please try again.';
      
      toast({
        title: "Error Sending Message",
        description: errorMessage,
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="heading-2 text-4xl md:text-6xl font-black mb-6 text-lime-400 uppercase tracking-tight">
              Get In Touch
            </h2>
            <p className="body-medium text-xl text-gray-300 max-w-3xl mx-auto">
              Ready to collaborate? Let's discuss opportunities and build something amazing together.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="heading-4 text-2xl font-bold text-lime-400 mb-6">
                  Let's Connect
                </h3>
                <p className="text-gray-300 leading-relaxed mb-8">
                  I'm always excited to discuss new opportunities, innovative projects, or just chat about technology. 
                  Whether you're looking for a software engineer, want to collaborate on a project, or have questions 
                  about my work, I'd love to hear from you.
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-lime-400/10 rounded-lg flex items-center justify-center">
                    <Mail className="text-lime-400" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lime-400">Email</h4>
                    <a 
                      href={`mailto:${data?.email}`}
                      className="text-gray-300 hover:text-lime-400 transition-colors duration-300"
                    >
                      {data?.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-lime-400/10 rounded-lg flex items-center justify-center">
                    <Phone className="text-lime-400" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lime-400">Phone</h4>
                    <a 
                      href={`tel:${data?.phone}`}
                      className="text-gray-300 hover:text-lime-400 transition-colors duration-300"
                    >
                      {data?.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-lime-400/10 rounded-lg flex items-center justify-center">
                    <MapPin className="text-lime-400" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lime-400">Location</h4>
                    <span className="text-gray-300">{data?.location}</span>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h4 className="font-semibold text-lime-400 mb-4">Follow Me</h4>
                <div className="flex space-x-4">
                  <a
                    href={data?.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-lime-400/10 rounded-lg flex items-center justify-center text-lime-400 hover:bg-lime-400 hover:text-black transition-all duration-300 transform hover:scale-110"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href={data?.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-lime-400/10 rounded-lg flex items-center justify-center text-lime-400 hover:bg-lime-400 hover:text-black transition-all duration-300 transform hover:scale-110"
                  >
                    <Linkedin size={20} />
                  </a>
                  <a
                    href={`mailto:${data?.email}`}
                    className="w-12 h-12 bg-lime-400/10 rounded-lg flex items-center justify-center text-lime-400 hover:bg-lime-400 hover:text-black transition-all duration-300 transform hover:scale-110"
                  >
                    <MessageCircle size={20} />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-page border border-border-medium rounded-lg p-8">
              <h3 className="heading-4 text-2xl font-bold text-lime-400 mb-6">
                Send Message
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-lime-400 font-semibold mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-card border border-border-medium rounded-lg px-4 py-3 text-gray-300 focus:border-lime-400 focus:outline-none transition-colors duration-300"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className="block text-lime-400 font-semibold mb-2">
                      Your Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-card border border-border-medium rounded-lg px-4 py-3 text-gray-300 focus:border-lime-400 focus:outline-none transition-colors duration-300"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-lime-400 font-semibold mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-card border border-border-medium rounded-lg px-4 py-3 text-gray-300 focus:border-lime-400 focus:outline-none transition-colors duration-300"
                    placeholder="What's this about?"
                  />
                </div>

                <div>
                  <label className="block text-lime-400 font-semibold mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full bg-card border border-border-medium rounded-lg px-4 py-3 text-gray-300 focus:border-lime-400 focus:outline-none transition-colors duration-300 resize-none"
                    placeholder="Tell me about your project or opportunity..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-lime-400 text-black py-3 px-6 rounded-full font-semibold hover:bg-lime-300 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;