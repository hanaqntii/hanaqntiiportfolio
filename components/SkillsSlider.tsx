// SkillsCarousel.tsx
"use client";
import Image from "next/image";
import Icon from "@/components/Icon";
import { skills } from "@/app/about/about.data";
function LevelDots({ n }: { n: number }) {
  return (
    <div className="flex gap-1 mt-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={`h-1.5 w-6 rounded-full ${i < n ? "bg-neutral-800" : "bg-neutral-300"}`} />
      ))}
    </div>
  );
}

export default function SkillsCarousel() {
  return (
    <section className="w-full max-w-xl min-w-0"> {/* عرض صفحه ثابت */}
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold text-xl">
          Skills <Icon name="more_vert" className="text-neutral-900" />
        </h3>
      </div>

      {/* ظرف جلوگیری از اورفلو سراسری */}
      <div className=" overflow-x-hidden w-full max-w-full min-w-0">
        {/* اسکرولر افقی داخل همین ظرف */}
        <div className="flex flex-nowrap gap-4 w-full min-w-0
                        overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar pb-2">
          {skills.map((s) => (
            <div
              key={s.name}
              className="snap-start 
                         min-w-[10rem] sm:min-w-[10rem] md:min-w-[10rem] lg:min-w-[9rem]
                         rounded-xl border border-neutral-200 bg-white p-4"
            >
              <div className=" relative w-20 h-20 rounded-lg  mb-3 grid place-items-center">
                <Image src={`/skillicon/${s.name}.svg`} alt={`${s.name} logo`} fill className="mb-6 object-contain" />
              </div>
              <h4 className="font-medium capitalize">{s.name}</h4>
              <LevelDots n={s.level} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}