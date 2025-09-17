"use client";
import { skills } from "@/app/about/about.data";



export default function SkillsCircles() {
  return (
    <section className=" border-t-2 border-neutral-200  max-w-5xl  p-10">
    
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5  gap-8">
        {skills.map((s) => (
          <div key={s.name} className="relative flex flex-col  shadow-sm rounded-3xl w-40 h-40 border-2 border-neutral-200 mb-5 items-center">
            
            {/* لوگوی بزرگ کم‌رنگ */}
             <p className=" text-xl my-15 font-semibold text-neutral-700">{s.name.toUpperCase()}</p>
            {/* حلقه درصد روی گوشه پایین چپ */}
            <div
              className="absolute -bottom-8 size-16 rounded-full grid place-items-center"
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
         
          </div>
        ))}
      </div>
    </section>
  );
}