// src/App.js
import React, { useState, useEffect } from 'react';
import AppRoutes from './routes/AppRoutes';

function App() {
  // State to manage dark mode, initialized from localStorage
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedMode = localStorage.getItem('theme');
    // Default to false (light mode) if no preference is saved
    return savedMode === 'dark' ? true : false;
  });

  // Effect to apply/remove 'dark' class on the <html> element and update localStorage
  useEffect(() => {
    const html = document.documentElement;
    if (isDarkMode) {
      html.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      html.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]); // Re-run effect when isDarkMode changes

  // Function to toggle dark mode state
  const toggleDarkMode = () => {
    setIsDarkMode(prevMode => !prevMode);
  };

  return (
    <div className="App">
      {/* Pass dark mode state and toggle function to AppRoutes, which then passes it down */}
      <AppRoutes toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
    </div>
  );
}

export default App;