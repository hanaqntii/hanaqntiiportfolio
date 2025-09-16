"use client";

import { useRouter, useSearchParams } from "next/navigation";
import AboutDeatails from "@/components/about/AboutDeatails";
import PortfolioDetails from "@/components/Skills";        
import ContactDetails from "@/components/ContactDetails";

const TABS = ["about", "portfolio", "contact"] as const;
type Tab = typeof TABS[number];

function isTab(v: string | null): v is Tab {
  return !!v && (TABS as readonly string[]).includes(v);
}

export default function AboutTabs() {
  const router = useRouter();
  const params = useSearchParams();

  const active: Tab = isTab(params.get("tab")) ? (params.get("tab") as Tab) : "about";

  const setTab = (t: Tab) => {
    router.replace(`/about?tab=${t}`, { scroll: false });
  };

  return (
    <div className="mt-3 lg:mx-16 mx-1 md:px-12">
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
              className={`py-2 -mb-px transition ${
                selected
                  ? "border-b-2 border-blue-600 text-blue-600 font-medium"
                  : "text-neutral-600 hover:text-neutral-800"
              }`}
            >
              {t[0].toUpperCase() + t.slice(1)}
            </button>
          );
        })}
      </nav>

      
      <section className="py-6">
        <div id="panel-about" role="tabpanel" hidden={active !== "about"}>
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