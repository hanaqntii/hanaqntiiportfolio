export type Project = {
  slug: string;
  title: string;
  desc: string;
  tags: string[];
  image: string;
  href?: string;    // اختیاری
  date?: string;    // اختیاری
  client?: string;  // اختیاری
  repo?: string;    // اختیاری
};

export const graphicProjects: Project[] = [
  {
    slug: "brand-kit-watan",
    title: "Brand Kit — Watan",
    desc: "Logo design, color palette, and social media assets",
    tags: ["Branding", "Illustrator", "Figma"],
    href: "#",
    image: "/projects/brandkit.png",
  },
  {
    slug: "landing-hero",
    title: "Landing Hero",
    desc: "Hero section compositions & custom icons",
    tags: ["UI", "Figma"],
    href: "#",
    image: "/projects/landinghero.png",
  },
];

export const frontendProjects: Project[] = [
  {
    slug: "weather-app",
    title: "Weather App",
    desc: "Clean UI, forecast with Context API, responsive design",
    tags: ["React", "API", "Context"],
    image: "/projects/weather.png",
  },
  {
    slug: "portfolio-site",
    title: "Portfolio Site",
    desc: "Playful Google-style personal portfolio",
    tags: ["Next.js", "Tailwind"],
    image: "/projects/portfolio.png",
  },
  {
    slug: "dashboard-app",
    title: "Dashboard",
    desc: "Charts, filters, and dynamic data",
    tags: ["Next.js", "Recharts"],
    image: "/projects/dashboard.png",
  },
  {
    slug: "shoe-shop",
    title: "Shoe Shop",
    desc: "E-commerce demo with Next.js + TypeScript",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    image: "/projects/shoeshop.png",
  },
  {
    slug: "job-hunter",
    title: "Job Hunter",
    desc: "Job board application with filtering and bookmarking",
    tags: ["React", "TypeScript"],
    image: "/projects/jobhunter.png",
  },
];

export const Topwork: Project[] = [
  {
    slug: "weather-app",
    title: "Weather App",
    desc: "Clean UI, forecast with Context API, responsive design",
    tags: ["React", "API", "Context"],
    image: "/projects/weather.png",
  },
  {
    slug: "portfolio-site",
    title: "Portfolio Site",
    desc: "Playful Google-style personal portfolio",
    tags: ["Next.js", "Tailwind"],
    image: "/projects/portfolio.png",
  },
  {
    slug: "dashboard-app",
    title: "Dashboard",
    desc: "Charts, filters, and dynamic data",
    tags: ["Next.js", "Recharts"],
    image: "/projects/dashboard.png",
  },
  {
    slug: "shoe-shop",
    title: "Shoe Shop",
    desc: "E-commerce demo with Next.js + TypeScript",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    image: "/projects/jobhunter.png",
  },
];
export const projects: Project[] = [
  ...graphicProjects,
  ...frontendProjects,
  ...Topwork,
];
