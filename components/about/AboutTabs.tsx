"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CelebrityPanel as Celeb, type CelebrityPanelProps } from "@/components/Celeb";
import AboutDeatails from "@/components/about/AboutDeatails";
import PortfolioDetails from "@/components/Skills";
import ContactDetails from "@/components/ContactDetails";

const TABS = ["about", "portfolio", "contact"] as const;
type Tab = typeof TABS[number];
const isTab = (v: string | null): v is Tab => !!v && (TABS as readonly string[]).includes(v);

const celebData: CelebrityPanelProps = {
  images: [
    { src: "/hanas/p1.jpg", alt: "Portrait" },
    { src: "/hanas/p2.jpg", alt: "Interview" },
    { src: "/hanas/p3.jpg", alt: "Close-up" },
  ],
  article: {
    image: "/hanas/pic3.jpg",
  },
  stats: [{ label: "Age", value: "34 years", sub: "Ordibehesht 3, 1370" }],
};

export default function AboutTabs() {
  const router = useRouter();
  const params = useSearchParams();

  // جلوگیری از mismatch: قبل از mount، همیشه "about" رندر می‌کنیم
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const raw = params.get("tab");
  const active: Tab = mounted && isTab(raw) ? (raw as Tab) : "about";

  const setTab = (t: Tab) => router.replace(`/about?tab=${t}`, { scroll: false });

  return (
    <div className="mt-3 sm:mx-16 mx-1 md:px-12">
      <nav role="tablist" aria-label="About sections" className="flex gap-6 border-b border-neutral-200 text-sm mx-0 min-w-full sm:mx-6">
        {TABS.map((t) => {
          const selected = active === t;
          return (
            <button
              key={t}
              role="tab"
              aria-selected={selected}
              aria-controls={`panel-${t}`}
              onClick={() => setTab(t)}
              className={`py-2 -mb-px transition ${selected ? "border-b-2 border-blue-600 text-blue-600 font-medium" : "text-neutral-600 hover:text-neutral-800"}`}
            >
              {t[0].toUpperCase() + t.slice(1)}
            </button>
          );
        })}
      </nav>

      <section>
        <div id="panel-about" role="tabpanel" hidden={active !== "about"}>
          <Celeb {...celebData} />
          <AboutDeatails />
        </div>
        <div id="panel-portfolio" role="tabpanel" hidden={active !== "portfolio"}>
          <PortfolioDetails />
        </div>
        <div id="panel-contact" role="tabpanel" hidden={active !== "contact"}>
          <ContactDetails />
        </div>
      </section>
    </div>
  );
}