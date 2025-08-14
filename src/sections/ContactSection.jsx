// src/sections/ContactSection.js
import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Twitter } from 'lucide-react'; // Make sure lucide-react is installed

const ContactSection = () => {
  return (
    <section id="contact" className="px-4 py-16 text-gray-800 bg-white sm:px-6 lg:px-8 dark:bg-gray-900 dark:text-white">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="mb-8 text-3xl font-bold sm:text-4xl"
        >
          Get in Touch
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-10 text-lg leading-relaxed text-gray-600 dark:text-gray-300"
        >
          Have a question or want to work together? Feel free to reach out!
        </motion.p>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid max-w-2xl grid-cols-1 gap-6 mx-auto mb-10 md:grid-cols-2"
        >
          <input
            type="text"
            placeholder="Your Name"
            className="p-3 text-gray-900 bg-white border border-gray-300 rounded-md dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-3 text-gray-900 bg-white border border-gray-300 rounded-md dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            className="p-3 text-gray-900 bg-white border border-gray-300 rounded-md md:col-span-2 dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
          ></textarea>
          <button
            type="submit"
            className="px-8 py-3 font-semibold text-white transition-colors duration-300 transform bg-orange-500 rounded-md shadow-md md:col-span-2 hover:bg-orange-600 hover:scale-105"
          >
            Send Message
          </button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex justify-center space-x-6 text-gray-600 dark:text-gray-300"
        >
          <a href="mailto:your.Uyihindavid@gmail.com" className="transition-colors duration-200 hover:text-orange-500" aria-label="Email me">
            <Mail size={30} />
          </a>
          <a href="https://github.com/Davidweb" target="_blank" rel="noopener noreferrer" className="text-gray-400 transition-colors duration-200 hover:text-orange-500" aria-label="Visit my GitHub">
            <Github size={30} />
          </a>
          <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="text-gray-400 transition-colors duration-200 hover:text-orange-500" aria-label="Visit my LinkedIn">
            <Linkedin size={30} />
          </a>
          <a href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer" className="text-gray-400 transition-colors duration-200 hover:text-orange-500" aria-label="Visit my Twitter">
            <Twitter size={30} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;