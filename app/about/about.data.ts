import type { ReactNode } from "react";
export const faqs = [
  { q: "How can we contact with Hana?", a: "Use the contact page or email: me@example.com" },
  { q: "What are Hana’s top skills?", a: "React, Next.js, TypeScript, UI design." },
  { q: "What is Hana’s plan for next year?", a: "More case studies and open-source." },
];


 export const projects = [
    { title:"Weather App", desc:"Clean UI, context, forecast, responsive", href:"#", tags:["React","API","Context"]},
    { title:"Portfolio Site", desc:"This site — playful Google‑style concept", href:"#", tags:["Next.js","Tailwind"]},
    { title:"Raad shopping Site", desc:"shopping site for shoes", href:"#", tags:["Next.js","Tailwind"]},
    { title:"Dashbord ", desc:"This site — playful Google‑style concept", href:"#", tags:["Next.js","Tailwind"]},
    { title:"Job Hanter", desc:"This site — playful Google‑style concept", href:"#", tags:["Next.js","Tailwind"]},
    { title:"Education", desc:"This site — playful Google‑style concept", href:"#", tags:["Next.js","Tailwind"]},
  ]




export type Skill = {
  name: string;
  level: number;
  icon?: ReactNode;
};

export const skills: Skill[] = [
  { name: "React", level: 5 },
  { name: "Next.js", level: 4 },
  { name: "TypeScript", level: 4 },
  { name: "Tailwind", level: 5 },
  { name: "Redux", level: 5 },
  { name: "jquery", level: 4 },
  { name: "Git", level: 4 },
  { name: "Github", level: 5 },
  { name: "Prisma", level: 3 },
  { name: "Css3", level: 5 },
  { name: "html5", level: 4 },
  { name: "Figma", level: 4 },
  { name: "Xd", level: 5 },
  { name: "Javascript", level: 3 },
  { name: "Bootstrap", level: 5 },
  { name: "Less", level: 4 },
  { name: "Materializecss", level: 4 },
  { name: "Netlify", level: 5 },
  { name: "Npm", level: 3 },
  { name: "Lllustrator", level: 5 },
  { name: "Vercel", level: 4 },
  { name: "Vscode", level: 4 },
  { name: "Vitejs", level: 5 },
  { name: "Firebase", level: 3 }
]; 