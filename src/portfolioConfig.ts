export const portfolioConfig = {
  // Personal Info
  name: "NAREN E",
  profileImage: "/images/profile.jpg",
  title: "AI Engineer | Generative AI Developer",
  tagline: "Building Intelligent Systems with Generative AI",
  email: "mailtonaren1008@gmail.com",
  linkedin: "https://linkedin.com/in/narenezhilarasu1008",

  // EDITABLE PLACEHOLDER VARIABLES (as requested)
  github: "https://github.com/naren-1008",
  resumeUrl: "https://drive.google.com/file/d/1YwwgRXkkeBHk1AZAGoBNLvpSVqa0zXAT/view",

  // Skills Categories (derived from Resume)
  skills: {
    aiGenAi: [
      { name: "LLMs", category: "AI/GenAI" },
      { name: "RAG", category: "AI/GenAI" },
      { name: "Prompt Engineering", category: "AI/GenAI" },
      { name: "Ollama", category: "AI/GenAI" },
      { name: "Generative AI", category: "AI/GenAI" }
    ],
    aiFrameworks: [
      { name: "LangChain", category: "Frameworks" },
      { name: "Google Gemini", category: "Frameworks" }
    ],
    development: [
      { name: "React.js", category: "Development" },
      { name: "JavaScript", category: "Development" },
      { name: "HTML", category: "Development" },
      { name: "CSS", category: "Development" }
    ],
    databases: [
      { name: "MongoDB", category: "Databases" },
      { name: "SQL", category: "Databases" }
    ],
    programming: [
      { name: "Java", category: "Programming" },
      { name: "Python", category: "Programming" }
    ],
    tools: [
      { name: "Git", category: "Tools" },
      { name: "GitHub", category: "Tools" }
    ]
  },

  // AI Tools I Use & Explore
  aiTools: [
    { name: "Google Gemini", desc: "Multimodal LLM API integration.", category: "LLM API" },
    { name: "Ollama", desc: "Local LLM runner for custom offline models.", category: "Local LLM" },
    { name: "LangChain", desc: "Chain-based orchestration framework for LLMs.", category: "Orchestration" },
    { name: "ChatGPT", desc: "Prompt engineering, planning and code design.", category: "General Assistant" },
    { name: "GitHub Copilot", desc: "Real-time AI pair programmer and refactor tool.", category: "Dev Tool" },
    { name: "Claude", desc: "Advanced technical writing and complex reasoning.", category: "General Assistant" },
    { name: "Cursor", desc: "AI-first IDE for context-driven coding.", category: "Editor" },
    { name: "Antigravity", desc: "Google Deepmind's agentic coding assistant.", category: "Agentic AI" }
  ],

  // Projects (fully aligned with Resume details)
  projects: [
    {
      id: "placement-system",
      title: "Generative AI-Powered Intelligent Placement and Career Recommendation System",
      label: "FINAL-YEAR PROJECT • 2026",
      shortDesc: "A Generative AI-powered career recommendation system that uses LLMs, RAG and LangChain to provide intelligent and personalized career recommendations.",
      longDesc: "Based on the CareerBERT research paper (Rosenberger et al., Elsevier 2025), this system retrieves and maps student profiles to matching placement paths. Built end-to-end on a React.js, Node.js/Express.js, and PostgreSQL stack with automated RAG pipelines using LangChain and Ollama local models.",
      tech: ["LLMs", "RAG", "LangChain", "Ollama", "CareerBERT", "React.js", "Node.js", "Express.js", "PostgreSQL"],
      project: "On Process"
      //githubUrl: "https://github.com/naren-1008", // Editable Variable
      //liveUrl: "PROJECT_LIVE_URL_HERE"       // Editable Variable
    },
    {
      id: "mock-interview",
      title: "AI Mock Interview Platform",
      label: "INTERNSHIP PROJECT",
      shortDesc: "An AI-powered mock interview platform with customizable interview simulations, voice feedback and real-time analytics.",
      longDesc: "Developed during internship at SS Information Systems Pvt Ltd. Built a full-stack platform using React (TypeScript), Google Gemini AI, Firebase, and Clerk for customizable AI-driven interview simulations with voice feedback and real-time performance analytics.",
      tech: ["React", "TypeScript", "Google Gemini AI", "Firebase", "Clerk"],
      githubUrl: "https://github.com/praveen308011/Ai_QU_interview_platform", // Editable Variable
      //liveUrl: "PROJECT_LIVE_URL_HERE"       // Editable Variable
    },
    {
      id: "curatrack",
      title: "CuraTrack",
      subtitle: "Digitalized Platform for Medical Records",
      label: "FINAL YEAR PROJECT • 2026",
      shortDesc: "A full-stack platform for secure storage, retrieval and sharing of digital medical records.",
      longDesc: "Designed and built to secure patient records. Enables structured record management, role-based access control (RBAC) between patients, doctors and healthcare providers, with a hybrid SQL/MongoDB backend for robust transaction logging and patient database schema.",
      tech: ["React", "MongoDB", "SQL/MongoDB", "Role-Based Access"],
      githubUrl: "https://github.com/naren-1008", // Editable Variable
      //liveUrl: "PROJECT_LIVE_URL_HERE"       // Editable Variable
    }
  ],

  // Mini Projects at the bottom
  miniProjects: [
    { name: "Student Academic Manager", tech: "MongoDB" },
    { name: "Library Management System", tech: "SQL" }
  ],

  // Club Activities (fully aligned with Resume details)
  clubs: [
    {
      name: "INSTITUTION'S INNOVATION COUNCIL — IIC",
      role: "Secretary",
      desc: "Coordinated club activities and innovation initiatives while planning and running college-level technical events in front of large student audiences.",
      photos: [
        "/images/club/Thulir 1.O.PNG",
        "/images/club/Think with AI.PNG",
        "/images/club/Ezhu.PNG",
        "/images/club/Startup Frames.PNG",
        "/images/club/Thulir 2.O.PNG"
      ]
    },
    {
      name: "ELITE CLUB",
      role: "Member",
      desc: "Participated in organizing and coordinating college-level events.",
      photos: [
        "/images/club/elite-1.jpg",
        "/images/club/elite-2.jpg"
      ]
    }
  ],

  // centralized array for all club photos in order, for the 3D gallery
  clubPhotos: [
    { path: "/images/club/Thulir 1.O.PNG", caption: "Thulir 1.O Investiture Ceremony 2025", club: "IIC" },
    { path: "/images/club/Think with AI.PNG", caption: "Think with AI - Asking right questions- 2025", club: "IIC" },
    { path: "/images/club/Ezhu.PNG", caption: "Ezhu - National Youth Day -2026", club: "IIC" },
    { path: "/images/club/Startup Frames.PNG", caption: "Startup Frames - Turning edits into AI - 2026", club: "IIC" },
    { path: "/images/club/Thulir 2.O.PNG", caption: "Thulir 2.O Investiture Ceremony 2026", club: "IIC" }
  ]
};
