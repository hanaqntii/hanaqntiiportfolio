"use client";
import { useState } from "react";
import Image from "next/image";
import SocialLink from "@/components/SocialLink";

export default function ContactDetails() {
  const [status, setStatus] = useState<"idle"|"loading"|"ok"|"err">("idle");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  const form = e.currentTarget as HTMLFormElement; 
  const fd = new FormData(form);

  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(Object.fromEntries(fd.entries())),
  });

  if (res.ok) form.reset(); 
  setStatus(res.ok ? "ok" : "err");
};

  return (
    <section className="max-w-4xl mx-auto px-4">
      <div className="grid gap-10 md:grid-cols-2 items-start">
        <div className="relative w-full hidden md:block h-full aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-100">
          <Image src="/contactpic.jpeg" alt="Contact — say hi!" fill className="object-cover" sizes="(min-width:768px) 32rem, 100vw" />
        </div>

        <div className="flex flex-col gap-5">
          <h1 className="text-3xl font-semibold text-neutral-800">Let&apos;s talk</h1>
          <p className="text-neutral-800">Fill the form—I&apos;ll reply soon.</p>

          <form onSubmit={onSubmit} className="grid gap-4">
            <input name="name" placeholder="Your name" autoComplete="name" required
              className="w-full rounded-md border border-neutral-400 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-100"/>
            <input type="email" name="email" placeholder="Your email" autoComplete="email" required
              className="w-full rounded-md border  border-neutral-400 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-100"/>
            <textarea name="message" placeholder="Your message" minLength={5} required
              className="w-full min-h-[140px]  border-neutral-400 rounded-md border px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-100"/>

            {/* Honeypot (پنهان) */}
            <input name="website" tabIndex={-1} autoComplete="off" className="hidden" />

            <button
              type="submit"
              disabled={status==="loading"}
              className="inline-flex items-center w-fit rounded-md border border-blue-600 bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60"
            >
              {status==="loading" ? "Sending…" : "Send message"}
            </button>

            {status==="ok" && <p className="text-green-700 text-sm">Thanks! Sent ✅</p>}
            {status==="err" && <p className="text-red-600 text-sm">Oops, try again.</p>}
          </form>

          <div className="pt-4"><SocialLink /></div>
        </div>
      </div>
    </section>
  );
}