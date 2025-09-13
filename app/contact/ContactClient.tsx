// app/contact/ContactClient.tsx
"use client";

import { useSearchParams } from "next/navigation";

export default function ContactClient() {
  const sp = useSearchParams();
  const ref = sp.get("ref");

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-semibold">Contact</h1>
      {ref && <p className="mt-2 text-sm text-neutral-500">Ref: {ref}</p>}
      {/* فرم/محتوا */}
    </main>
  );
}