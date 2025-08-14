// src/utils/data.js

export const skillsData = [
  {
    category: "Frontend",
    technologies: [
      { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
      { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
      { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
      { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
      { name: "Redux", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg" },
      { name: "Framer Motion", icon: "https://www.framer.com/images/favicon/apple-touch-icon.png" },
    ],
  },
  {
    category: "Backend",
    technologies: [
      { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { name: "Express.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
      { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "Rust", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rust/rust-plain.svg" },
      { name: "Django", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg" },
    ],
  },
  {
    category: "Databases",
    technologies: [
      { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
      { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
      { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
    ],
  },
  {
    category: "Tools & DevOps",
    technologies: [
      { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
      { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-plain.svg" },
      { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg" },
      { name: "Vercel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg" },
      { name: "Netlify", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/netlify/netlify-original.svg" },
    ],
  },
  {
    category: "Concepts",
    technologies: [
      { name: "RESTful APIs", icon: "https://img.icons8.com/ios-filled/50/api.png" },
      { name: "GraphQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg" },
      { name: "CI/CD", icon: "https://img.icons8.com/ios-filled/50/continuous-integration.png" },
      { name: "Responsive Design", icon: "https://img.icons8.com/ios-filled/50/responsive.png" },
    ],
  },
];

export const projectsData = [
  {
    id: "sentineo",
    title: "SentiNEO: Near-Earth Objects Viewer",
    description: "An interactive web application for visualizing Near-Earth Objects (NEOs) data fetched from NASA's API. Features 3D orbital simulations and detailed object information.",
    image: "https://placehold.co/600x400/FFD700/white?text=SentiNEO",
    technologies: ["React", "Three.js", "NASA API", "Tailwind CSS"],
    github: "https://github.com/your-username/sentineo", // REPLACE with your actual repo
    live: "https://your-live-link/sentineo", // REPLACE with your actual live link
  },
  {
    id: "avantstay-challenge",
    title: "AvantStay Challenge",
    description: "Solution to a coding challenge for a hospitality platform. Demonstrates robust data handling, UI/UX design, and efficient state management in a modern web app.",
    image: "https://placehold.co/600x400/9370DB/white?text=AvantStay",
    technologies: ["Next.js", "TypeScript", "Redux", "API Integration"],
    github: "https://github.com/your-username/avantstay-challenge", // REPLACE with your actual repo
    live: "https://your-live-link/avantstay", // REPLACE with your actual live link
  },
  {
    id: "Daventic",
    title: "Runlet: Cloud Job Manager",
    description: "A cloud-based job scheduling and management platform. Allows users to define and monitor background tasks, integrate with various services, and view execution logs.",
    image: "https://placehold.co/600x400/20B2AA/white?text=Runlet",
    technologies: ["Node.js", "Express.js", "MongoDB", "React", "Docker"],
    github: "https://github.com/your-username/runlet", // REPLACE with your actual repo
    live: "#", // Replace with your live link if available
  },
  {
    id: "oxidizer",
    title: "Oxidizer: Async Rust ORM",
    description: "An asynchronous Object-Relational Mapper (ORM) library built with Rust. Designed for high performance and type safety in database interactions.",
    image: "https://placehold.co/600x400/CD5C5C/white?text=Oxidizer",
    technologies: ["Rust", "PostgreSQL", "Asynchronous Programming"],
    github: "https://github.com/your-username/oxidizer", // REPLACE with your actual repo
    live: "#", // Replace with your live link if available
  },
];