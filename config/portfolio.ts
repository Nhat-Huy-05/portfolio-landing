// ─────────────────────────────────────────────────────────────────────────────
// config/portfolio.ts
// Single source of truth for all portfolio content.
// Update this file to change personal information, skills, projects, and links.
// ─────────────────────────────────────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
}

export interface SkillItem {
  name: string;
  highlight?: boolean;
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: SkillItem[];
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  type: "team" | "personal";
  role: string;
  description: string;
  responsibilities?: string[];
  technologies: string[];
  liveUrl?: string;
  repoUrl?: string;
  imageSrc?: string;
  imageAlt?: string;
  /** Set to true when tech list is unverified against the actual repo */
  techUnverified?: boolean;
}

export interface SocialLink {
  label: string;
  href: string;
  ariaLabel: string;
}

export interface PortfolioConfig {
  personal: {
    displayName: string;
    nickname: string;
    name: string;
    title: string;
    tagline: string;
    status: string;
    shortBio: string;
    about: {
      paragraphs: string[];
      corePrinciples: {
        title: string;
        description: string;
      }[];
    };
    location: string;
    email: string;
  };
  navItems: NavItem[];
  skillCategories: SkillCategory[];
  projects: Project[];
  contact: {
    title: string;
    subtitle: string;
    email: string;
    location: string;
    social: SocialLink[];
  };
}

export const portfolioConfig: PortfolioConfig = {
  personal: {
    displayName: "Huy",
    nickname: "Riyu",
    name: "Nguyễn Huy",
    title: "Frontend Developer",
    tagline:
      "Building thoughtful web experiences — from interface to implementation.",
    status: "Open to internship opportunities",
    shortBio:
      "A Frontend Developer and university student with a growing interest in full-stack development. I focus on building clean, usable interfaces and writing code that is straightforward to extend.",
    about: {
      paragraphs: [
        "I am a university student and Frontend Developer based in Hue City, Vietnam. My work is centered on crafting web interfaces that feel considered — where structure, usability, and detail are treated as equally important.",
        "I am drawn to the intersection of design and engineering: understanding why an interface works, and making sure the code behind it stays clear enough for the next person to continue. My current direction is toward full-stack development, and I am actively looking for internship opportunities where I can contribute meaningfully and learn from experienced teams.",
      ],
      corePrinciples: [
        {
          title: "Clarity before complexity",
          description:
            "Choose the structure that is just clear enough for someone else to read, test, and continue building on.",
        },
        {
          title: "Detail is experience",
          description:
            "The rhythm, state transitions, and feedback of an interface all contribute to how easy the product feels to use.",
        },
        {
          title: "Measure, then improve",
          description:
            "Prioritise observable, verifiable improvements over optimising for numbers that look good but mean little.",
        },
      ],
    },
    location: "Hue City, Vietnam",
    email: "bui85847@gmail.com",
  },

  navItems: [
    { label: "Chronicle", href: "#about" },
    { label: "Abilities", href: "#skills" },
    { label: "Quests", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],

  skillCategories: [
    {
      category: "Core",
      description: "Foundational web technologies I work with daily.",
      skills: [
        { name: "HTML", highlight: true },
        { name: "CSS", highlight: true },
        { name: "JavaScript", highlight: true },
        { name: "TypeScript", highlight: true },
      ],
    },
    {
      category: "Frontend",
      description: "Frameworks and libraries for building user interfaces.",
      skills: [
        { name: "React", highlight: true },
        { name: "Next.js", highlight: true },
      ],
    },
    {
      category: "Styling",
      description: "Visual design tools and CSS frameworks.",
      skills: [{ name: "Tailwind CSS", highlight: true }],
    },
    {
      category: "Database",
      description: "Data storage and management.",
      skills: [{ name: "MySQL", highlight: true }],
    },
    {
      category: "Development Tools",
      description: "Tools I use throughout the development workflow.",
      skills: [
        { name: "Git", highlight: true },
        { name: "GitHub", highlight: true },
        { name: "Visual Studio Code" },
      ],
    },
    {
      category: "Design",
      description: "Design knowledge applied in frontend work.",
      skills: [{ name: "UI/UX", highlight: true }],
    },
  ],

  projects: [
    {
      id: "dolfin",
      name: "Dolfin",
      tagline: "AI DeFi Portfolio Manager",
      type: "team",
      role: "Frontend Developer",
      description:
        "A DeFi portfolio management application powered by AI agents, built on a non-custodial model. Users retain control of their smart accounts, grant scoped session keys, and define risk limits through on-chain policies. The platform lets users connect wallets, configure investment rules, monitor agent activity, and visualise portfolio data.",
      responsibilities: [
        "Built the user-facing dashboard.",
        "Developed interfaces for configuring rules and policies.",
        "Created interfaces for monitoring agent status.",
        "Presented portfolio information and data visualisations.",
      ],
      technologies: ["Next.js 16", "React 19", "Privy", "Recharts", "Three.js"],
      liveUrl: "https://dolfin-six.vercel.app/",
      imageSrc: "/images/dolfin-web.png",
      imageAlt:
        "Dolfin — AI DeFi Portfolio Manager web interface showing autonomous yield optimization and on-chain policy headline",
      techUnverified: true,
    },
    {
      id: "nextcommerce",
      name: "NextCommerce",
      tagline: "E-commerce Platform",
      type: "personal",
      role: "Solo Developer",
      description:
        "A full-featured e-commerce platform using a hybrid rendering approach combining SSG, ISR, SSR, and CSR to balance SEO, loading performance, dynamic data, and interactive user experiences.",
      responsibilities: [
        "Product filtering and catalogue.",
        "Shopping cart and checkout flow.",
        "Order tracking.",
        "Regional showroom listings.",
        "Dynamic SEO, sitemap, and Open Graph.",
        "Admin panel for products, orders, and customers.",
      ],
      technologies: [
        "Next.js 15",
        "App Router",
        "Turbopack",
        "React 19",
        "TypeScript",
        "Prisma ORM",
        "PostgreSQL / SQLite",
        "Zod",
        "Zustand",
        "Lucide React",
      ],
      liveUrl: "https://nhathuy-store.vercel.app/",
      imageSrc: "/images/e-commerce-web.png",
      imageAlt:
        "NextCommerce — E-commerce Platform storefront interface showing product catalog, search bar, and promotional cards",
    },
  ],

  contact: {
    title: "Send a Raven",
    subtitle:
      "Whether you have an opportunity, a question, or just want to connect — I am happy to hear from you.",
    email: "bui85847@gmail.com",
    location: "Hue City, Vietnam",
    social: [
      {
        label: "GitHub",
        href: "https://github.com/Nhat-Huy-05",
        ariaLabel: "Huy's GitHub profile",
      },
      {
        label: "Facebook",
        href: "https://www.facebook.com/bui.nguyen.nhat.huy.2005",
        ariaLabel: "Huy's Facebook profile",
      },
    ],
  },
};

export default portfolioConfig;
