// src/sections/AboutSection.js
import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader'; // Import SectionHeader

const AboutSection = () => {
  return (
    <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-white">
      <div className="max-w-4xl mx-auto">
        {/* Use the SectionHeader component here */}
        <SectionHeader 
          title="About Me" 
          subtitle="A brief introduction to my professional journey and what drives me." 
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 sm:p-8 md:p-10"
        >
          <p className="text-lg leading-relaxed mb-4 text-center md:text-left">
            Hello! I'm David, a passionate Full-Stack Developer with a knack for turning complex problems into elegant web solutions. My journey in development began with a fascination for how digital products could solve real-world challenges, leading me to master a diverse set of technologies.
          </p>
          <p className="text-lg leading-relaxed text-center md:text-left">
            I specialize in building scalable, high-performance web applications using modern JavaScript frameworks like React and Next.js, backed by robust backend systems. I'm constantly exploring new tools and methodologies to deliver exceptional user experiences and efficient code.
          </p>
          <p className="text-lg leading-relaxed mt-4 text-center md:text-left">
            Beyond coding, I enjoy learning about product design and optimizing development workflows. I'm always eager to collaborate on innovative projects that push the boundaries of what's possible on the web.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;