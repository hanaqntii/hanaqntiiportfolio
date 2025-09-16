"use client";
import { skills } from "@/app/about/about.data";



export default function SkillsCircles() {
  return (
    <section className="mx-auto max-w-5xl py-10">
      <h2 className="text-2xl font-semibold mb-6">Skills</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8">
        {skills.map((s) => (
          <div key={s.name} className="relative flex flex-col items-center">
            
            {/* لوگوی بزرگ کم‌رنگ */}
            <img
              src={`/skillicon/${s.name}.svg`}
              alt={`${s.name} logo`}
              className="w-24 h-24 object-contain  "
            />

            {/* حلقه درصد روی گوشه پایین چپ */}
            <div
              className="absolute -bottom-0.5 -left-1 size-16 rounded-full grid place-items-center"
              style={{
                background: `conic-gradient(${s.color} ${s.value * 3.6}deg, transparent 0)`,
              }}
            >
              <div className="absolute inset-2 rounded-full bg-white flex items-center justify-center">
                <span className="text-xs font-semibold">
                  {s.value}%
                </span>
              </div>
            </div>

            {/* نام اسکیل */}
            <p className="mt-3 text-sm text-neutral-300">{s.name.toUpperCase()}</p>
          </div>
        ))}
      </div>
    </section>
  );
}