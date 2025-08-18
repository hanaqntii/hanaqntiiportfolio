"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const script = "what we should know about hana?";
export default function SearchCard() {
  const [text, setText] = useState("");
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      setText(script.slice(0, i++));
      if (i > script.length) clearInterval(id);
    }, 35);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="mx-auto max-w-2xl rounded-2xl border shadow-sm p-4 md:p-6">
      <div className="flex items-center gap-3 border-b pb-3">
        <span className="text-neutral-400">🔎</span>
        <input
          value={text}
          readOnly
          className="w-full outline-none bg-transparent placeholder-neutral-400"
          placeholder="search…"
        />
        <button className="text-neutral-400">✖️</button>
      </div>

      <div className="py-4 space-y-3">
        <Link href="/about" className="flex items-center gap-3 hover:bg-neutral-50 p-2 rounded-lg">
          <span>🧑🏻‍💻</span><span>about hana</span>
        </Link>
        <Link href="/portfolio" className="flex items-center gap-3 hover:bg-neutral-50 p-2 rounded-lg">
          <span>💼</span><span>hana’s portfolio</span>
        </Link>
        <Link href="/contact" className="flex items-center gap-3 hover:bg-neutral-50 p-2 rounded-lg">
          <span>📞</span><span>contact with hana</span>
        </Link>
      </div>

      <div className="pt-2 flex gap-3">
        <a href="/Hana_Ghanati_Resume.pdf" className="rounded-md border px-4 py-2 text-sm">Hana’s resume</a>
        <Link href="/portfolio" className="rounded-md border px-4 py-2 text-sm">I’m feeling Curious</Link>
      </div>
    </div>
  );
}