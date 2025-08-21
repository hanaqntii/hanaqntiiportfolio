"use client";
import React from "react";

type Skill = { name: string; level: number; icon?: React.ReactNode };

const skills: Skill[] = [
  { name: "React", level: 5 },
  { name: "Next.js", level: 4 },
  { name: "TypeScript", level: 4 },
  { name: "Tailwind", level: 5 },
  { name: "Node.js", level: 3 },
];

function LevelDots({ n }: { n: number }) {
  return (
    <div className="flex gap-1 mt-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`h-1.5  rounded-full ${
            i < n ? "bg-neutral-800" : "bg-neutral-300"
          }`}
        />
      ))}
    </div>
  );
}

export default function SkillsCarousel() {
  return (
    <section className="max-w-full">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-bold ">Skills</h3>
      </div>

      {/* ظرف محدود به ستون */}
      <div className="flex gap-4  overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 
                      [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
                      max-w-full">
        {skills.map((s) => (
          <div
            key={s.name}
            className="snap-start shrink-0   w-3/12
                       rounded-xl border border-neutral-200 bg-white p-4"
          >
            <div className="h-28 rounded-lg bg-neutral-100 mb-3 grid place-items-center w-full">
              <span className="text-xs text-neutral-400 ">{s.name}</span>
            </div>
            <h4 className="font-medium">{s.name}</h4>
            <LevelDots n={s.level} />
          </div>
        ))}
      </div>
    </section>
  );
}