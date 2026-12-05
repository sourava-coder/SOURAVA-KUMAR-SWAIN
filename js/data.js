// Edit this file to update the public portfolio. Keep the existing section names.
window.PORTFOLIO_CONTENT = {
  brand: {
    name: "Sourava Kumar Swain",
    fullName: "Sourava Kumar Swain",
    role: "Full-Stack Developer",
    greeting: "Hello, I'm",
    availability: "Open to Opportunities",
    heroDescription:
      "I build modern digital experiences and interactive web applications using creative design and modern technologies.",
    floatingCardTitle: "Building Something Great",
    floatingQuote: "Dream Bigger, Code Better.",
    portraitLightSrc: "/images/hero-light.jpeg",
    portraitDarkSrc: "/images/hero-dark.jpeg",
    portraitAlt: "Portrait of Sourava Kumar Swain",
    resumeUrl:
      "https://xqnipptazwqvzugfcwgg.supabase.co/storage/v1/object/public/portfolio/resume/eb54dc4efb234450bc5c558f306f7a751493f89d9fea2ac6baf26886a64b5705.pdf",
  },
  navItems: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "education", label: "Education" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ],
  heroTechIcons: [
    { id: "react", name: "React" },
    { id: "javascript", name: "JavaScript" },
    { id: "nodejs", name: "Node.js" },
    { id: "python", name: "Python" },
    { id: "java", name: "Java" },
    { id: "github", name: "GitHub" },
  ],
  about: {
    heading: "Beyond the Code",
    lead:
      "I'm Sourava Kumar Swain, a Computer Science and Engineering student passionate about full-stack development, modern web technologies and creative digital experiences.",
    pillars: [
      {
        label: "Developer Journey",
        title: "From Curiosity to Full-Stack Craft",
        content:
          "Started by experimenting with interactive web layouts and core programming in C, Java, and Python, then evolved into designing complete end-to-end applications with React, Node.js, FastAPI, and modern databases.",
      },
      {
        label: "Academic Foundation",
        title: "Computer Science & Engineering",
        content:
          "Pursuing B.Tech in Computer Science and Engineering at Bhubaneswar Engineering College, combining software engineering fundamentals with hands-on product building.",
      },
      {
        label: "Development Interests",
        title: "Interactive Web & Practical Systems",
        content:
          "Focused on sculptural UI engineering, real-time web interactions, computer-vision browser experiences, and utility-driven applications built for everyday usability.",
      },
      {
        label: "Career Goals",
        title: "Shipping High-Impact Digital Products",
        content:
          "Aiming to collaborate with forward-thinking engineering teams and build scalable full-stack software where clean architecture meets memorable user experience.",
      },
    ],
  },
  projects: [
    {
      id: "campuslink",
      title: "CAMPUSLINK",
      category: "AI",
      description:
        "An AI-powered campus assistant that helps students discover events, clubs, notices, resources, and opportunities across their college. It answers from verified campus data using AI and tool calls, and keeps essential information accessible even when connectivity is limited.",
      techStack: ["Supabase", "JSON", "TypeScript", "JSX"],
      liveUrl: "https://campuslink-3-0.vercel.app",
      githubUrl: "https://github.com/sourava-coder/CAMPUSLINK-3.0",
      image: "/images/projects/campuslink.png",
      previewTheme: "gallery",
    },
    {
      id: "portfolio-website",
      title: "Portfolio Website",
      category: "Web",
      description:
        "Sourava Kumar Swain’s portfolio showcases his work as a Full-Stack Developer and AI Engineer, including projects, skills, experience, education, and contact information in a mobile-friendly design.",
      techStack: ["HTML", "JavaScript", "CSS"],
      liveUrl: "https://sourava-portfolio-new.vercel.app",
      githubUrl: "https://github.com/sourava-coder/SOURAVA-PORTFOLIO-NEW",
      image: "/images/projects/portfolio.png",
      previewTheme: "gallery",
    },
    {
      id: "gully-cricket",
      title: "Gully Cricket",
      category: "Web",
      description:
        "A retro, synthwave-flavoured music player styled like an old-school desi street cricket field, with YouTube and YouTube Music playlist support.",
      techStack: ["HTML", "JSON", "React", "Render"],
      liveUrl: "https://gully-cricket-play.vercel.app/",
      githubUrl: "https://github.com/sourava-coder/GULLY-CRICKET",
      image: "/images/projects/gullycricket.png",
      previewTheme: "gallery",
    },
    {
      id: "scientific-calculator",
      title: "Scientific Calculator",
      category: "App",
      description:
        "A simple yet powerful scientific calculator with a clean, intuitive interface.",
      techStack: ["HTML", "CSS", "JavaScript"],
      liveUrl: "https://scientific-calculator-new2.vercel.app",
      githubUrl: "https://github.com/sourava-coder/Scientific-calculator",
      image: "/images/projects/scientificcalculator.png",
      previewTheme: "periodic",
    },
    {
      id: "durga-mata-sketch",
      title: "Durga Mata Sketch",
      category: "Sketch",
      description: "A Durga Puja sketch created with Python.",
      techStack: ["Python", "Git"],
      liveUrl: "https://github.com/sourava-coder/DURGA-MATA-SCETCH",
      githubUrl: "https://github.com/sourava-coder/DURGA-MATA-SCETCH",
      image: "/images/projects/",
      previewTheme: "gallery",
    },
    {
      id: "UdhaarDesk",
      title: "UdhaarDesk",
      category: "App",
      description: "UdhaarDesk is a smart digital credit management application designed to simplify the traditional udhaar (khata) system for small businesses and shopkeepers. It allows users to manage customer records, track credit transactions, monitor pending payments, and maintain payment history in one place. With a clean, user-friendly interface and organized digital record keeping, UdhaarDesk helps businesses manage their daily financial activities more efficiently while reducing manual bookkeeping.",
      techStack: ["Python", "Git"],
      liveUrl: "https://udhaardesk.runs-on.dev/",
      githubUrl: "https://github.com/sourava-coder/UDHAAR-DESK-APP-DOWNLOAD-WEBSITE",
      image: "/images/projects/udhaardesk.png",
      previewTheme: "gallery",
    },
  ],
  skillCategories: [
    {
      id: "programming",
      title: "Programming",
      subtitle: "Core languages for algorithms, systems & application logic",
      items: ["C", "Java", "Python", "JavaScript"],
    },
    {
      id: "frontend",
      title: "Frontend",
      subtitle: "Modern interfaces, styling systems & interactive components",
      items: ["HTML", "CSS", "React"],
    },
    {
      id: "backend",
      title: "Backend",
      subtitle: "RESTful services, server runtimes & API engineering",
      items: ["Node.js", "Express.js", "FastAPI"],
    },
    {
      id: "database",
      title: "Database",
      subtitle: "Relational, document & real-time cloud data stores",
      items: ["MongoDB", "MySQL", "Supabase", "Firebase"],
    },
    {
      id: "tools",
      title: "Tools",
      subtitle: "Development environments, version control & UI design",
      items: ["VS Code", "Git", "GitHub", "Android Studio", "Figma"],
    },
  ],
  education: [
    {
      id: "btech-cse",
      period: "2026 – 2030",
      title: "B.Tech in Computer Science and Engineering",
      institution: "Bhubaneswar Engineering College",
      location: "Bhubaneswar, India",
      description:
        "Studying core computer science fundamentals, data structures, algorithms, software engineering, and full-stack web architecture.",
      type: "degree",
    },
    {
      id: "higher-secondary",
      period: "2024 – 2026",
      title: "Higher Secondary Education (Science — CHSE)",
      institution: "UNOPOS Higher Secondary School of Science",
      location: "Odisha, India",
      description:
        "Completed senior secondary studies in Science with a strong focus on mathematics, analytical reasoning, and foundational computing.",
      type: "school",
    },
    {
      id: "quizoff-2026",
      period: "2026",
      title: "QuizOff 2026 — India's Biggest AI Quiz Competition",
      institution: "Team Unstop",
      description:
        "Certification earned for participating in national-level AI technology and problem-solving competition.",
      type: "certification",
    },
  ],
  achievements: [
    {
      id: "fullstack-builds",
      period: "2025 – Present",
      category: "Development",
      title: "Full-Stack Product & Interactive Web Engineering",
      organization: "Independent Projects",
      description:
        "Designed, built, and deployed end-to-end applications including UdhaarDesk, Mobile Gallery, and interactive browser experiences using React, TypeScript, Node.js, and FastAPI.",
      link: "https://github.com/sourava-coder",
    },
    {
      id: "interactive-web-lab",
      period: "2025 – 2026",
      category: "Projects",
      title: "Creative Web & Computer Vision Experiments",
      organization: "Netlify & Vercel Deployments",
      description:
        "Shipped interactive browser projects such as Webcam Hand Control Puzzle, Periodic Table Animation, and Tower Blocker focusing on fluid motion and tactile UX.",
      link: "https://webcam-handcontrol-puzzle.netlify.app",
    },
    {
      id: "quizoff-cert",
      period: "2026",
      category: "Certification",
      title: "QuizOff 2026 — India's Biggest AI Quiz Competition",
      organization: "Team Unstop",
      description:
        "Recognized participant in AI concepts, modern tooling, and applied reasoning assessment.",
    },
  ],
  contact: {
    heading: "Let's Create Something Great",
    email: "souravkumarswain3333@gmail.com",
    location: "Bhubaneswar, India",
    socials: [
      {
        id: "linkedin",
        label: "LinkedIn",
        url: "https://linkedin.com/souravakumarswain/",
        handle: "/in/souravakumarswain",
      },
      {
        id: "github",
        label: "GitHub",
        url: "https://github.com/sourava-coder",
        handle: "@sourava-coder",
      },
      {
        id: "instagram",
        label: "Instagram",
        url: "https://instagram.com/souravacodez",
        handle: "@souravacodez",
      },
    ],
  },
};
