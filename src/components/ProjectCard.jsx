// src/components/ProjectCard.js
import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import {Link} from 'react-router-dom' // Make sure lucide-react is installed

const ProjectCard = ({ project }) => {
  const { title, description, image, technologies, github, live } = project;

  return (
    <motion.div
      className="bg-white dark:bg-gray-900 rounded-lg shadow-xl overflow-hidden transform transition-transform duration-300 hover:scale-105 group"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative overflow-hidden">
        {/* Using Link to go to ProjectDetailPage */}
        <Link to={`/projects/${project.id}`} aria-label={`View details for ${title}`}>
          <img src={image} alt={title} className="w-full h-48 object-cover group-hover:opacity-75 transition-opacity duration-300" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400/CCCCCC/white?text=Project'; }} />
        </Link>
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex space-x-4">
            {github && (
              <a href={github} target="_blank" rel="noopener noreferrer" className="text-white hover:text-orange-400 transform hover:scale-110 transition-transform duration-200" aria-label={`View ${title} on GitHub`}>
                <Github size={30} />
              </a>
            )}
            {live && live !== '#' && (
              <a href={live} target="_blank" rel="noopener noreferrer" className="text-white hover:text-orange-400 transform hover:scale-110 transition-transform duration-200" aria-label={`View live demo of ${title}`}>
                <ExternalLink size={30} />
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
            <Link to={`/projects/${project.id}`} className="hover:text-orange-600 dark:hover:text-orange-400">
                {title}
            </Link>
        </h3>
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">{description}</p>
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <span key={tech} className="px-3 py-1 bg-orange-100 dark:bg-orange-800 text-orange-800 dark:text-orange-200 text-xs font-semibold rounded-full">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;