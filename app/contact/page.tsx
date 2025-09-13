// app/contact/page.tsx
import { Suspense } from "react";
import HeadComponent from "@/components/HeadComponent";
import AboutTabs from "@/components/about/AboutTabs";
import ContactClient from "./ContactClient";

export default function ContactPage() {
  return (
    <>
      <Suspense fallback={null}>
        <HeadComponent search="contact with me" />
      </Suspense>

      <Suspense fallback={<p className="p-4 text-neutral-500">Loading…</p>}>
        <ContactClient />
      </Suspense>

      <Suspense fallback={null}>
        <AboutTabs />
      </Suspense>
    </>
  );
}