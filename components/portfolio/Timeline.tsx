"use client";
import { useEffect, useRef, useState } from "react";

type Item = { title: string; period: string; body: string; color: string };
const items: Item[] = [
  { title: "Front-End (React) Dev", period: "2020–Now", body: "Next.js, React, UI", color: "#ef4444" },
  { title: "UI Designer & Front-End Dev", period: "2017–2019", body: "Design systems, Figma", color: "#22c55e" },
  { title: "UI/UX Designer & Front-End Dev", period: "2015–2016", body: "HTML/CSS/JS basics", color: "#ef4444" },
  { title: "Junior Front-End Dev", period: "2010–2015", body: "CS student", color: "#3b82f6" },
  { title: "Intern", period: "2015–2016", body: "HTML/CSS/JS basics", color: "#eab308" },
  { title: "Bachelor", period: "2010–2015", body: "CS student", color: "#22c55e" },
];

export default function Timeline() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const firstDotRef = useRef<HTMLSpanElement>(null);
  const lastDotRef = useRef<HTMLSpanElement>(null);
  const [rail, setRail] = useState<{ top: number; height: number } | null>(null);

  useEffect(() => {
    const calc = () => {
      if (!wrapRef.current || !firstDotRef.current || !lastDotRef.current) return;
      const wrapTop = wrapRef.current.getBoundingClientRect().top + window.scrollY;
      const f = firstDotRef.current.getBoundingClientRect();
      const l = lastDotRef.current.getBoundingClientRect();
      const fCenter = f.top + window.scrollY + f.height / 2;
      const lCenter = l.top + window.scrollY + l.height / 2;
      const r = l.height / 2; // 8px
      setRail({ top: fCenter - wrapTop, height: (lCenter-r) - fCenter });
    };
    calc();
    const onResize = () => calc();
    window.addEventListener("resize", onResize);
    const id = setTimeout(calc, 0);
    return () => {
      window.removeEventListener("resize", onResize);
      clearTimeout(id);
    };
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-2xl font-semibold mb-12 text-center">Education & Experience</h2>

      <div ref={wrapRef} className="relative overflow-hidden">
        {/* ریل سراسری */}
        <div
          className={`pointer-events-none absolute left-1/2 -translate-x-1/2 w-0.5 bg-neutral-200 transition-[top,height] duration-300 ${rail ? "opacity-100" : "opacity-0"}`}
          style={rail ? { top: rail.top, height: rail.height } as React.CSSProperties : undefined}
          aria-hidden
        />

        <div className="space-y-10">
          {items.map((it, i) => {
            const left = i % 2 === 0;
            const isFirst = i === 0;
            const isLast = i === items.length - 1;
            return (
              <div
                key={i}
                className="relative grid grid-cols-1 md:grid-cols-[1fr_40px_1fr] items-center gap-6"
              >
                {/* کارت */}
                <div className={`${left ? "" : "md:col-start-3 md:self-center absolute w-full px-5"}`}>
                  <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
                    <h3 className="font-semibold">{it.title}</h3>
                    <p className="mt-2 text-sm text-neutral-600">{it.body}</p>
                  </div>
                </div>

                {/* ستون وسط: دایره + تاریخ */}
                <div className="relative md:col-start-2 h-24">
                  {/* دایره */}
                  <span
                    ref={isFirst ? firstDotRef : isLast ? lastDotRef : undefined}
                    className="  absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-4 w-4 rounded-full "
                    style={{ backgroundColor: it.color }}
                    aria-hidden
                  />
                  {/* تاریخ */}
                  <span
                    className="absolute top-1/2 -translate-y-1/2 hidden md:block text-xs px-2 py-0.5 rounded"
                    style={{
                      backgroundColor: `${it.color}22`,
                      color: it.color,
                      [left ? "right" : "left"]: "calc(100% + 10px)",
                    } as React.CSSProperties}
                  >
                    {it.period}
                  </span>
                </div>

                {/* موبایل: تاریخ زیر کارت */}
                <div className="md:hidden -mt-4">
                  <span
                    className="inline-block text-xs px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: `${it.color}22`, color: it.color }}
                  >
                    {it.period}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}