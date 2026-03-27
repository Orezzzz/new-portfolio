export type PortfolioLink = {
  label: string;
  href: string;
};

export type PortfolioExperience = {
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  bullets: string[];
};

export type PortfolioEducation = {
  degree: string;
  school: string;
  years: string;
  cgpa: string;
};

export type PortfolioProject = {
  name: string;
  description: string;
  tags: string[];
  href: string;
  npm?: {
    packageName: string;
    version: string;
  };
};

export type PortfolioData = {
  hero: {
    name: string;
    title: string;
    location: string;
    contact: {
      phone: string;
      email: string;
      links: PortfolioLink[];
    };
  };
  summary: string;
  skills: {
    frontend: string[];
    architecture: string[];
    backend: string[];
    database: string[];
    tools: string[];
  };
  experience: PortfolioExperience[];
  education: PortfolioEducation;
  projects: PortfolioProject[];
};

export const portfolioData: PortfolioData = {
  hero: {
    name: "Guru K",
    title: "Software Engineer II",
    location: "Bangalore, India",
    contact: {
      phone: "7338817428",
      email: "guruk0430@gmail.com",
      links: [
        {
          label: "LinkedIn",
          href: "https://linkedin.com/in/guru-k-b4ba101bb",
        },
        {
          label: "GitHub",
          href: "https://github.com/Orezzzz",
        },
        {
          label: "LeetCode",
          href: "https://leetcode.com/u/Guru_k/",
        },
      ],
    },
  },
  summary:
    "Senior Front-End Developer with 4+ years of experience building scalable web applications using React.js, Next.js (SSR), TypeScript, and Node.js. Expertise in Micro Frontend architecture (Webpack Module Federation), multi-tenant platform development, and no-code/low-code CMS with dynamic admin panels. Strong background in RESTful APIs, Redux, performance optimization, and Agile delivery.",
  skills: {
    frontend: [
      "React.js",
      "Next.js (SSR/SSG)",
      "TypeScript",
      "JavaScript (ES6+)",
      "Redux",
      "Redux Saga",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
    ],
    architecture: [
      "Micro Frontend (Webpack Module Federation)",
      "Multi-Tenant CMS",
      "Component-Driven Design",
    ],
    backend: ["Node.js", "Express.js", "REST APIs"],
    database: ["MySQL"],
    tools: [
      "Git",
      "GitHub",
      "GitLab",
      "Webpack",
      "npm",
      "Jest",
      "Ant Design",
      "Agile/Scrum",
    ],
  },
  experience: [
    {
      role: "Software Engineer II",
      company: "upGrad Education Private Limited",
      location: "Bangalore, India",
      start: "Jan 2025",
      end: "Present",
      bullets: [
        "Architected a multi-tenant website creation platform (Next.js SSR + Node.js) enabling clients to build and publish branded websites via an Admin Panel, similar to Wix, without engineering involvement.",
        "Built dynamic content and component management system with tenant-isolated namespacing, supporting 15+ brands from a single deployment.",
        "Implemented SSR with Next.js for SEO-optimized, fast-loading tenant pages; optimized MySQL queries and REST APIs, cutting response time by 30%.",
      ],
    },
    {
      role: "Front-End Developer",
      company: "Tekion Corp (via Agilisium Consulting)",
      location: "Bangalore, India",
      start: "Oct 2023",
      end: "Dec 2024",
      bullets: [
        "Built Micro Frontend modules for an enterprise Dealer Management System (DMS) using Webpack Module Federation, enabling independent deployment of UI features across a distributed frontend.",
        "Owned the Accounting domain and developed dealer invoice and journal entry workflows as independently deployable remote modules using React.js and React Table.",
        "Defined shared dependency contracts and singleton store patterns across MFE teams, reducing bundle conflicts and improving build consistency.",
      ],
    },
    {
      role: "Software Engineer",
      company: "Softura Private Limited",
      location: "Chennai, India",
      start: "Feb 2023",
      end: "Jul 2023",
      bullets: [
        "Built core features for Brightview Asset Management System using React.js and Redux Saga for complex async state management.",
        "Improved UI responsiveness and WCAG accessibility across major modules, reducing reported UI bugs by 45%.",
      ],
    },
    {
      role: "Front-End Developer",
      company: "Mockat Solutions Private Limited",
      location: "Chennai, India",
      start: "Jun 2021",
      end: "Jan 2023",
      bullets: [
        "Contributed to building an EdTech SaaS platform using React.js and Redux, serving 2,000+ active learners.",
        "Built dashboards, quiz engine, and performance analytics features, increasing user engagement by 30%.",
        "Reduced page load times by 25% through code splitting, lazy loading, and React performance optimizations.",
      ],
    },
  ],
  education: {
    degree: "Bachelor of Technology in Electrical and Electronics Engineering",
    school: "Rajalakshmi Engineering College, Chennai, India",
    years: "2016 - 2020",
    cgpa: "7.46/10",
  },
  projects: [
    {
      name: "@guru_kumaran/json-form-builder",
      description:
        "A dynamic JSON-configurable form builder using native HTML inputs.",
      tags: ["React", "TypeScript", "Forms"],
      href:
        "https://www.npmjs.com/package/@guru_kumaran/json-form-builder",
      npm: { packageName: "@guru_kumaran/json-form-builder", version: "0.1.0" },
    },
    {
      name: "@guru_kumaran/tiptap-rich-text-editor",
      description:
        "Reusable rich text editor React component built with Tiptap.",
      tags: ["React", "Tiptap", "UI Components"],
      href:
        "https://www.npmjs.com/package/@guru_kumaran/tiptap-rich-text-editor",
      npm: { packageName: "@guru_kumaran/tiptap-rich-text-editor", version: "0.1.0" },
    },
  ],
};

