// Single source of truth for the portfolio AND the CV.
// Update this file, then run `npm run cv` to regenerate the PDF.

export const profile = {
  name: "Tlhohonolofatso Qoane",
  firstName: "Tlhohonolofatso",
  lastName: "Qoane",
  initials: "TQ",
  title: "Full-Stack Developer & Aspiring Network Engineer",
  roles: [
    "Full-Stack Developer",
    "Aspiring Network Engineer",
    "Cybersecurity Enthusiast",
    "Computing Student",
  ],
  tagline:
    "I build useful products for real people — from AI-powered web apps to Java desktop systems — while learning the networks that power them.",
  summary:
    "Computing student at Botho University and three-time Dean's Awardee who builds and ships full-stack web apps. Built and shipped Khanya, a live AI-powered course and bursary finder for Lesotho students, and Bokamoso, a live study-squad app; built the backend of the team project The Academic Elite. Works across TypeScript, React, Next.js, Java and SQL, with a growing foundation in Cisco networking and Linux.",
  email: "tlhohonolofatsok.qoane@gmail.com",
  website: "https://tlhohonolofatso-portfolio.vercel.app",
  github: "https://github.com/KeorapetseQ",
  githubHandle: "KeorapetseQ",
  linkedin: "https://www.linkedin.com/in/tlhohonolofatso-k-qoane-380563352/",
  cvFile: "/Tlhohonolofatso-Qoane-CV.pdf",
  photo: "/profile.jpeg",
};

export const about = [
  "I'm a Computing student who likes turning classroom ideas into things people can actually use. My work sits where software meets infrastructure: I write the app, and I want to understand the network it runs on.",
  "Lately I've been building Khanya, a mobile-first platform that helps Basotho students find the courses and bursaries they qualify for, complete with an AI advisor. I also built the backend of The Academic Elite, a team-built savings and lending platform, moving it from ASP.NET to Next.js and PostgreSQL, and Bokamoso, a study-squad app with streaks, realtime chat and an AI study buddy. I keep sharpening my Java with desktop systems backed by MySQL.",
  "My goal is to become a versatile engineer who is equally at home in a codebase, a terminal, and a rack of Cisco gear.",
];

export const stats = [
  { value: "3×", label: "Dean's Awards" },
  { value: "8", label: "Certifications" },
  { value: "6+", label: "Projects built" },
  { value: "3", label: "Live products" },
];

export const projects = [
  {
    number: "01",
    title: "Khanya",
    subtitle: "AI-powered higher-education guidance for Lesotho",
    description:
      "Khanya (\"light\" in Sesotho) helps LGCSE students find the universities, colleges, courses and scholarships they qualify for. Students enter their grades and get every eligible course, a top-5 best fit, \"almost eligible\" courses with the missing grade, bursary matching, a what-if grade simulator, key-date calendar reminders and a personal AI Advisor.",
    highlights: [
      "Entry requirements taken from official institution prospectuses, incl. NUL 2027/2028",
      "Pure-function eligibility & ranking engine with unit tests (Vitest)",
      "AI Advisor on every page via Gemini or Claude, called from a server route to keep keys secret",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Gemini / Claude API", "Vitest"],
    github: "https://github.com/KeorapetseQ/Khanya",
    demo: "https://khanya-nu.vercel.app",
    status: "Live",
    featured: true,
  },
  {
    number: "02",
    title: "The Academic Elite",
    subtitle: "Team project · I built the backend",
    description:
      "A private, mobile-first web app for a Lesotho savings society: members pay monthly, take turns receiving the rotation money, borrow from the loan pot and share the profit in December. A teammate made the first draft in ASP.NET; I rebuilt it on a new stack, improved the app and built the whole backend.",
    highlights: [
      "Backend: Better Auth, Drizzle ORM, member approval for every money change",
      "Permanent ledger and audit log enforced by PostgreSQL triggers",
      "Numbered PDF receipts (pdf-lib), email via Resend, weekly database backups (GitHub Actions)",
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL (Neon)", "Drizzle ORM", "Better Auth", "pdf-lib", "Resend", "Vitest"],
    demo: "https://academic-elite.vercel.app",
    status: "Live",
  },
  {
    number: "03",
    title: "Bokamoso",
    subtitle: "Study squads, streaks & study rooms",
    description:
      "Bokamoso (\"the future\" in Setswana) is a mobile-first web app where students study together in squads: they check in every day, keep personal and squad streaks alive, nudge each other, and meet in Google Meet study rooms with a shared Pomodoro timer and an AI study buddy.",
    highlights: [
      "Squads with daily check-ins, streaks, nudges, badges, weekly recap and leaderboard",
      "Realtime squad chat and shared study timer (Supabase Realtime)",
      "Gemini study buddy with file uploads; push reminders via Web Push and pg_cron",
      "Installable PWA, tested with Vitest and Playwright end-to-end",
    ],
    technologies: ["Next.js 16", "TypeScript", "Tailwind CSS", "shadcn/ui", "Supabase", "PostgreSQL", "Gemini API", "Web Push", "PWA", "Playwright"],
    github: "https://github.com/KeorapetseQ/bokamoso",
    demo: "https://bokamoso-mu.vercel.app",
    status: "Live",
  },
  {
    number: "04",
    title: "Insurance Management System",
    subtitle: "Java Swing desktop app with MySQL",
    description:
      "A role-based desktop system where Insurance Officers, Claims Officers and Administrators register customers, create Motor, Property, Life and Health policies, calculate premiums, and submit and assess claims.",
    highlights: [
      "Three user roles with role-based dashboards",
      "Automatic email notifications when a claim status changes (JavaMail)",
      "CSV report export and duplicate-ID validation",
    ],
    technologies: ["Java", "Swing", "MySQL", "JDBC", "JavaMail", "NetBeans"],
    github: "https://github.com/KeorapetseQ/java-projects",
    status: "Completed",
  },
  {
    number: "05",
    title: "Networking Labs",
    subtitle: "Cisco Packet Tracer lab work",
    description:
      "Hands-on Cisco labs: router and switch setup, connecting LANs, and troubleshooting default-gateway issues.",
    technologies: ["Cisco IOS", "Packet Tracer", "Routing", "Switching", "IPv4"],
    github: "https://github.com/KeorapetseQ/Networking-Labs",
    status: "Ongoing",
  },
  {
    number: "06",
    title: "Java Forge",
    subtitle: "Object-oriented programming exercises",
    description:
      "A growing collection of Java exercises — bank accounts, cars and more — documenting how I strengthen my OOP fundamentals.",
    technologies: ["Java", "OOP", "NetBeans", "Git"],
    github: "https://github.com/KeorapetseQ/java-forge",
    status: "Ongoing",
  },
];

export const skills = [
  {
    title: "Languages",
    description: "What I use to solve problems and build software.",
    items: ["TypeScript", "JavaScript", "Java", "Python", "SQL", "PL/pgSQL", "C++", "HTML", "CSS", "Shell"],
  },
  {
    title: "Frontend & UI",
    description: "Responsive, modern and accessible interfaces.",
    items: ["React", "Next.js", "Vite", "Tailwind CSS", "shadcn/ui", "Radix UI", "Framer Motion", "TanStack", "PWA", "Java Swing"],
    featured: true,
  },
  {
    title: "Backend & Data",
    description: "APIs, databases, auth and the data behind the UI.",
    items: ["Node.js", "Express", "Supabase", "PostgreSQL", "Drizzle ORM", "Better Auth", "Zod", "MySQL", "Oracle", "JDBC"],
  },
  {
    title: "AI Integration",
    description: "Putting language models to work inside real products.",
    items: ["Claude API", "Gemini API", "OpenAI API", "Prompt design"],
  },
  {
    title: "Networking & Systems",
    description: "The infrastructure that keeps software running.",
    items: ["Cisco IOS", "Packet Tracer", "Routing & Switching", "Linux", "Cybersecurity basics"],
  },
  {
    title: "Tools & Testing",
    description: "Version control, testing, deployment and design.",
    items: ["Git", "GitHub", "GitHub Actions", "Vercel", "Vitest", "Playwright", "Web Push", "VS Code", "NetBeans", "Figma"],
  },
];

export const marquee = [
  "TypeScript", "Next.js", "React", "Java", "Python", "Supabase", "PostgreSQL",
  "Drizzle", "Tailwind", "shadcn/ui", "Cisco", "Linux", "Claude API", "Gemini", "Playwright", "Vercel",
];

export const certifications = [
  { organisation: "Cisco Networking Academy", title: "CCNA: Introduction to Networks", category: "Networking", issued: "Dec 2026" },
  { organisation: "Cisco", title: "Introduction to Modern AI", category: "Artificial Intelligence" },
  { organisation: "Cisco", title: "Exploring Networking with Cisco Packet Tracer", category: "Networking" },
  { organisation: "Cisco", title: "Introduction to Cybersecurity", category: "Cybersecurity" },
  { organisation: "Cisco", title: "C++ Essentials 1", category: "Programming" },
  { organisation: "DataCamp", title: "Working with the OpenAI API", category: "Artificial Intelligence" },
  { organisation: "HP LIFE", title: "AI for Business Professionals", category: "Artificial Intelligence" },
  { organisation: "Computer Business Solutions", title: "Introduction to Computers", category: "Computer Fundamentals" },
];

export const education = [
  {
    school: "Botho University",
    degree: "Computing",
    period: "Current",
    notes: ["Three-time Dean's Awardee for academic excellence"],
  },
];

export const awards = [
  { title: "Dean's Award (×3)", organisation: "Botho University", description: "Recognised three times for academic excellence." },
];
