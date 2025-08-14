// src/components/SkillBadge.js
import React from 'react';
import { motion } from 'framer-motion';

const SkillBadge = ({ name, icon }) => {
  return (
    <motion.div
      className="flex flex-col items-center justify-center p-4 bg-white dark:bg-gray-900 rounded-lg shadow-md text-gray-800 dark:text-white"
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.3 }}
    >
      <img src={icon} alt={name} className="w-12 h-12 mb-2 object-contain" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/48x48/cccccc/white?text=Icon'; }} />
      <span className="text-sm font-medium text-center">{name}</span>
    </motion.div>
  );
};

export default SkillBadge;