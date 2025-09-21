import type { ReactNode } from "react";
export const faqs = [
  { q: "How can we contact with Hana?", a: "You can easily get in touch with Hana through the Contact page of this website or by sending an email to hanaghanati91@gmail.com.Her social media links are also listed on the Contact page. Additionally, she can be reached directly via phone at +98 905 279 0390"
 },
  { q: "What are Hana’s top skills?", a: "React, Next.js,Javascript, TypeScript, UI design. " },
  { q: "What is Hana’s plan for next 5 year?", a: "Hana’s goal is to become a senior front-end developer and designer at a leading tech company, contributing to innovative projects and growing her expertise in modern web technologies and UI/UX design" },
   { q: "What are Hana’s top skills?", a: "React, Next.js,Javascript, TypeScript, UI design. " },
    { q: "What are Hana’s top skills?", a: "React, Next.js,Javascript, TypeScript, UI design. " },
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
  color:string;
  value:number;
};

export const skills: Skill[] = [
  { name: "react", level: 5, color: "#ef4444" ,value:85 },
  { name: "nextjs", level: 4 ,color: "#3b82f6" ,value:90 },
  { name: "typescript", level: 4 , color: "#facc15",value:90 },
  { name: "tailwind", level: 5,color: "#22c55e" ,value:98  },
  { name: "git", level: 4 ,color: "#3b82f6",value:98 },
  { name: "github", level: 5 ,color: "#facc15",value:95 },
  { name: "css3", level: 5,color: "#06b6d4" ,value:98 },
  { name: "html5", level: 4 ,color: "#ef4444",value:98 },
  { name: "figma", level: 4,color: "#3b82f6" ,value:98 },
  { name: "xd", level: 5 ,color: "#facc15",value:90 },
  { name: "javascript", level: 3 ,color: "#22c55e",value:90 },
  { name: "bootstrap", level: 5 ,color: "#06b6d4",value:98 },
  { name: "less", level: 4,color: "#ef4444",value:90  },
  { name: "illustrator", level: 5,color: "#facc15",value:95  },
  { name: "vitejs", level: 5, color: "#ef4444",value:90 },
  { name: "aftereffect", level: 3 ,color: "#3b82f6",value:50 },
  { name: "sqlite", level: 3 ,color: "#facc15",value:80 },
]; 