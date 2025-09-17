// components/AboutSkills.tsx
"use client";
import { useState, useMemo } from "react";
import ProjectCard from "@/components/ProjectCard";
import { graphicProjects, frontendProjects } from "@/app/data/projects"; 
import SkillsCircles from "@/components/portfolio/SkillsCircles";
import Timeline from "@/components/portfolio/Timeline";

type Tab = "graphic" | "frontend";

export default function AboutSkills() {
  const [tab, setTab] = useState<Tab>("frontend");

  const data = useMemo(
    () => (tab === "graphic" ? graphicProjects : frontendProjects),
    [tab]
  );

  return (
    <section className="w-full">
    

      <div className="mt-10">
      

         <div className="  p-5">
          <h2 className="text-2xl font-semibold mb-6">Skills</h2>
          <SkillsCircles /> </div>
        <h2 className="font-semibold text-2xl"> Education & Experience </h2>
         <div className="mt-8 border-t-2 border-neutral-200">
       <Timeline />
      </div>
       
          <h2 className="text-2xl font-semibold mb-12 border-b-2 border-neutral-300 py-4 ">My Work</h2>
      
        <div className="mb-4 flex items-center gap-8 border-b border-neutral-200">
          
          {[
           
            { k: "frontend", label: "Front-End Development" },
            { k: "graphic", label: "Graphic Design" },
          ].map((t) => {
            const active = tab === (t.k as Tab);
            return (
              <button
                key={t.k}
                onClick={() => setTab(t.k as Tab)}
                className={`relative pb-3 text-sm transition-colors ${active ? "text-neutral-900" : "text-neutral-500 hover:text-neutral-800"}`}
              >
                {t.label}
                {active && <span className="absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full bg-blue-600" />}
              </button>
            );
          })}
        </div>

        {data.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((p) => (
              <ProjectCard key={p.slug} {...p} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border  border-neutral-200 p-6 text-sm text-neutral-600">
            Nothing here yet — coming soon.
          </div>
        )}
      </div>
      
     

       <div className="mb-3 flex items-center gap-2 mt-10 font-semibold text-2xl ">
         <span>Client reviews</span>
        </div>

      <div className="mt-5 border-t-2 border-neutral-200 pt-5">
       
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 mb-10">
          {[
            { id: "r1", name: "Sara H.", text: "On time delivery and pixel-perfect UI. Great communication.", role: "Product Manager" },
            { id: "r2", name: "Armin K.", text: "Clean code, fast iterations, and thoughtful UX decisions.", role: "Founder" },
             { id: "r3", name: "Ramin B.", text: "Clean code, fast iterations, and thoughtful UX decisions.", role: "Founder" },
              { id: "r4", name: "Alireza GH.", text: "Clean code, fast iterations, and thoughtful UX decisions.", role: "Founder" },
          ].map(r => (
            <figure key={r.id} className="rounded-xl border border-neutral-200 p-4">
              <figcaption className="mb-2 text-sm font-medium text-neutral-800">{r.name} · <span className="font-normal text-neutral-500">{r.role}</span></figcaption>
              <blockquote className="text-sm leading-6 text-neutral-700">“{r.text}”</blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}