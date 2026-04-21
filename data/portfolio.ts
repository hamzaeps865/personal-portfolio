import {
  Code2,
  Trophy,
  Users,
  Zap,
  Star,
  Award,
} from "lucide-react"

export const personalInfo = {
  name: "Hamza Niaz",
  title: "Full Stack Developer",
  tagline: "Frontend Developer building and maintaining production web applications with React, Next.js, and TypeScript, from UI development and API integration to CMS updates, performance, accessibility, and SEO improvements.",
  email: "hamzaniaz865@gmail.com",
  location: "Islamabad, Pakistan",
  bio: "I'm a passionate developer with 5+ years of experience building scalable web applications. I specialize in React, Node.js, and cloud technologies. When I'm not coding, you'll find me exploring new technologies or contributing to open-source projects.",
  avatar: "/hamza.jpg",
  resumeUrl: "/Hamza CV.pdf",
  socialLinks: {
    github: "https://github.com/alexchen",
    linkedin: "https://linkedin.com/in/alexchen",
    twitter: "https://twitter.com/alexchen",
  },
}

export const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description:
      "A full-featured e-commerce platform with real-time inventory management, payment processing, and analytics dashboard.",
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Stripe"],
    image: "/projects/ecommerce.jpg",
    liveUrl: "https://ecommerce-demo.vercel.app",
    githubUrl: "https://github.com/alexchen/ecommerce",
    featured: true,
  },
  {
    id: 2,
    title: "AI Writing Assistant",
    description:
      "An intelligent writing assistant powered by GPT-4 that helps users create, edit, and improve their content.",
    techStack: ["React", "TypeScript", "OpenAI", "Node.js", "MongoDB"],
    image: "/projects/ai-writer.jpg",
    liveUrl: "https://ai-writer-demo.vercel.app",
    githubUrl: "https://github.com/alexchen/ai-writer",
    featured: true,
  },
  {
    id: 3,
    title: "Task Management App",
    description:
      "A collaborative task management application with real-time updates, team workspaces, and productivity analytics.",
    techStack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    image: "/projects/taskmanager.jpg",
    liveUrl: "https://tasks-demo.vercel.app",
    githubUrl: "https://github.com/alexchen/taskmanager",
    featured: false,
  },
  {
    id: 4,
    title: "Weather Dashboard",
    description:
      "A beautiful weather dashboard with 7-day forecasts, interactive maps, and severe weather alerts.",
    techStack: ["React", "TypeScript", "OpenWeather API", "Chart.js"],
    image: "/projects/weather.jpg",
    liveUrl: "https://weather-demo.vercel.app",
    githubUrl: "https://github.com/alexchen/weather",
    featured: false,
  },
  {
    id: 5,
    title: "Portfolio Generator",
    description:
      "A tool that helps developers create stunning portfolios with customizable templates and themes.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    image: "/projects/portfolio.jpg",
    liveUrl: "https://portfolio-gen.vercel.app",
    githubUrl: "https://github.com/alexchen/portfolio-gen",
    featured: true,
  },
  {
    id: 6,
    title: "Crypto Tracker",
    description:
      "Real-time cryptocurrency tracking with portfolio management, price alerts, and market analysis.",
    techStack: ["React", "Node.js", "WebSocket", "Redis"],
    image: "/projects/crypto.jpg",
    liveUrl: "https://crypto-demo.vercel.app",
    githubUrl: "https://github.com/alexchen/crypto-tracker",
    featured: false,
  },
]

export const experience = [
  {
    id: 1,
    role: "Self Projects & Web Apps",
    company: "Freelance / Personal",
    companyUrl: "",
    duration: "Jan 2025 – Present",
    location: "Remote",
    responsibilities: [
      "Built a full-stack e-commerce platform with product and order management using Next.js, TypeScript, and MongoDB",
      "Developed a role-based CRUD system with permissions and protected routes through a centralized admin panel",
      "Created an admin dashboard for managing users and application data with reusable components and scalable architecture",
      "Built a responsive weather application using real-time REST APIs with clean UI and Tailwind CSS",
      "Developed modern website UIs with a focus on accessibility, performance, and consistent design patterns",
    ],
  },
  {
    id: 2,
    role: "Frontend Developer",
    company: "Revnix Software House",
    companyUrl: "https://revnix.com",
    duration: "Jan 2024 – Present",
    location: "Islamabad, Pakistan",
    responsibilities: [
      "Building responsive web applications using React, Next.js, TypeScript, and Tailwind CSS",
      "Developed reusable UI components and implemented clean, maintainable frontend architecture",
      "Collaborated with team members to convert UI designs into functional web interfaces",
      "Worked on real-world projects focusing on performance, responsiveness, and user experience",
      "Integrated third-party and internal REST APIs to connect frontend interfaces with backend services",
      "Worked with CMS platforms to manage and render dynamic content for non-technical teams",
    ],
  },
]

export const certificates = [
  {
    id: 1,
    name: "AWS Solutions Architect Professional",
    issuer: "Amazon Web Services",
    date: "2024",
    credentialId: "AWS-SAP-12345",
    link: "https://aws.amazon.com/verification",
    logo: "/certs/aws.svg",
  },
  {
    id: 2,
    name: "Google Cloud Professional Developer",
    issuer: "Google Cloud",
    date: "2023",
    credentialId: "GCP-PD-67890",
    link: "https://google.com/verification",
    logo: "/certs/gcp.svg",
  },
  {
    id: 3,
    name: "Meta Frontend Developer Professional",
    issuer: "Meta",
    date: "2023",
    credentialId: "META-FE-11111",
    link: "https://coursera.org/verification",
    logo: "/certs/meta.svg",
  },
  {
    id: 4,
    name: "MongoDB Developer Certification",
    issuer: "MongoDB University",
    date: "2022",
    credentialId: "MDB-DEV-22222",
    link: "https://mongodb.com/verification",
    logo: "/certs/mongodb.svg",
  },
]

export const achievements = [
  {
    id: 1,
    title: "Open Source Contributor",
    description:
      "500+ contributions to major open-source projects including React and Next.js",
    icon: Code2,
  },
  {
    id: 2,
    title: "Hackathon Winner",
    description: "1st place at TechCrunch Disrupt Hackathon 2023",
    icon: Trophy,
  },
  {
    id: 3,
    title: "Community Leader",
    description: "Founded local developer meetup with 1,000+ members",
    icon: Users,
  },
  {
    id: 4,
    title: "Performance Expert",
    description: "Optimized applications serving millions of users worldwide",
    icon: Zap,
  },
  {
    id: 5,
    title: "Top Rated",
    description: "4.9/5 rating on freelance platforms with 100+ projects",
    icon: Star,
  },
  {
    id: 6,
    title: "Industry Recognition",
    description: "Featured in TechCrunch and Product Hunt",
    icon: Award,
  },
]

export const skills = [
  { name: "React", level: 95 },
  { name: "TypeScript", level: 90 },
  { name: "Next.js", level: 92 },
  { name: "Node.js", level: 88 },
  { name: "PostgreSQL", level: 85 },
  { name: "AWS", level: 80 },
  { name: "Docker", level: 78 },
  { name: "GraphQL", level: 82 },
]

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Certificates", href: "#certificates" },
  { name: "Achievements", href: "#achievements" },
  { name: "Contact", href: "#contact" },
]
