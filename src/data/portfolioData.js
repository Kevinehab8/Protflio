export const personalInfo = {
  name: "Eng. Kevin Ehab",
  title: "Full-Stack Web Developer",
  shortBio: "Passionate Full-Stack Developer specialized in building scalable, responsive, and high-performance web applications using modern JavaScript ecosystems.",
  aboutText: [
    "I am a results-driven Full-Stack Web Developer with a solid engineering foundation. I specialize in crafting clean, scalable, and intuitive digital experiences from concept to deployment.",
    "My core expertise centers around building robust frontends with React, Next.js, and modern styling libraries (Tailwind CSS, Bootstrap), alongside high-performance backends and RESTful APIs using Node.js and Express.",
    "Whether developing complex single-page applications, dynamic e-commerce platforms, or secure server architectures, I focus on performance, clean code, and exceptional user experience."
  ],
  email: "kevinehab95@gmail.com",
  phone: "01060060107",
  whatsapp: "01280001484",
  location: "Cairo-Egypt",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  resumeUrl: `${import.meta.env.BASE_URL}Kevin Ehab Cv.pdf`,
  avatar: `${import.meta.env.BASE_URL}kevin.jpg`,
  web3formsKey: "ef48e4ba-26a3-4cc8-af82-3713c763ffe4",
  availability: "Available for Freelance & Full-Time Opportunities"
};

export const stats = [
  { label: "Completed Projects", value: "15+" },
  { label: "Modern Technologies", value: "10+" },
  { label: "Code Quality & Clean Architecture", value: "100%" },
  { label: "Client Satisfaction", value: "99%" },
];

export const skillCategories = [
  {
    category: "Frontend Development",
    skills: [
      { name: "React.js", level: "Advanced", icon: "⚛️" },
      { name: "Next.js", level: "Proficient", icon: "▲" },
      { name: "React Router", level: "Advanced", icon: "🔄" },
      { name: "HTML5 & Semantic Web", level: "Expert", icon: "🌐" },
      { name: "CSS3 & Modern Layouts", level: "Expert", icon: "🎨" },
      { name: "Bootstrap", level: "Advanced", icon: "🅱️" },
      { name: "Tailwind CSS", level: "Advanced", icon: "🌊" },
      { name: "JavaScript (ES6+)", level: "Advanced", icon: "🟨" },
    ]
  },
  {
    category: "Backend & Core Languages",
    skills: [
      { name: "Node.js", level: "Advanced", icon: "🟢" },
      { name: "Express.js", level: "Advanced", icon: "⚡" },
      { name: "C++ (OOP & Algorithms)", level: "Proficient", icon: "⚙️" },
      { name: "RESTful API Design", level: "Advanced", icon: "🔌" },
      { name: "JWT Authentication & Security", level: "Proficient", icon: "🔒" },
      { name: "CRUD & MVC Architecture", level: "Advanced", icon: "🏛️" },
    ]
  },
  {
    category: "Databases & Storage",
    skills: [
      { name: "MongoDB & Mongoose", level: "Proficient", icon: "🍃" },
      { name: "PostgreSQL / MySQL", level: "Working Knowledge", icon: "🐬" },
      { name: "Firebase / Supabase", level: "Proficient", icon: "🔥" },
    ]
  },
  {
    category: "Tools & Workflow",
    skills: [
      { name: "Git & GitHub", level: "Advanced", icon: "🐙" },
      { name: "Postman", level: "Advanced", icon: "🚀" },
      { name: "Vite & Webpack", level: "Advanced", icon: "⚡" },
      { name: "npm / pnpm", level: "Advanced", icon: "📦" },
      { name: "Responsive UI & Cross-Browser", level: "Expert", icon: "📱" },
    ]
  }
];

export const projects = [
  {
    id: 1,
    title: "Gravity Code Booking & Bracelet Printing UI",
    category: "Frontend",
    description: "Developed a high-performance frontend web application dedicated to managing customer bookings and automated bracelet printing at Gravity Code branches. Created an intuitive, fast-loading user interface designed to handle peak-hour traffic, ensuring a seamless checkout and check-in experience across operational desktop counters and touchscreen kiosks.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    tech: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Responsive Design"],
    liveUrl: "https://e-commerce-eight-olive-42.vercel.app/",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 2,
    title: "Custom Label Printing & Hardware Server (Gravity System)",
    category: "Full-Stack",
    description: "Developed a specialized, full-stack custom label printing system deployed for the 'Gravity' team. Designed a robust server architecture that integrates seamlessly with Brother TD-2030A and XPrinter hardware devices to generate real-time operational labels, featuring a tailored UI/UX to streamline workflow and eliminate operational errors.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Hardware API", "Git"],
    liveUrl: "https://e-commerce-eight-olive-42.vercel.app/",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 3,
    title: "Full-Stack Social Media Platform (Social Connect)",
    category: "Full-Stack",
    description: "A comprehensive Facebook-inspired social networking platform. Features user profile management, friend request system (Add/Accept Friends), interactive newsfeed with real-time posts, likes, comment threads, and post-sharing capabilities with responsive modern UI.",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1200&auto=format&fit=crop",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT Auth"],
    liveUrl: "https://e-commerce-eight-olive-42.vercel.app/",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 4,
    title: "Responsive E-Commerce Retail Platform",
    category: "React",
    description: "Built a fully responsive web application for an online retail store featuring dynamic user interactions. Implemented key e-commerce core functionalities, including dynamic product filtering, a multi-category catalog, and an interactive real-time shopping cart management system using reusable React components.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1200&auto=format&fit=crop",
    tech: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Component Architecture"],
    liveUrl: "https://e-commerce-eight-olive-42.vercel.app/",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 5,
    title: "Authenticated Console Management System",
    category: "C++",
    description: "Built a secure, console-based user authentication application demonstrating deep knowledge of Object-Oriented Programming (OOP) principles, algorithmic problem-solving, data structures, and secure verification algorithms.",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop",
    tech: ["C++", "OOP", "Data Structures", "Security Algorithms"],
    liveUrl: "https://e-commerce-eight-olive-42.vercel.app/",
    githubUrl: "#",
    featured: false,
  }
];

export const services = [
  {
    icon: "Layers",
    title: "Full-Stack Web Development",
    description: "Building complete end-to-end web applications combining intuitive frontends with powerful Node.js backends and robust database architectures."
  },
  {
    icon: "Code",
    title: "Frontend Engineering (React & Next.js)",
    description: "Developing fast, scalable Single Page Applications (SPAs) and SSR apps with clean component design, state management, and smooth routing."
  },
  {
    icon: "Server",
    title: "Backend & RESTful API Development",
    description: "Designing secure, maintainable REST APIs, server-side business logic, authentication workflows, and database integrations using Node.js."
  },
  {
    icon: "Smartphone",
    title: "Responsive UI/UX & Performance",
    description: "Translating mockups into mobile-first, pixel-perfect interfaces with fast loading speeds, SEO optimization, and cross-browser compatibility."
  }
];

