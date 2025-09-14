"use client";

import { Suspense } from "react";
import HeadComponent from "@/components/HeadComponent";
import AboutTabs from "@/components/about/AboutTabs";

export default function AboutPage() {
  return (
    <>
      <HeadComponent search="hana portfolio" />
      <main className="max-w-6xl px-4 py-8">
        <Suspense fallback={<p className="text-neutral-500">Loading tabs…</p>}>
          <AboutTabs />
        </Suspense>
      </main>
    </>
  );
}