// src/hooks/useScrollDirection.js
import { useState, useEffect } from 'react';

// This custom hook determines the scroll direction (up or down).
const UseScrollDirection = () => {
  // State to store the current scroll direction: 'up', 'down', or 'none' (initial)
  const [scrollDirection, setScrollDirection] = useState(null);
  // State to store the last scroll position
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    // Function to handle the scroll event
    const handleScroll = () => {
      // Get the current vertical scroll position
      const currentScrollY = window.scrollY;

      // Determine scroll direction based on current and last scroll position
      if (currentScrollY > lastScrollY && currentScrollY > 50) { // scrolled down and past a small threshold
        setScrollDirection('down');
      } else if (currentScrollY < lastScrollY && currentScrollY < (document.documentElement.scrollHeight - window.innerHeight - 50)) { // scrolled up and not at very bottom
        setScrollDirection('up');
      } else {
        setScrollDirection('none'); // No significant scroll, or at top/bottom
      }
      
      // Update the last scroll position
      setLastScrollY(currentScrollY);
    };

    // Add the scroll event listener when the component mounts
    window.addEventListener('scroll', handleScroll);

    // Clean up the event listener when the component unmounts
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]); // Re-run effect if lastScrollY changes to update thresholds etc.

  // Return the current scroll direction
  return scrollDirection;
};

export default UseScrollDirection;