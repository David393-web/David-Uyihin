// src/sections/SkillsSection.js
import React from 'react';
import { motion } from 'framer-motion';
import SkillBadge from '../components/SkillBadge'; // Import the SkillBadge component
import { skillsData } from '../utils/data'; // Import your mock data

const SkillsSection = () => {
  return (
    <section id="skills" className="py-16 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 text-gray-800 dark:text-white">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-bold text-center mb-12"
        >
          My Skills
        </motion.h2>

        <div className="space-y-12">
          {skillsData.map((category, index) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h3 className="text-xl sm:text-2xl font-semibold mb-6 text-center text-orange-600 dark:text-orange-400">
                {category.category}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                {category.technologies.map((tech) => (
                  <SkillBadge key={tech.name} name={tech.name} icon={tech.icon} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;