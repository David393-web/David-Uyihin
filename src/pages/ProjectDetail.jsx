// src/pages/ProjectDetailPage.js
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { projectsData } from '../utils/data'; // Import your project data
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Github, ExternalLink } from 'lucide-react'; // Make sure lucide-react is installed

const ProjectDetailPage = ({ toggleDarkMode, isDarkMode }) => {
  const { projectId } = useParams();
  const [project, setProject] = useState(null);

  useEffect(() => {
    // In a real app, you'd fetch data from an API based on projectId
    const foundProject = projectsData.find(p => p.id === projectId);
    setProject(foundProject);
  }, [projectId]);

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4 text-gray-800 bg-gray-50 dark:bg-gray-800 dark:text-white">
        <h1 className="mb-4 text-3xl font-bold">Project Not Found</h1>
        <p className="text-lg">The project you are looking for does not exist.</p>
        <Link to="/#projects" className="mt-6 text-orange-600 hover:underline">
          Go back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen dark:bg-gray-900 dark:text-white">
      <Navbar toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
      <main className="container flex-grow px-4 py-16 mx-auto sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="p-8 bg-white rounded-lg shadow-xl dark:bg-gray-800 md:p-12"
        >
          <img
            src={project.image}
            alt={project.title}
            className="object-cover w-full h-64 mb-8 rounded-lg shadow-md sm:h-80"
            onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/1200x600/CCCCCC/white?text=Project+Image'; }}
          />
          <h1 className="mb-6 text-4xl font-bold text-center text-gray-900 sm:text-5xl dark:text-white">
            {project.title}
          </h1>

          <p className="mb-8 text-lg leading-relaxed text-gray-700 dark:text-gray-300">
            {project.description}
          </p>

          {/* Project Tech Stack */}
          <div className="mb-8">
            <h3 className="mb-4 text-xl font-semibold text-gray-800 dark:text-white">Technologies Used:</h3>
            <div className="flex flex-wrap gap-3">
              {project.technologies.map(tech => (
                <span key={tech} className="px-4 py-2 text-sm font-medium text-orange-800 bg-orange-100 rounded-full dark:bg-orange-800 dark:text-orange-200">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Github and Live link */}
          <div className="flex flex-wrap justify-center gap-4">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center px-6 py-3 font-semibold text-white transition-colors duration-300 bg-gray-800 rounded-md hover:bg-gray-700"
              >
                <Github size={20} className="mr-2" />
                View on GitHub
              </a>
            )}
            {project.live && project.live !== '#' && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center px-6 py-3 font-semibold text-white transition-colors duration-300 bg-orange-500 rounded-md hover:bg-orange-600"
              >
                <ExternalLink size={20} className="mr-2" />
                Live Demo
              </a>
            )}
          </div>

          {/* Back to All Projects Button */}
          <div className="mt-12 text-center">
            <Link to="/#projects" className="text-lg text-orange-600 hover:underline">
              ← Back to All Projects
            </Link>
          </div>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
};

export default ProjectDetailPage;