import moon from "../assets/projects/moon.webp";
import eventra from "../assets/projects/eventra.webp";
import quickDine from "../assets/projects/quickdine.webp";
import skillPath from "../assets/projects/skillpath.webp";
import spendWise from "../assets/projects/project2.webp";
import driveora from "../assets/projects/driveora.webp";
import tomato from "../assets/projects/tomato.webp";
import drive from "../assets/projects/drive.webp";
import skyOsci from "../assets/projects/skyosci.webp";

export const HERO_CONTENT = `Building scalable web applications and high-availability production systems. Experienced across React, Next.js, TypeScript, Node.js, REST APIs, CI/CD, AWS, observability, and automation in fintech and enterprise environments.`;

export const ABOUT_TEXT = `
I am a Full-Stack Software Engineer and Production Systems / SRE Professional with 5+ years of experience building responsive web applications and maintaining business-critical enterprise systems. Currently, I am pursuing an M.S. in Computer Science at Northeastern University in Vancouver.

My engineering background bridges frontend architecture—focusing on React, Next.js, TypeScript, component-driven design, REST API integration, and Lighthouse performance optimization—with deep production reliability expertise. I have managed platforms supporting over 3 million active users at 99.9% uptime while automating operational workflows that saved 15+ hours per week.

This dual-track perspective allows me to build intuitive, maintainable interfaces while ensuring systems are deployed smoothly, monitored in real time using tools like Dynatrace and Grafana, and engineered for long-term operational resilience.

I thrive in collaborative environments where I can work alongside cross-functional teams to solve practical engineering challenges, streamline deployment pipelines, and deliver high-impact software.
`;

export const EXPERIENCES = [
  {
    year: "Jul 2026 – Present",
    role: "Systems Engineer (Part-time)",
    company: "Great River",
    location: "Vancouver / BC, Canada",
    description: [
      "Executed enterprise hardware and computer system deployment contracts across Acera Insurance, British Columbia business facilities, ensuring technical staging compliance and asset configuration integrity.",
      "Completed on-site infrastructure and hardware distribution tasks for a TELUS AI data-center assignment in Kamloops, maintaining strict operational security and asset management standards.",
    ],
    technologies: [
      "Hardware Deployment",
      "Asset Configuration",
      "Infrastructure Staging",
      "Enterprise Support",
    ],
  },

  {
    year: "Jul 2025 – Present",
    role: "Full-Stack Engineer (Volunteer / Part-time)",
    company: "Skill4Skill",
    location: "Remote, Canada",
    description: [
      "Architect and deliver responsive, production-ready web applications using Next.js, React, Node.js, and TypeScript, establishing scalable, modular frontend architectures.",
      "Engineered 50+ reusable, accessible React components and integrated 20+ REST APIs, significantly accelerating feature release velocity and reducing UI technical debt.",
      "Configured and optimized automated CI/CD deployment pipelines using GitHub Actions and Jenkins, improving deployment reliability and zero-downtime release workflows.",
      "Enforced strict code quality standards, type safety, and linting rules across Git-based team workflows using ESLint, Prettier, and comprehensive peer code reviews.",
      "Refactored legacy monolithic UI code into modular, component-driven architecture, reducing client-side bundle sizes and enhancing page loading performance.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Tailwind CSS",
      "REST APIs",
      "GitHub Actions",
      "Jenkins",
      "ESLint",
      "Prettier",
    ],
  },

  {
    year: "Jun 2022 – Jul 2025",
    role: "Software Engineer (Production Systems) / Unit Head",
    company: "Guaranty Trust (GTCO)",
    location: "Victoria Island, Lagos, Nigeria (Hybrid)",
    description: [
      "Directed the stability, operational reliability, and performance monitoring of core digital banking applications supporting 3M+ active users, consistently achieving 99.9% platform availability SLAs.",
      "Spearheaded root-cause analysis (RCA) for critical P1/P2 production incidents, collaborating directly with engineering teams to deploy permanent application-level code fixes and structural process updates.",
      "Authored custom Python and PowerShell automation scripts that eliminated manual routine operational tasks, saving over 15 hours of engineering effort per week.",
      "Built real-time Dynatrace and Grafana dashboards, custom alerts, and telemetry pathways that improved production visibility, reduced MTTD (Mean Time to Detect), and accelerated incident recovery.",
      "Oversaw production deployment validation, release engineering readiness, and post-deployment monitoring across mission-critical banking environments.",
      "Mentored and led a team of junior engineers on production support protocols, structured log auditing, terminal-first troubleshooting, and incident response workflows.",
    ],
    technologies: [
      "Python",
      "PowerShell",
      "Oracle SQL",
      "REST APIs",
      "Dynatrace",
      "Grafana",
      "AWS",
      "Incident Management",
      "Root Cause Analysis (RCA)",
    ],
  },

  {
    year: "Feb 2023 – Jun 2025",
    role: "Frontend Developer / Technical Trainer (Part-time)",
    company: "Findworka",
    location: "Lagos, Nigeria (Hybrid)",
    description: [
      "Developed and maintained responsive customer-facing web applications using React and TypeScript, translating product specs into data-driven UI components.",
      "Streamlined frontend execution using code splitting, lazy loading, asset compression, and state management refactoring, boosting overall Lighthouse performance scores.",
      "Integrated React frontends with Node.js, Express.js, and MongoDB backends, contributing across the entire feature lifecycle from database query to UI rendering.",
      "Co-developed and delivered structured web development curricula covering HTML, CSS, JavaScript, and React in partnership with Senator Abiru Innovation Lab (SAIL) and Supporting Women In Tech (SWIT).",
      "Provided weekly live technical instruction via Zoom and managed continuous developer support via Slack, mentoring students on state management, API integration, and debugging.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "Lighthouse Optimization",
      "State Management",
    ],
  },

  {
    year: "Aug 2020 – Jun 2022",
    role: "Solution Engineer / RPA Developer",
    company: "dipoleDIAMOND",
    location: "Lagos State, Nigeria (Remote)",
    description: [
      "Designed and deployed enterprise process automation solutions using UiPath, Power Automate, ProcessMaker, and Python for corporate clients including First Bank of Nigeria and Deloitte Nigeria, cutting manual processing work by 40%.",
      "Diagnosed workflow and automation runtime failures, engineering resilient exception-handling logic, automated retry mechanisms, and system log auditing to ensure high reliability.",
      "Optimized complex Oracle SQL queries, indexing, and backend procedures, improving automated data pipeline execution speeds.",
      "Developed custom Python and PowerShell deployment validation scripts to verify release quality and post-deployment service health.",
    ],
    technologies: [
      "UiPath",
      "Power Automate",
      "ProcessMaker",
      "Python",
      "PowerShell",
      "Oracle SQL",
      "REST APIs",
    ],
  },

  {
    year: "Feb 2019 – Jul 2020",
    role: "IT Support Engineer, IT Service Monitoring Unit",
    company: "UBA Group",
    location: "Lagos State, Nigeria (Hybrid)",
    description: [
      "Monitored enterprise banking IT infrastructure, server nodes, and network service health, proactively identifying degradation before end-user service impact.",
      "Performed first-line technical incident triage across core infrastructure, partnering with specialized network and systems teams to restore service and minimize operational downtime.",
      "Logged and audited comprehensive incident records, contributing data-driven insights to post-incident reviews and monthly operational reporting.",
    ],
    technologies: [
      "IT Infrastructure",
      "Service Monitoring",
      "Incident Triage",
      "Log Auditing",
      "System Availability",
    ],
  },
];

export const PROJECTS = [
  {
    id: 1,
    slug: "driveora",
    title: "Driveora — Full-Stack Car Rental & Booking Platform",
    category: "Full-Stack · Mobility Technology",
    role: "Full-Stack Developer",
    status: "Featured",
    featured: true,
    image: driveora,
    description:
      "Designed and built a full-stack car rental and booking platform independently, owning the application architecture, frontend experience, backend services, API integration, authentication, booking workflows, and deployment.",

    highlights: [
      "Designed the full-stack architecture across React, Express.js, REST APIs, and MongoDB, structuring reusable components, routes, services, and data flows for maintainable development.",
      "Engineered the vehicle discovery and booking workflow with dynamic data, filtering, form validation, authentication, and booking availability logic to support reliable end-to-end reservations.",
      "Implemented client-server integration, state management, loading and error handling, and backend business logic, then independently debugged, tested, and deployed the application to production.",
    ],

    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "REST APIs",
      "MongoDB",
      "Git",
      "GitHub",
      "Vercel",
    ],

    demo: "https://driveora.vercel.app/",
    github: "https://github.com/calebtolorunleke/Driveora",
  },

  {
    id: 2,
    slug: "cloud-drive",
    title: "Drive — Full-Stack Cloud Storage & File Management Platform",
    category: "Full-Stack · Cloud Storage & Productivity",
    role: "Full-Stack Developer",
    status: "Featured",
    featured: true,
    image: drive,
    description:
      "Built a Google Drive-inspired full-stack cloud storage application featuring hierarchical folder navigation, real-time file upload, modal file previews, item management, and tokenized link sharing.",

    highlights: [
      "Engineered dynamic folder navigation and breadcrumb routing synced with global context state (`AppContext`) and REST APIs to prevent race conditions and loading locks.",
      "Implemented modular file and folder management features including upload progress monitoring, rename, move, delete, restore, permanent wipe, and trash operations.",
      "Built tokenized public share links with permission checks (`download`/`view`), access count analytics, and media preview capabilities for images, audio, video, and documents.",
    ],

    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Lucide Icons",
      "Node.js",
      "Express.js",
      "REST APIs",
      "Axios",
      "Git",
      "GitHub",
      "Vercel",
    ],

    demo: "https://drive-app.vercel.app/",
    github: "https://github.com/calebtolorunleke/drive",
  },

  {
    id: 3,
    slug: "moon-ecommerce",
    title: "Moon — Collaborative E-Commerce Platform",
    category: "E-Commerce · Collaborative Project",
    role: "Primary Frontend Contributor",
    status: "Featured",
    featured: true,
    image: moon,
    description:
      "Served as the primary frontend contributor on a three-developer e-commerce application, owning shared frontend architecture, routing, reusable layouts, integration workflows, and code-review coordination.",

    highlights: [
      "Established the shared frontend architecture, folder structure, routing strategy, page layouts, and reusable component patterns used by a three-developer team.",
      "Built and integrated responsive product, collection, brand, blog, and newsletter experiences while maintaining consistent component behavior across multiple application areas.",
      "Led Git-based integration and pull-request reviews, resolving cross-feature conflicts and coordinating changes to maintain code quality and a stable main branch.",
    ],

    technologies: [
      "React",
      "Vite",
      "JavaScript",
      "Tailwind CSS",
      "React Router",
      "Motion",
      "Git",
      "GitHub",
      "Vercel",
    ],

    demo: "https://moon-ecommerce-app.vercel.app/",
    github: "https://github.com/calebtolorunleke/moon-ecommerce",
  },

  {
    id: 4,
    slug: "eventra",
    title: "Eventra — Full-Stack Event Discovery Platform",
    category: "Full-Stack · Event Technology",
    role: "Full-Stack Developer",
    status: "Live",
    featured: false,
    image: eventra,
    description:
      "Built and deployed a full-stack event discovery platform using React, Node.js, and Express, integrating a custom REST API with a reusable frontend architecture and production deployment workflow.",

    highlights: [
      "Designed and built a reusable React frontend architecture for event discovery, including event cards, categories, organizers, navigation, testimonials, and content-driven sections.",
      "Developed and deployed an Express.js REST API and integrated it with the React client, establishing structured data flows between frontend components and backend services.",
      "Diagnosed and resolved CORS, environment configuration, API integration, and deployment issues across development and production environments to deliver a working full-stack application.",
    ],

    technologies: [
      "React",
      "Vite",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "REST APIs",
      "Material UI",
      "Vercel",
    ],

    demo: "https://eventra-rouge.vercel.app/",
    github: "https://github.com/calebtolorunleke/eventra",
  },

  {
    id: 5,
    slug: "tomato",
    title: "Tomato — Full-Stack Food Delivery & Ordering Platform",
    category: "Full-Stack · Food Technology",
    role: "Full-Stack Developer",
    status: "Live",
    featured: false,
    image: tomato,

    description:
      "Designed and built a full-stack food delivery platform that allows users to browse menus, explore food categories, manage a shopping basket, authenticate accounts, and place food orders through a responsive web experience.",

    highlights: [
      "Built the frontend experience with React, creating reusable components for navigation, food categories, product cards, cart interactions, authentication, and responsive layouts.",
      "Implemented the food discovery and ordering workflow with category-based menu browsing, dynamic product data, basket management, quantity updates, and order-related state handling.",
      "Integrated the frontend with backend REST APIs and implemented client-server data flows, loading states, form handling, and error handling to support a complete end-to-end ordering experience.",
    ],

    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "REST APIs",
      "MongoDB",
      "Git",
      "GitHub",
      "Vercel",
    ],

    demo: "https://food-del-kohl-eta.vercel.app/",
    github: "https://github.com/calebtolorunleke/food-del/tree/main/frontend",
  },

  {
    id: 6,
    slug: "quickdine",
    title: "QuickDine — Restaurant Discovery & Reservation Platform",
    category: "Full-Stack · Hospitality Technology",
    role: "Frontend-Focused Full-Stack Developer",
    status: "In Development",
    featured: false,
    image: quickDine,
    description:
      "An in-development restaurant discovery and reservation platform focused on authentication, role-based user flows, reusable application architecture, and frontend-to-backend integration.",

    highlights: [
      "Built reusable authentication flows for sign-in, sign-up, authentication modals, and role selection using structured React components and controlled forms.",
      "Implemented client-side state management, conditional rendering, form validation, and routing to support consistent user interactions across authentication and application flows.",
      "Structured frontend, routing, application data, and backend integration concerns to create an extensible foundation for restaurant discovery, reservations, and user management.",
    ],

    technologies: [
      "React",
      "Vite",
      "JavaScript",
      "Tailwind CSS",
      "React Router",
      "Node.js",
      "Express.js",
      "REST APIs",
    ],

    demo: "",
    github: "",
  },

  {
    id: 7,
    slug: "skillpath",
    title: "SkillPath — Online Learning Platform",
    category: "Frontend · Education Technology",
    role: "Frontend Developer",
    status: "Supporting Project",
    featured: false,
    image: skillPath,
    description:
      "A responsive learning-platform interface built with reusable React components and a maintainable presentation architecture across mobile, tablet, and desktop experiences.",

    highlights: [
      "Designed reusable React components for course sections, testimonials, partner content, navigation, and calls to action, reducing duplicated presentation logic.",
      "Implemented responsive layouts and consistent component behavior across mobile, tablet, and desktop breakpoints.",
      "Separated application content from presentation components to improve maintainability and make content updates independent of UI implementation.",
    ],

    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "React Router",
      "React Fast Marquee",
      "React Icons",
    ],

    demo: "",
    github: "https://github.com/calebtolorunleke/skillpath",
  },

  {
    id: 8,
    slug: "spendwise",
    title: "SpendWise — Personal Finance Dashboard",
    category: "Frontend · Financial Technology",
    role: "Frontend Developer",
    status: "Supporting Project",
    featured: false,
    image: spendWise,
    description:
      "A TypeScript-based React finance dashboard demonstrating reusable application architecture, client-side state management, and interactive financial data visualization.",

    highlights: [
      "Built reusable dashboard components for financial summaries, analytics, transactions, and navigation using a modular React architecture.",
      "Implemented interactive financial visualizations with Recharts to transform structured financial data into readable analytics and dashboard insights.",
      "Applied TypeScript and Context API to enforce stronger component contracts and maintain consistent client-side state across the application.",
    ],

    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "React Router",
      "Context API",
      "Recharts",
    ],

    demo: "https://spending-wise.vercel.app/",
    github: "https://github.com/calebtolorunleke/spendwise",
  },

  {
    id: 9,
    slug: "skyosci",
    title: "SkyOsci — Real-Time Weather Intelligence",
    category: "Frontend · Weather Technology",
    role: "Frontend Developer",
    status: "Supporting Project",
    featured: false,
    image: skyOsci,

    description:
      "Built a responsive, location-aware weather application using React and TypeScript, integrating Open-Meteo APIs to retrieve current weather conditions and five-day forecasts through city search and browser geolocation.",

    highlights: [
      "Integrated the Open-Meteo Geocoding API to support location search and retrieve matching city coordinates for weather requests.",
      "Implemented weather-data services and TypeScript interfaces to retrieve, structure, and map current conditions and five-day forecast data from the Open-Meteo Forecast API.",
      "Integrated browser geolocation to support location-based weather retrieval, with application states for loading, errors, and weather-data presentation.",
    ],

    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS v4",
      "Open-Meteo APIs",
      "REST APIs",
      "Browser Geolocation API",
      "Git",
      "GitHub",
    ],

    demo: "",
    github: "https://github.com/calebtolorunleke/skyosci",
  },
];

export const education = [
  {
    school: "Northeastern University (Vancouver Campus)",
    degree: "Master of Science in Computer Science",
    period: "2026 – Present",
  },
  {
    school: "Obafemi Awolowo University (OAU)",
    degree: "Postgraduate Diploma, Computer Science and Cybersecurity",
    period: "2023 – 2025",
  },
  {
    school: "Ekiti State University (EKSU)",
    degree: "B.Sc., Plant Science and Biotechnology",
    period: "2014 – 2019",
  },
];

export const certifications = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    year: "2026",
  },
  {
    title: "Meta Front-End Developer Professional Certificate",
    issuer: "Coursera (Meta)",
    year: "2025",
  },
  {
    title: "Microsoft Certified: Azure Data Fundamentals",
    issuer: "Microsoft",
    year: "2023",
  },
  {
    title: "UiPath RPA Developer Certification",
    issuer: "UiPath",
    year: "2022",
  },
];

export const CONTACT = {
  address: "Vancouver, British Columbia, Canada",
  phoneNo: "+1 236 335 7976",
  email: "calebtolorunleke@yahoo.com",
  linkedin: "https://www.linkedin.com/in/calebtol/",
  github: "https://github.com/calebtolorunleke",
};
