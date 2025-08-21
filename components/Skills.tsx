// components/AboutSkills.tsx
"use client";
import { useState } from "react";
import SkillSlider from "@/components/SkillsSlider";

type Tab = "graphic" | "frontend";

function PlaceholderCard() {
  return (
    <div className="rounded-xl border border-neutral-200 p-3">
      <div className="aspect-video w-full rounded-md bg-neutral-100" />
      <div className="mt-3 h-3 w-24 rounded bg-neutral-200" />
      <div className="mt-2 h-3 w-36 rounded bg-neutral-200" />
    </div>
  );
}

export default function AboutSkills() {
  const [tab, setTab] = useState<Tab>("graphic");

  return (
    <section className="w-full">
      {/* Skills */}
      <div className="mt-8">
        <h3 className="mb-3 text-[13px] text-neutral-600">What Skills I have</h3>
        <div className="rounded-xl p-5">
          {/* اسلایدر مهارت‌ها */}
          <SkillSlider />
        </div>
      </div>

      {/* Recent Work */}
      <div className="mt-10">
        <h3 className="mb-3 text-[13px] text-neutral-600">My Recent Work</h3>

        {/* تب‌ها */}
        <div className="flex items-center gap-8 border-b border-neutral-200">
          {[
            { k: "graphic", label: "Graphic Design" },
            { k: "frontend", label: "FrontEnd Development" },
          ].map((t) => (
            <button
              key={t.k}
              onClick={() => setTab(t.k as Tab)}
              className={`relative pb-3 text-sm ${
                tab === (t.k as Tab)
                  ? "text-neutral-900"
                  : "text-neutral-500 hover:text-neutral-800"
              }`}
            >
              {t.label}
              {tab === (t.k as Tab) && (
                <span className="absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full bg-blue-600" />
              )}
            </button>
          ))}
        </div>

        {/* کارت‌ها */}
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <PlaceholderCard key={i} />
          ))}
        </div>
      </div>

      {/* Client’s review */}
      <div className="mt-10">
        <div className="mb-3 flex items-center gap-2 text-[13px] text-neutral-600">
          <span>📰</span>
          <span>Client’s review</span>
          <span className="text-neutral-400">⋯</span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="grid grid-cols-[56px_1fr] items-start gap-4 rounded-xl border border-neutral-200 p-4">
            <div className="h-14 w-14 rounded-lg bg-neutral-200" />
            <ul className="list-disc pl-4 text-sm text-neutral-700">
              <li>To request a quote or want to meet up for coffee</li>
              <li>
                Contact me directly or fill out the form and I will get back to
                you soon
              </li>
            </ul>
          </div>
          <div className="grid grid-cols-[56px_1fr] items-start gap-4 rounded-xl border border-neutral-200 p-4">
            <div className="h-14 w-14 rounded-lg bg-neutral-200" />
            <ul className="list-disc pl-4 text-sm text-neutral-700">
              <li>To request a quote or want to meet up for coffee</li>
              <li>
                Contact me directly or fill out the form and I will get back to
                you soon
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}