"use client";

import Link from "next/link";
import Icon from "../Icon";
import { Topwork } from "@/app/data/projects";

export default function ProjectsGrid() {
  const items = Topwork.slice(0, 3); // فقط سه تا

  return (
    <section className="space-y-2">
      <div className="flex items-center gap-2 ">
        <h3 className="font-semibold text-xl">Top Work</h3>
        <Icon name="more_vert" className="text-neutral-900" />
      </div>

      <ul
        role="list"
        className="divide-y divide-neutral-300 rounded-2xl bg-white/0"
      >
        {items.map((p) => (
          <li key={p.title} className="py-4">
            <Link
              href={p.href || "#"}
              className="group flex gap-4 rounded-xl px-2 py-1 hover:bg-neutral-50 dark:hover:bg-neutral-900/40"
            >
              {/* thumbnail */}
              <div className="relative w-36 h-24 md:w-48 md:h-28 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                {/* اگر فیلد تصویرت چیز دیگری است، اینجا مطابقش کن */}
                <img
                  src={p.image || "/placeholder.jpg"}
                  alt={p.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* متن */}
              <div className="min-w-0">
                <h4 className="text-base md:text-lg font-medium text-blue-500 group-hover:underline line-clamp-2">
                  {p.title}
                </h4>

                {/* متادیتا: سورس/کلاینت • تاریخ/تِک */}
                <p className="mt-1 text-xs text-neutral-500">
                  
                  {p.date ? ` · ${p.date}` : ""}
                </p>

                {/* اسنیپت */}
                <p className="mt-2 text-sm text-neutral-700 line-clamp-2">
                 
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {/* View all */}
     {/* View all */}
{/* View all با خط */}
<div className="relative flex items-center justify-center my-6">
  {/* خط */}
  <div className="absolute inset-0 flex items-center">
    <div className="w-full border-t border-neutral-300 "></div>
  </div>

  {/* دکمه وسط خط */}
  <div className="relative z-10 px-3 ">
    <Link
      href="/portfolio"
      className="inline-flex items-center justify-center rounded-full px-5 py-2
                 bg-neutral-300 hover:bg-neutral-200 text-sm font-medium text-neutral-900
                "
    >
      View all <span className="ml-2">›</span>
    </Link>
  </div>
</div>
    </section>
  );
}