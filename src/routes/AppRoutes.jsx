// src/routes/AppRoutes.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import ProjectDetailPage from '../pages/ProjectDetail';
import NotFoundPage from '../pages/NotFoundPage';

const AppRoutes = ({ toggleDarkMode, isDarkMode }) => { // Accepts props for dark mode
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
        <Route path="/projects/:projectId" element={<ProjectDetailPage toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
        <Route path="*" element={<NotFoundPage />} /> {/* Catch-all for 404 */}
      </Routes>
    </Router>
  );
};

export default AppRoutes;