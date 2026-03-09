import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Instagram, Youtube } from 'lucide-react';
import { contactInfo } from '../mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();
return(
 <footer className="relative bg-black overflow-hidden border-t border-gray-800">
  {/* Background Gradient Animation */}
  <div className="absolute inset-0 -z-10 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 animate-gradient-x opacity-20"></div>
  
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 relative z-10">

    {/* Top Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

      {/* Company Info */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center rounded-lg">
            <span className="text-black font-bold text-lg">N</span>
          </div>
          <span className="text-white font-bold text-lg sm:text-xl">NavAstra</span>
        </div>
        <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
          Empowering businesses with intelligent AI and automation solutions.
        </p>
        <div className="flex space-x-4">
          {Object.entries(contactInfo.socialMedia).map(([key, url]) => (
            <a 
              key={key}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-cyan-400 transition-transform transform hover:scale-125 duration-300"
            >
              {key === 'linkedin' && <Linkedin size={20} />}
              {key === 'instagram' && <Instagram size={20} />}
              {key === 'youtube' && <Youtube size={20} />}
            </a>
          ))}
        </div>
      </div>

      {/* Quick Links */}
      <div>
        <h3 className="text-white text-lg sm:text-xl font-semibold mb-4">Quick Links</h3>
        <ul className="space-y-2">
          {['About Us', 'Services', 'Solutions', 'Portfolio', 'Pricing'].map((link) => (
            <li key={link}>
              <Link
                to={`/${link.toLowerCase().replace(/ /g, '')}`}
                className="text-gray-400 hover:text-white transition-all duration-200"
              >
                {link}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Services */}
      <div>
        <h3 className="text-white text-lg sm:text-xl font-semibold mb-4">Services</h3>
        <ul className="space-y-2">
          {['AI Chatbots', 'Workflow Automation', 'Customer Support AI', 'E-commerce Automation', 'Custom AI Solutions'].map((service) => (
            <li key={service} className="text-gray-400 text-sm sm:text-base">{service}</li>
          ))}
        </ul>
      </div>

      {/* Contact Info */}
      <div>
        <h3 className="text-white text-lg sm:text-xl font-semibold mb-4">Contact Info</h3>
        <div className="space-y-3">
          <div className="flex items-start space-x-3">
            <Mail className="text-cyan-400 mt-1 flex-shrink-0" size={16} />
            <a href={`mailto:${contactInfo.email}`} className="text-gray-400 hover:text-white transition-all duration-200 text-sm sm:text-base">
              {contactInfo.email}
            </a>
          </div>
          <div className="flex items-start space-x-3">
            <Phone className="text-cyan-400 mt-1 flex-shrink-0" size={16} />
            <a href={`tel:${contactInfo.phone}`} className="text-gray-400 hover:text-white transition-all duration-200 text-sm sm:text-base">
              {contactInfo.phone}
            </a>
          </div>
          <div className="flex items-start space-x-3">
            <MapPin className="text-cyan-400 mt-1 flex-shrink-0" size={16} />
            <span className="text-gray-400 text-sm sm:text-base">
              {contactInfo.address}
            </span>
          </div>
        </div>
      </div>
    </div>

    {/* Newsletter Subscription */}
    <div className="border-t border-gray-800 mt-12 pt-8">
      <div className="max-w-md mx-auto text-center space-y-4">
        <h3 className="text-white text-lg sm:text-xl font-semibold">Stay Updated</h3>
        <p className="text-gray-400 text-sm sm:text-base">
          Get the latest insights on AI and automation delivered to your inbox.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-4 py-3 bg-gray-900 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 rounded-md transition-all duration-200"
          />
          <button className="px-6 py-3 rounded-md bg-cyan-500 hover:bg-cyan-400 active:bg-cyan-600 text-white font-medium transition-all duration-200">
            Subscribe
          </button>
        </div>
      </div>
    </div>

    {/* Bottom Bar */}
    <div className="border-t border-gray-800 mt-8 pt-6 text-center">
      <p className="text-gray-400 text-sm sm:text-base">
        © {currentYear} NavAstra Automation. All rights reserved.
      </p>
    </div>
  </div>
</footer>

        )
      }
export default Footer;