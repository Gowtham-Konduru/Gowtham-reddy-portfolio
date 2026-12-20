/**
 * Gowtham Reddy — Portfolio Data (Single Source of Truth)
 * Easy to maintain: add new projects, skills, internships, or achievements here.
 * All data below is verified from the existing portfolio and resume PDF.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Gowtham Reddy",
    fullName: "Konduru Gowtham Reddy",
    initials: "GR",
    title: "Full Stack Developer | Aspiring AI Engineer",
    heroRoles: [
      "Full Stack Developer",
      "Aspiring AI Engineer",
      "CS (AI) Student · 2027",
      "Web Application Builder"
    ],
    headline: "Building Digital Experiences Through Code.",
    heroIntro:
      "Computer Science Engineering student specializing in Artificial Intelligence. Passionate about building modern websites, full-stack applications, and intelligent software solutions.",
    location: "Tirupati, Andhra Pradesh, India",
    email: "kondurugowtham49@gmail.com",
    phone: "+91 8179034518",
    phoneHref: "tel:+918179034518",
    resumeUrl: "KONDURU_GOWTHAM resume.pdf",
    profileImage: "profil.jpeg",
    socials: {
      linkedin: "https://www.linkedin.com/in/gowtham-konduru-b50b9a32a/",
      github: "https://github.com/Gowtham2900-sai"
    },
    quickFacts: [
      { value: "2027", label: "B.Tech Graduation" },
      { value: "2", label: "Industry Internships" },
      { value: "6", label: "Verified Projects" },
      { value: "10.0", label: "SSC CGPA" }
    ]
  },

  skills: [
    // Frontend
    {
      name: "HTML5",
      category: "Frontend",
      icon: "code-2",
      accent: "emerald",
      detail: "Semantic markup, accessibility, SEO-friendly structures"
    },
    {
      name: "CSS3",
      category: "Frontend",
      icon: "palette",
      accent: "cyan",
      detail: "Responsive layouts, Flexbox, Grid, modern animations"
    },
    {
      name: "JavaScript",
      category: "Frontend",
      icon: "braces",
      accent: "purple",
      detail: "DOM manipulation, ES6+, async workflows, interactivity"
    },
    {
      name: "React.js",
      category: "Frontend",
      icon: "atom",
      accent: "cyan",
      detail: "Component-based UIs, reusable state-driven interfaces"
    },
    // Programming
    {
      name: "Python",
      category: "Programming",
      icon: "terminal",
      accent: "emerald",
      detail: "Scripting, data preprocessing, ML & NLP workflows"
    },
    {
      name: "Java",
      category: "Programming",
      icon: "coffee",
      accent: "purple",
      detail: "Object-oriented programming, Oracle Certified Professional"
    },
    // Database
    {
      name: "SQL",
      category: "Database",
      icon: "database",
      accent: "cyan",
      detail: "Relational queries, joins, schema design, DBMS concepts"
    },
    {
      name: "MySQL",
      category: "Database",
      icon: "server",
      accent: "emerald",
      detail: "Structured storage, data modeling, backend persistence"
    },
    // Core & Tools
    {
      name: "Data Structures",
      category: "Core & Tools",
      icon: "git-fork",
      accent: "purple",
      detail: "Core algorithmic thinking and problem-solving fundamentals"
    },
    {
      name: "DBMS & OOP",
      category: "Core & Tools",
      icon: "layers",
      accent: "cyan",
      detail: "Database principles and modular object-oriented design"
    },
    {
      name: "Git & GitHub",
      category: "Core & Tools",
      icon: "git-branch",
      accent: "emerald",
      detail: "Version control, collaborative workflows, cloud deployments"
    },
    {
      name: "TensorFlow & Scikit-learn",
      category: "Core & Tools",
      icon: "cpu",
      accent: "purple",
      detail: "ML model training and NLP experimentation from AI internship"
    },
    {
      name: "SDLC & Agile",
      category: "Core & Tools",
      icon: "workflow",
      accent: "cyan",
      detail: "Structured development lifecycle and team collaboration"
    }
  ],

  internships: [
    {
      company: "Ensar Solutions Pvt. Ltd.",
      role: "Web Development Intern",
      duration: "Aug 2025 – Nov 2025 · 4 Months",
      location: "Hyderabad, India",
      project: "Full-Stack E-Commerce Application",
      summary:
        "Worked on frontend development and contributed to building a sample e-commerce application, focusing on responsive pages, improved UI layouts, and seamless usability.",
      highlights: [
        "Developed responsive web pages using HTML, CSS, and modern layout techniques.",
        "Improved UI layout and styling across multiple website pages.",
        "Collaborated with the development team to enhance website design and usability."
      ],
      tags: ["HTML5", "CSS3", "JavaScript", "React.js", "UI/UX"]
    },
    {
      company: "Corizo Edutech Pvt. Ltd.",
      role: "AI Intern",
      duration: "Aug 2025 – Oct 2025",
      location: "Bengaluru, India",
      project: "Cardiovascular Prediction System",
      summary:
        "Worked on an AI-based cardiovascular prediction project using Python, applying machine learning and NLP workflows to solve real-world problems.",
      highlights: [
        "Developed and implemented AI/ML models in Python for prediction tasks.",
        "Worked with Natural Language Processing (NLP) techniques for text analysis.",
        "Assisted in building and training ML models using TensorFlow and Scikit-learn."
      ],
      tags: ["Python", "AI / ML", "NLP", "TensorFlow", "Scikit-learn"]
    }
  ],

  projects: [
    {
      id: "moneyloop",
      title: "LefiBot MoneyLoop",
      subtitle: "AI Budget Analysis with Context-Aware RAG System",
      category: "AI / ML",
      badge: "Featured",
      theme: "emerald",
      icon: "wallet",
      shortDescription:
        "Personal finance application for analyzing income, expenses, budgets, savings, and financial habits with contextual insights.",
      fullDescription:
        "LefiBot MoneyLoop is a personal finance management and analysis application designed to help users track cash flow, categorize spending, manage monthly budgets, and gain structured, context-aware insights into their financial habits.",
      features: [
        "Interactive financial dashboard summarizing income, expenses, and net savings",
        "Expense tracking and budget category management",
        "Savings trend analysis and habit breakdowns",
        "Context-aware RAG architecture concept for personalized financial insights"
      ],
      tech: ["Python", "RAG Concept", "JavaScript", "HTML/CSS", "Dashboard UI"],
      metrics: ["Income & Expense Flow", "Budget Tracking", "Contextual Insights"],
      githubUrl: "https://github.com/Gowtham2900-sai",
      demoUrl: null,
      repoNote: "View profile repositories on GitHub"
    },
    {
      id: "smart-honeypot",
      title: "Smart Honeypot",
      subtitle: "Real-Time Cyber Threat Intelligence",
      category: "Cybersecurity",
      badge: "Featured",
      theme: "cyan",
      icon: "shield-alert",
      shortDescription:
        "Cybersecurity project designed to monitor suspicious activities and visualize potential cyber threats in real time.",
      fullDescription:
        "Smart Honeypot is a defensive security monitoring project built to observe unauthorized probing, capture suspicious activity patterns, and present attack intelligence through clear security analytics dashboards.",
      features: [
        "Real-time suspicious activity monitoring",
        "Attack pattern visualization and event logs",
        "Security analytics overview for threat assessment",
        "Structured incident review workflow"
      ],
      tech: ["Python", "Security Analytics", "JavaScript", "Dashboard UI"],
      metrics: ["Threat Monitoring", "Attack Visualization", "Event Logs"],
      githubUrl: "https://github.com/Gowtham2900-sai",
      demoUrl: null,
      repoNote: "View profile repositories on GitHub"
    },
    {
      id: "ecommerce",
      title: "Full-Stack E-Commerce App",
      subtitle: "Responsive Online Shopping Application",
      category: "Full Stack",
      badge: "Internship",
      theme: "purple",
      icon: "shopping-bag",
      shortDescription:
        "Responsive online shopping application featuring product listings, shopping cart management, and a smooth checkout workflow.",
      fullDescription:
        "Built during my Web Development Internship at Ensar Solutions, this responsive e-commerce application provides an intuitive shopping experience from browsing products to managing cart items and completing checkout.",
      features: [
        "Responsive product catalog and category browsing",
        "Interactive shopping cart with quantity updates",
        "Streamlined checkout workflow UI",
        "Clean mobile-first design across devices"
      ],
      tech: ["HTML5", "CSS3", "JavaScript", "React.js"],
      metrics: ["Product Browsing", "Shopping Cart", "Checkout Flow"],
      githubUrl: "https://github.com/Gowtham2900-sai",
      demoUrl: null,
      repoNote: "View profile repositories on GitHub"
    },
    {
      id: "cardiovascular",
      title: "Cardiovascular Prediction System",
      subtitle: "AI Risk Prediction Internship Project",
      category: "AI / ML",
      badge: "Internship",
      theme: "emerald",
      icon: "heart-pulse",
      shortDescription:
        "AI internship project at Corizo Edutech focused on predicting cardiovascular risk using Python and machine learning models.",
      fullDescription:
        "Developed during my Artificial Intelligence Internship at Corizo Edutech, this project applies data preprocessing and machine learning classification pipelines in Python to evaluate cardiovascular health indicators and predict risk.",
      features: [
        "Data cleaning and preprocessing pipeline in Python",
        "Machine learning model training and evaluation",
        "Risk classification workflow built with Scikit-learn & TensorFlow",
        "Clear analytical output for prediction review"
      ],
      tech: ["Python", "Scikit-learn", "TensorFlow", "Machine Learning"],
      metrics: ["Risk Classification", "Data Pipeline", "ML Evaluation"],
      githubUrl: "https://github.com/Gowtham2900-sai",
      demoUrl: null,
      repoNote: "View profile repositories on GitHub"
    },
    {
      id: "genai-chatbot",
      title: "Gen-AI Chatbot",
      subtitle: "Context-Aware Conversational NLP Project",
      category: "AI / ML",
      badge: "Resume Project",
      theme: "purple",
      icon: "message-square-code",
      shortDescription:
        "Conversational NLP project exploring transformer architectures and domain-specific fine-tuning for context-aware responses.",
      fullDescription:
        "A research and implementation project documented in my resume focused on studying NLP architectures, preparing domain-specific datasets, and building preprocessing pipelines for conversational AI models.",
      features: [
        "Researched transformer-based NLP architectures and fine-tuning strategies",
        "Built text cleaning, tokenization, and dataset augmentation pipelines",
        "Focused on response coherence and domain relevance"
      ],
      tech: ["Python", "NLP", "Deep Learning", "Transformers"],
      metrics: ["NLP Pipeline", "Tokenization", "Domain Tuning"],
      githubUrl: "https://github.com/Gowtham2900-sai",
      demoUrl: null,
      repoNote: "View profile repositories on GitHub"
    },
    {
      id: "language-translator",
      title: "LSTM vs RNN Translator",
      subtitle: "Comparative Neural Language Translation Study",
      category: "AI / ML",
      badge: "Resume Project",
      theme: "cyan",
      icon: "languages",
      shortDescription:
        "Comparative study implementing LSTM and RNN algorithms to evaluate and compare language translation accuracy.",
      fullDescription:
        "Implemented both Long Short-Term Memory (LSTM) and Recurrent Neural Network (RNN) sequence models to analyze translation performance and understand how gated memory improves accuracy on sequential language tasks.",
      features: [
        "Implemented LSTM and RNN sequence models for translation",
        "Compared accuracy differences across both architectures",
        "Evaluated sequence-to-sequence behavior for text tasks"
      ],
      tech: ["Python", "LSTM", "RNN", "Deep Learning"],
      metrics: ["Model Comparison", "Sequence Modeling", "Accuracy Analysis"],
      githubUrl: "https://github.com/Gowtham2900-sai",
      demoUrl: null,
      repoNote: "View profile repositories on GitHub"
    }
  ],

  education: [
    {
      period: "2023 – 2027",
      degree: "B.Tech — Computer Science Engineering (AI)",
      institution: "Saveetha School of Engineering, Chennai",
      score: "CGPA: 8.1",
      highlights: "Specializing in Artificial Intelligence, full-stack web development, DBMS, and software engineering fundamentals."
    },
    {
      period: "2021 – 2023",
      degree: "Intermediate (12th)",
      institution: "Narayana Junior College, Nellore",
      score: "CGPA: 8.87",
      highlights: "Strong academic foundation in Mathematics, Physics, and analytical problem-solving."
    },
    {
      period: "2020 – 2021",
      degree: "SSC (10th)",
      institution: "Sri Chaitanya School, Nellore",
      score: "CGPA: 10.0",
      highlights: "Achieved a perfect 10.0 CGPA in Secondary School Certificate examinations."
    }
  ],

  achievements: [
    {
      category: "Certification",
      title: "Oracle Certified Professional — Java",
      issuer: "Oracle",
      icon: "award",
      accent: "purple",
      description: "Verified certification demonstrating proficiency in Java programming and object-oriented concepts."
    },
    {
      category: "Certification",
      title: "NPTEL Certification in IoT",
      issuer: "National Programme on Technology Enhanced Learning",
      icon: "radio",
      accent: "cyan",
      description: "Completed coursework and certification covering Internet of Things architecture and applications."
    },
    {
      category: "Certification",
      title: "Database Management System (SQL)",
      issuer: "Verified Certification",
      icon: "database",
      accent: "emerald",
      description: "Certification in relational database management, SQL querying, and data modeling fundamentals."
    },
    {
      category: "Technical Activity",
      title: "AI For All — AI Appreciation Certificate",
      issuer: "Intel",
      icon: "sparkles",
      accent: "cyan",
      description: "Completed the AI For All program and earned the AI Appreciation Certificate from Intel."
    },
    {
      category: "Technical Activity",
      title: "IoT Workshop — Jarvis'25 Symposium",
      issuer: "Chennai Institute of Technology",
      icon: "cpu",
      accent: "emerald",
      description: "Participated in the hands-on IoT Workshop at Jarvis'25 National Technical Symposium."
    },
    {
      category: "Internship Certificate",
      title: "Web Development & AI Internships",
      issuer: "Ensar Solutions & Corizo Edutech",
      icon: "briefcase",
      accent: "purple",
      description: "Certified as Web Development Intern (Ensar Solutions) and Artificial Intelligence Intern (Corizo Edutech)."
    }
  ]
};
