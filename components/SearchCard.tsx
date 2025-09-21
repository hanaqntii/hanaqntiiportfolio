"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
import Image from "next/image";

const script = "what we should know about hana?";
let hasTypedOnce = false;

export default function SearchCard() {
  const [text, setText] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      setText(script);
      setShowSuggestions(true);
      hasTypedOnce = true;
      return;
    }
    if (hasTypedOnce) {
      setText(script);
      setShowSuggestions(true);
      return;
    }
    let i = 0, t: number;
    const typeChar = () => {
      if (i <= script.length) {
        setText(script.slice(0, i++));
        const delay = 30 + Math.random() * 20;
        t = window.setTimeout(typeChar, delay);
      } else {
        setShowSuggestions(true);
        hasTypedOnce = true;
      }
    };
    typeChar();
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className={`mx-auto w-full max-w-[680px] pt-1 px-3 md:px-6  border shadow-sm bg-white border-neutral-200 shadow-card
      focus-within:ring-2 focus-within:ring-neutral-200
      ${showSuggestions ? "rounded-2xl" : "rounded-full"}`}
    >
      {/* نوار سرچ */}
      <div className="flex items-center gap-3 h-12 md:h-10">
        <span className="text-neutral-400 shrink-0 text-xl md:text-base">
          <Icon name="search " className="pt-2" />
        </span>

        <input
          id="site-search"
          type="search"
          value={text}
          readOnly
          aria-label="search"
          className="flex-1 min-w-0 bg-transparent outline-none placeholder-neutral-500
                     text-base md:text-sm leading-none"
          placeholder="Search Hana…"
        />

        <button className="text-neutral-700 shrink-0 text-lg md:text-base">
          ✖️
        </button>
      </div>

      {/* پیشنهادها/لینک‌ها */}
      <div
        role="region"
        aria-label="Quick links"
        className={`overflow-hidden transition-all duration-700 border-t pt-2 border-neutral-200
        ${showSuggestions ? "max-h-[500px] opacity-100 mt-4" : "max-h-0 opacity-0 mt-0"}`}
      >
        <div className="space-y-3">
          <Link
            href="/about?tab=about"
            className="flex items-center gap-3 hover:bg-neutral-50 p-2 rounded-lg
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-300"
          >
            <span className="rounded-full overflow-hidden border border-neutral-200 w-10 h-10">
              <Image src="/hanagh.jpeg" alt="Hana" width={40} height={40} />
            </span>
            <span className="text-sm md:text-base">about hana</span>
          </Link>

          <Link
            href="/about?tab=portfolio"
            className="flex items-center gap-3 hover:bg-neutral-50 p-2 rounded-lg
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-300"
          >
            <Icon name="badge" className="text-neutral-200" />
            <span className="text-sm md:text-base">hana’s portfolio</span>
          </Link>

          <Link
            href="/about?tab=contact"
            className="flex items-center gap-3 hover:bg-neutral-50 p-2 rounded-lg
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-300"
          >
            <Icon name="phone" className="text-neutral-200" />
            <span className="text-sm md:text-base">contact with hana</span>
          </Link>
        </div>

        <div className="pt-3 flex justify-center gap-3 md:pb-6">
          <a
            href="/resume.pdf"
            className="rounded-md border-neutral-50 bg-neutral-50 px-4 py-2 text-sm md:text-base
                       hover:shadow-md border hover:border-neutral-200"
          >
            Hana’s resume
          </a>
          <Link
            href="/about?tab=portfolio"
            className="rounded-md border-neutral-50 bg-neutral-50 px-4 py-2 text-sm md:text-base
                       hover:shadow-md border hover:border-neutral-200"
          >
            I’m feeling Curious
          </Link>
        </div>
      </div>
    </div>
  );
}