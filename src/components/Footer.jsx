// src/components/Footer.js
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Github, Linkedin, Twitter } from 'lucide-react'; // Make sure lucide-react is installed

const Footer = () => {
  return (
    <footer className="bg-gray-800 dark:bg-gray-950 text-gray-300 py-10 px-4 sm:px-6 lg:px-8 text-center border-t border-gray-700 dark:border-gray-800">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          {/* Logo/Site Title */}
          <Link to="/" className="text-2xl font-bold text-white mb-4 md:mb-0">David.dev</Link>

          {/* Navigation Links */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-4 md:mb-0">
            <a href="#about" className="hover:text-orange-500 transition-colors duration-200">About</a>
            <a href="#skills" className="hover:text-orange-500 transition-colors duration-200">Skills</a>
            <a href="#projects" className="hover:text-orange-500 transition-colors duration-200">Projects</a>
            <a href="#contact" className="hover:text-orange-500 transition-colors duration-200">Contact</a>
          </div>

          {/* Social Media Links */}
          <div className="flex justify-center space-x-5">
            <a href="mailto:your.email@example.com" className="text-gray-400 hover:text-orange-500 transition-colors duration-200" aria-label="Email me">
              <Mail size={24} />
            </a>
            <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-orange-500 transition-colors duration-200" aria-label="Visit my GitHub">
              <Github size={24} />
            </a>
            <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-orange-500 transition-colors duration-200" aria-label="Visit my LinkedIn">
              <Linkedin size={24} />
            </a>
            <a href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-orange-500 transition-colors duration-200" aria-label="Visit my Twitter">
              <Twitter size={24} />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <p className="text-sm text-gray-500 mt-6">
          &copy; {new Date().getFullYear()} David.dev. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;