export interface Skill {
  name: string;
  icon?: string;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
}

export interface Project {
  title: string;
  description: string;
  details: string[];
  tech: string[];
  github: string;
  live?: string;
  category: string;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  location: string;
  details?: string;
}

export interface Certification {
  title: string;
  issuer: string;
  year?: string;
}

export interface PortfolioData {
  personal: {
    name: string;
    title: string;
    email: string;
    phone: string;
    location: string;
    github: string;
    linkedin: string;
    cvLink: string;
    summary: string;
    objective: string;
  };
  skills: SkillCategory[];
  experience: Experience[];
  projects: Project[];
  education: Education[];
  certifications: Certification[];
  languages: { name: string; level: string }[];
  softSkills: string[];
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "Youssef Bedeir Abdelhalim Ali",
    title: ".NET Backend Developer",
    email: "yousefbedeir11@gmail.com",
    phone: "+20-112-473-2476",
    location: "Mansoura, Egypt",
    github: "https://github.com/yousefbedeir",
    linkedin: "https://www.linkedin.com/in/youssefbedeir",
    cvLink: "#", // User can replace this with actual file path in public folder
    summary:
      "Results-driven .NET Backend Developer with hands-on experience building secure, scalable, and high-performance applications using C#, ASP.NET, and Entity Framework Core. Skilled in RESTful API design and modern authentication standards (JWT, OpenID Connect). Strong problem-solving ability backed by real-world training, a production-style graduation project, and a track record of delivering maintainable software on time within agile, collaborative teams.",
    objective:
      "Aspiring to contribute to a forward-thinking engineering team as a Backend Developer, leveraging solid experience in C#, ASP.NET Core Web API, EF Core, and modern clean architecture practices to deliver reliable, optimized services.",
  },
  skills: [
    {
      title: "Backend Development",
      skills: [
        { name: "C#" },
        { name: "ASP.NET Core Web API" },
        { name: "ASP.NET MVC" },
        { name: "Entity Framework Core" },
        { name: "RESTful APIs" },
        { name: "SignalR" },
        { name: "JWT & OpenID Connect" },
        { name: "ASP.NET Identity" },
        { name: "N-Tier Architecture" },
        { name: "CQRS & Specification Pattern" },
        { name: "OOP & SOLID Principles" },
        { name: "Design Patterns" },
        { name: "LINQ" },
      ],
    },
    {
      title: "Databases & Caching",
      skills: [
        { name: "SQL Server" },
        { name: "Redis" },
      ],
    },
    {
      title: "Frontend Development",
      skills: [
        { name: "HTML" },
        { name: "CSS" },
        { name: "JavaScript" },
        { name: "Bootstrap" },
        { name: "Tailwind CSS" },
        { name: "React (Basic)" },
      ],
    },
    {
      title: "Tools & Platforms",
      skills: [
        { name: "Git" },
        { name: "GitHub" },
        { name: "GitHub Actions (CI/CD)" },
        { name: "Docker" },
        { name: "Visual Studio" },
        { name: "VS Code" },
        { name: "Postman" },
        { name: "Swagger" },
        { name: "Stripe Integration" },
        { name: "Serilog" },
      ],
    },
  ],
  experience: [
    {
      role: "Full-Stack Development Trainee",
      company: "Digital Egypt Pioneers Initiative (DEPI)",
      period: "Apr 2024 – Oct 2024",
      location: "Mansoura, Egypt",
      bullets: [
        "Developed web applications using C#, ASP.NET MVC, Entity Framework Core, LINQ, and SQL Server.",
        "Built and tested RESTful APIs, collaborating on version-controlled projects via GitHub.",
        "Contributed to a team-based graduation project, strengthening agile development and cross-functional collaboration skills.",
      ],
    },
    {
      role: "ASP.NET Development Trainee",
      company: "Information Technology Institute (ITI)",
      period: "Jul 2024 – Sep 2024",
      location: "Mansoura, Egypt",
      bullets: [
        "Built full-stack web applications with C#, ASP.NET MVC, and Entity Framework Core.",
        "Implemented secure authentication, role-based access control (RBAC), and optimized SQL Server queries for performance.",
        "Gained hands-on expertise in designing maintainable, scalable web solutions.",
      ],
    },
  ],
  projects: [
    {
      title: "Surgenius — Medical-Tech Backend Platform",
      category: "Graduation Project",
      description:
        "A high-performance Web API backend for managing surgical cases and medical imaging with AI-driven diagnostic insights. Awarded 2nd Best Project in the IT department.",
      details: [
        "Designed with .NET 9 following a layered architecture for strict separation of concerns and maintainability.",
        "Implemented Entity Framework Core with SQL Server for data persistence, secured with JWT-based Identity and custom RBAC to manage Doctor-Student relationships.",
        "Developed a decoupled File Storage service (Local/Cloud-ready) capable of handling large-scale medical datasets.",
        "Applied standardized OpenID Connect claims for modern, secure authentication workflows.",
        "Built RESTful APIs with eager loading and optimized DTOs for high-speed performance.",
      ],
      tech: [".NET 9", "ASP.NET Core Web API", "EF Core", "SQL Server", "JWT", "RBAC", "OpenID Connect", "Clean Architecture"],
      github: "https://github.com/Surgenius-Project/Surgenius-Backend",
    },
    {
      title: "FreshCart API — E-Commerce Web API Platform",
      category: "Personal Project",
      description:
        "A popular-style e-commerce backend system built using ASP.NET Core Web API with secure payments and high performance.",
      details: [
        "Created a robust API for managing product catalogs, shopping carts, and orders.",
        "Implemented JWT authentication, Redis caching for product endpoints, and Stripe payment integration.",
        "Containerized the application with Docker and automated deployment workflows via GitHub Actions (CI/CD).",
      ],
      tech: ["ASP.NET Core", "EF Core", "SQL Server", "JWT", "Redis", "Stripe", "Docker", "GitHub Actions"],
      github: "https://github.com/yousefbedeir",
    },
    {
      title: "EchoCast — Podcast Web Platform",
      category: "Personal Project",
      description:
        "A full-stack podcast website built using ASP.NET MVC, offering premium subscriptions and content management features.",
      details: [
        "Designed administrator and listener roles, offering user-friendly episode management.",
        "Integrated Stripe payment processing for premium subscriptions.",
        "Utilized N-Tier architecture and the Repository pattern to ensure code maintainability.",
      ],
      tech: ["ASP.NET MVC", "C#", "SQL Server", "Repository Pattern", "N-Tier", "Stripe"],
      github: "https://github.com/yousefbedeir/EchoCast",
    },
    {
      title: "EventHub — Event Ticketing & Reservation Web API",
      category: "Personal Project",
      description:
        "A highly-scalable event ticketing backend service built using ASP.NET Core Web API, featuring distributed transaction handling and asynchronous event-driven notifications.",
      details: [
        "Designed and implemented using Clean Architecture and the Repository pattern for separation of concerns.",
        "Integrated Redis distributed locks to handle ticket reservation race conditions during high concurrent traffic.",
        "Utilized RabbitMQ as a message broker for processing payment validation queues and email ticket dispatch asynchronously.",
        "Secured resources using JWT authentication with role-based policies for Organizers and Attendees.",
        "Integrated Stripe payment gateway API for processing checkout orders.",
      ],
      tech: ["ASP.NET Core Web API", "EF Core", "SQL Server", "Redis", "RabbitMQ", "JWT", "Stripe"],
      github: "https://github.com/yousefbedeir/EventHub",
    },
  ],
  education: [
    {
      degree: "Bachelor of Science in Information Technology",
      institution: "Mansoura University, Faculty of Computer & Information Sciences",
      period: "2022 – 2026",
      location: "Mansoura, Egypt",
      details: "Graduation Project: Surgenius (Medical-Tech Backend Platform) - Recognized as one of the best graduation projects in the Information Technology department.",
    },
  ],
  certifications: [
    {
      title: "Full-Stack Development Certificate",
      issuer: "Digital Egypt Pioneers Initiative (DEPI)",
    },
    {
      title: "ASP.NET MVC Training Certificate",
      issuer: "Information Technology Institute (ITI)",
      year: "2025",
    },
    {
      title: "2nd Best Project Award",
      issuer: "8th IT Developers Forum",
    },
    {
      title: "DevFest Hackathon Participant",
      issuer: "GDG (Google Developer Groups)",
    },
  ],
  languages: [
    { name: "Arabic", level: "Native" },
    { name: "English", level: "Professional" },
  ],
  softSkills: [
    "Effective Communication",
    "Problem-Solving",
    "Team Collaboration",
    "Adaptability",
  ],
};
