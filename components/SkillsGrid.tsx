// components/SkillsGrid.tsx
"use client";
import Image from "next/image";
import Icon from "@/components/Icon";
import { skills } from "@/app/about/about.data";

function LevelDots({ n }: { n: number }) {
  return (
    <div className="flex gap-1 mt-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`h-1.5 w-6 rounded-full ${
            i < n ? "bg-neutral-800" : "bg-neutral-300"
          }`}
        />
      ))}
    </div>
  );
}

export default function SkillsGrid() {
  return (
    <section className="w-full">
      <div className="mb-6 flex items-center justify-between border-b-1 border-neutral-200">
        <h3 className="font-semibold text-xl mb-5 pt-5  text-neutral-800 ">
          Skills she have<Icon name="more_vert" className="text-neutral-900" />
        </h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {skills.map((s) => (
          <div
            key={s.name}
            className=" bg-white p-4 flex flex-col items-center"
          >
            <div className="relative w-20 h-20 mb-3">
              <Image
                src={`/skillicon/${s.name}.svg`}
                alt={`${s.name} logo`}
                fill
                className="object-contain"
              />
            </div>
            <h4 className="font-medium capitalize">{s.name}</h4>
            <LevelDots n={s.level} />
          </div>
        ))}
      </div>
    </section>
  );
}