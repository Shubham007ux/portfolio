export const personalInfo = {
  name: "shubham kumar",
  role: "Full Stack Developer",
  subtitle: "Building scalable web applications using React, Node.js, Express.js and MongoDB.",
  email: "shubhamsrma005@gmail.com",
  phone: "+91 9068843546",
  location: "Dehradun, India",
  github: "https://github.com/Shubham007ux",
  linkedin: "https://www.linkedin.com/in/shubham-kumar-555003406/",
  resumeUrl: "/resume.pdf",
  availability: "Open To Work · Available For Internship",
};

export const aboutText = `I'm a BCA student specializing in Full Stack Development at Dev Bhoomi Uttarakhand University. I build production-ready web applications using the MERN stack — React, Node.js, Express.js, and MongoDB. My focus is on writing clean, maintainable code that solves real user problems. I've shipped projects ranging from real-time chat systems to AI-powered job portals and e-commerce platforms. I'm looking for an internship where I can contribute to meaningful products, grow alongside strong engineers, and make a genuine impact from day one.`;

export const skills = [
  {
    category: "Frontend",
    items: ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js"],
  },
  {
    category: "Database",
    items: ["MongoDB"],
  },
  {
    category: "Programming",
    items: ["C", "C++", "PHP"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "VS Code"],
  },
];

export const projects = [
  {
    id: 1,
    name: "ServiceHub",
    tagline: "Home services marketplace platform",
    problem:
      "Finding reliable home service providers — plumbers, electricians, cleaners — is fragmented and trust-deficient. Users rely on word-of-mouth with no transparent pricing or reviews.",
    solution:
      "Built a full-stack platform that connects users with verified service providers. Providers can list services with pricing; users can browse, book, and review — all in one place.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    features: [
      "Provider onboarding and verification flow",
      "Service listing with categories and pricing",
      "User authentication (JWT-based)",
      "Booking management system",
      "Review and rating system",
    ],
    github: "https://github.com/Shubham007ux/serviceHub",
    live: "https://servieshubs.netlify.app",
    stars: 4,
    language: "JavaScript",
  },
  {
    id: 2,
    name: "NovaChat",
    tagline: "Secure real-time messaging platform",
    problem:
      "Most chat apps either compromise on security or have poor UX. Building a real-time system with instant message delivery, presence indicators, and media sharing is a non-trivial engineering challenge.",
    solution:
      "Engineered a secure real-time chat platform using Socket.io for WebSocket communication, with JWT authentication, encrypted messages, and a clean responsive interface.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Socket.io"],
    features: [
      "Real-time messaging via WebSockets (Socket.io)",
      "User authentication with JWT",
      "Online/offline presence indicators",
      "Message history persistence in MongoDB",
      "Responsive UI for mobile and desktop",
    ],
    github: "https://github.com/Shubham007ux/NovaChat",
    live: "https://novachats.netlify.app",
    stars: 6,
    language: "JavaScript",
  },
  {
    id: 3,
    name: "TalentForge AI Job Portal",
    tagline: "AI-powered job search with resume analysis",
    problem:
      "Job seekers spend hours finding relevant roles and tailoring resumes without knowing if they're a good match. Traditional job portals show no intelligence in matching candidates to positions.",
    solution:
      "Developed an AI-powered job portal that analyses uploaded resumes, extracts skills and experience, and provides smart job recommendations matched to the candidate's profile.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "AI/ML APIs"],
    features: [
      "Resume upload and AI-driven skill extraction",
      "Smart job matching and recommendations",
      "Job listings with filters (role, location, salary)",
      "Applicant tracking for recruiters",
      "Secure authentication for candidates and employers",
    ],
    github: "https://github.com/Shubham007ux/talentforge-ai-job-portal",
    live: "https://job-portal-ai-analysis.netlify.app",
    stars: 8,
    language: "JavaScript",
  },
  {
    id: 4,
    name: "NexCart",
    tagline: "Full-featured e-commerce platform",
    problem:
      "Small businesses need a scalable, self-managed e-commerce solution that handles product catalogues, inventory, cart logic, and secure checkout without paying for heavyweight SaaS.",
    solution:
      "Built a complete e-commerce platform with product management, cart operations, user authentication, order processing, and a fully responsive storefront.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    features: [
      "Product catalogue with category filters and search",
      "Shopping cart with quantity management",
      "User authentication and protected routes",
      "Admin dashboard for product and order management",
      "Fully responsive mobile-first design",
    ],
    github: "https://github.com/Shubham007ux/e-commerce",
    live: "https://nexcarts.netlify.app",
    stars: 5,
    language: "JavaScript",
  },
];

export const education = {
  degree: "BCA (Full Stack Development)",
  institution: "Dev Bhoomi Uttarakhand University",
  period: "2023 – 2026",
  location: "Dehradun, India",
  coursework: [
    "Data Structures",
    "Database Management System",
    "Operating System",
    "Computer Networks",
    "Software Engineering",
    "Web Development",
    "Full Stack Development",
    "Object-Oriented Programming",
  ],
};
