// src/components/Navbar.js (for David.dev Portfolio - Clean, Responsive, Dark Mode)
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi'; // Icons for hamburger and close button
// Removed useSelector for `user` as we're focusing on a pure portfolio without login/post by default
import DarkModeToggle from './DarkModeToggle'; // Your Dark Mode component
import { motion, AnimatePresence } from 'framer-motion'; // For smooth menu animations and unmounting

const navLinks = [
  { name: "About", link: "#about" },
  { name: "Skills", link: "#skills" },
  { name: "Projects", link: "#projects" },
  { name: "Blog", link: "/blog" }, // Common for portfolios, linking to a separate blog page
  { name: "Contact", link: "#contact" },
];

const Navbar = ({ toggleDarkMode, isDarkMode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Define animation variants for Framer Motion mobile menu
  const menuVariants = {
    hidden: { x: '100%', opacity: 0 }, // Starts off-screen to the right and transparent
    visible: { x: '0%', opacity: 1, transition: { type: 'spring', stiffness: 100, damping: 20, duration: 0.3 } }, // Slides in smoothly
    exit: { x: '100%', opacity: 0, transition: { type: 'spring', stiffness: 100, damping: 20, duration: 0.3 } }, // Slides out
  };

  return (
    <nav className="bg-gradient-to-r from-orange-600 to-red-500 dark:from-gray-900 dark:to-gray-800 text-white p-4 shadow-lg sticky top-0 z-50 transition-colors duration-300">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo/Site Title */}
        <Link to="/" className="text-2xl font-bold tracking-wide hover:text-orange-200 transition-colors duration-200">David.dev</Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            link.link.startsWith('#') ? (
              // Use <a> for hash links to scroll to sections on the same page
              <a 
                key={link.name} 
                href={link.link} 
                className="text-lg font-medium hover:text-orange-200 dark:hover:text-gray-300 transition-colors duration-200"
              >
                {link.name}
              </a>
            ) : (
              // Use <Link> for internal routes (e.g., /blog)
              <Link
                key={link.name}
                to={link.link}
                className="text-lg font-medium hover:text-orange-200 dark:hover:text-gray-300 transition-colors duration-200"
              >
                {link.name}
              </Link>
            )
          ))}
          
          {/* Dark Mode Toggle for desktop */}
          <DarkModeToggle isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
        </div>

        {/* Mobile: Hamburger Menu Icon and Dark Mode Toggle */}
        <div className="md:hidden flex items-center gap-4">
          {/* Dark Mode Toggle for mobile - placed near hamburger */}
          <DarkModeToggle isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
          <button onClick={toggleMenu} className="text-3xl text-white focus:outline-none">
            {isMenuOpen ? <HiX /> : <HiMenu />} {/* Toggle icon based on menu state */}
          </button>
        </div>
      </div>

      {/* Mobile Pop-up Menu */}
      <AnimatePresence> {/* Enables exit animations */}
        {isMenuOpen && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-70 z-[60]" // Overlay for background dimming
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }} 
            onClick={toggleMenu} // Close menu when clicking outside (on the overlay)
          >
            <motion.div 
              className="fixed top-0 right-0 h-full w-3/4 max-w-xs bg-white dark:bg-gray-800 p-6 shadow-xl overflow-y-auto" // Added overflow-y-auto for scrollable content
              variants={menuVariants}
              initial="hidden"
              animate="visible"
              exit="exit" 
              onClick={(e) => e.stopPropagation()} // Prevents closing when clicking inside the menu panel
            >
              <div className="flex justify-end mb-8">
                <button onClick={toggleMenu} className="text-3xl text-gray-800 dark:text-white hover:text-red-500 transition-colors duration-200 focus:outline-none">
                  <HiX /> {/* Close icon */}
                </button>
              </div>
              <ul className="flex flex-col items-start gap-6 text-xl text-gray-800 dark:text-white">
                {navLinks.map((link) => (
                  <li key={link.name} className="w-full">
                    {link.link.startsWith('#') ? (
                      <a onClick={toggleMenu} href={link.link} className="block py-2 hover:text-orange-600 dark:hover:text-orange-400 transition-colors duration-200 font-semibold">
                        {link.name}
                      </a>
                    ) : (
                      <Link onClick={toggleMenu} to={link.link} className="block py-2 hover:text-orange-600 dark:hover:text-orange-400 transition-colors duration-200 font-semibold">
                        {link.name}
                      </Link>
                    )}
                  </li>
                ))}
                {/* No Login/Post button by default for clean portfolio */}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;