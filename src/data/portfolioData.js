export const personalInfo = {
  name: "Nandini Parmar",
  initials: "NP",
  photo: "/nandini.jpeg",
  title: "Full Stack MERN Developer",
  tagline: "Hello, I'm",
  greeting: "Hello, I'm",
  bio: "Full Stack MERN Developer with hands-on internship and project experience building REST APIs, JWT-based authentication, and role-based access control using React.js, Node.js, Express.js, and MongoDB. Experienced integrating third-party and Generative AI APIs and deploying production-ready applications. Strong foundation in OOPS and DBMS.",
  email: "nandiniparmar9691@gmail.com",
  phone: "+91-9691192805",
  location: "Indore, Madhya Pradesh, India",
  resumeUrl: "/Nandini_Parmar_Resume1%20(3).pdf",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const skillsData = [
  {
    category: "Programming Languages",
    icon: "💻",
    items: [
      { name: "C++", level: 80 },
      { name: "JavaScript (ES6+)", level: 88 },
    ],
  },
  {
    category: "Frontend Development",
    icon: "🎨",
    items: [
      { name: "React.js", level: 90 },
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 90 },
      { name: "Tailwind CSS", level: 88 },
    ],
  },
  {
    category: "Backend Development",
    icon: "⚙️",
    items: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 85 },
      { name: "REST API Development", level: 88 },
    ],
  },
  {
    category: "Databases",
    icon: "🗄️",
    items: [
      { name: "MongoDB", level: 85 },
      { name: "PostgreSQL", level: 78 },
      { name: "SQL", level: 80 },
    ],
  },
  {
    category: "Core Concepts",
    icon: "🔒",
    items: [
      { name: "OOPS", level: 82 },
      { name: "DBMS", level: 85 },
      { name: "JWT Authentication", level: 88 },
      { name: "Role-Based Access Control", level: 86 },
      { name: "UI/UX Design", level: 80 },
    ],
  },
  {
    category: "Tools & Platforms",
    icon: "🛠️",
    items: [
      { name: "Git & GitHub", level: 88 },
      { name: "VS Code", level: 95 },
      { name: "Postman", level: 85 },
      { name: "Figma", level: 78 },
      { name: "Render", level: 82 },
      { name: "Cloudinary", level: 80 },
    ],
  },
];

export const experienceData = [
  {
    id: 1,
    role: "Full Stack Developer Intern",
    company: "Script Scholar Technology and Solutions",
    location: "Remote",
    startDate: "6 Months",
    endDate: "",
    type: "Internship",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Git", "GitHub"],
    responsibilities: [
      "Developed MERN stack applications with REST APIs and JWT-based authentication; built and maintained the SBMS and PropertyEase projects.",
      "Implemented core features and database integration, resolved bugs across full stack modules, and collaborated with a team using Git and GitHub.",
    ],
  },
  {
    id: 2,
    role: "Frontend Developer Intern",
    company: "Bharat Intern",
    location: "May 2023 – Jun 2023",
    startDate: "May 2023",
    endDate: "Jun 2023",
    type: "Internship",
    technologies: ["HTML", "CSS", "JavaScript"],
    responsibilities: [
      "Built responsive web pages using HTML, CSS, and JavaScript.",
      "Delivered two end-to-end projects: a Personal Portfolio Website and a Netflix Clone.",
    ],
  },
  {
    id: 3,
    role: "Graphic Designing Intern",
    company: "Lifessentials",
    location: "Feb 2023 – Aug 2023",
    startDate: "Feb 2023",
    endDate: "Aug 2023",
    type: "Internship",
    technologies: ["Graphic Design", "Canva"],
    responsibilities: [
      "Created social media design assets as part of a graphic design internship.",
    ],
  },
];

export const educationData = [
  {
    id: 1,
    degree: "Bachelor of Technology, Information Technology",
    school: "Acropolis Institute of Technology and Research, Indore (RGPV)",
    location: "Indore, Madhya Pradesh",
    year: "2021 – 2025",
    cgpa: "7.94/10",
  },
];

export const projectsData = [
  {
    id: 1,
    title: "Smart Business Management System (SBMS)",
    description: "A full-stack business management system with secure JWT authentication and Role-Based Access Control for Admin and Employee user types. Includes modules for Products, Orders, Customers, Invoices, Employees, and Settings with RESTful APIs and CRUD operations, plus an interactive dashboard for monitoring business performance.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/nandiniparmar9691",
    live: "https://sbms-gold.vercel.app",
    category: "Full Stack",
  },
  {
    id: 2,
    title: "PropertyEase",
    description: "A full-stack real estate platform with role-based authentication for Admin, Buyer, and Seller, including a Seller Approval System. Built Admin/Seller dashboards and responsive property buying, renting, selling, and contact management features via REST APIs.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/nandiniparmar9691",
    live: "#",
    category: "Full Stack",
  },
  {
    id: 3,
    title: "Virtual Assistant – MERN Stack & Generative AI",
    description: "A full-stack virtual assistant web app integrating the Google Gemini API for intelligent, context-aware responses. Implemented a responsive React frontend and RESTful APIs; used Cloudinary for file storage and deployed on Render.",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&q=80",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Gemini API", "Cloudinary"],
    github: "https://github.com/nandiniparmar9691",
    live: "https://lnkd.in/d2wTf2Tc",
    category: "Full Stack",
  },
  {
    id: 4,
    title: "Food Ordering Website & Personal Portfolio Website",
    description: "A responsive food ordering website with reusable React components, and a component-based personal portfolio site to showcase projects, certifications, and achievements.",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
    tech: ["HTML5", "CSS3", "JavaScript", "React.js"],
    github: "https://github.com/nandiniparmar9691",
    live: "#",
    category: "Frontend",
  },
  {
    id: 5,
    title: "AI Career Assistant",
    description: "An AI-powered career platform that helps users analyze resumes, calculate ATS scores, analyze job descriptions, match resumes with job descriptions, identify skill gaps, generate personalized career roadmaps, prepare interview questions, conduct mock interviews, build ATS-friendly resumes, track job applications, and view career analytics.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Gemini AI", "JWT"],
    github: "https://github.com/nandiniparmar9691/AI-Career-Assistant",
    live: "https://ai-career-assistant-steel.vercel.app",
    category: "Full Stack",
  },
];

export const socialLinks = {
  github: "https://github.com/nandiniparmar9691",
  linkedin: "https://linkedin.com/in/nandiniparmar17",
  email: "nandiniparmar9691@gmail.com",
};

export const counters = [
  { label: "Projects", value: 5, suffix: "+" },
  { label: "Internships", value: 3, suffix: "" },
  { label: "Technologies", value: 15, suffix: "+" },
];
