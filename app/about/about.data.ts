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
  { name: "git", level: 4 },
  { name: "github", level: 5 },
  { name: "prisma", level: 3 },
  { name: "css3", level: 5 },
  { name: "html5", level: 4 },
  { name: "figma", level: 4 },
  { name: "xd", level: 5 },
  { name: "javascript", level: 3 },
  { name: "bootstrap", level: 5 },
  { name: "less", level: 4 },
  { name: "materializecss", level: 4 },
  { name: "netlify", level: 5 },
  { name: "npm", level: 3 },
  { name: "illustrator", level: 5 },
  { name: "vercel", level: 4 },
  { name: "vscode", level: 4 },
  { name: "vitejs", level: 5 },
  { name: "firebase", level: 3 }
]; 