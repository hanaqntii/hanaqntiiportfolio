"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const script = "what we should know about hana?";

// 🔴 فلگ ماژول‌-اسکوپ (خارج از کامپوننت)
let hasTypedOnce = false;

export default function SearchCard() {
  const [text, setText] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    // اگر قبلاً در همین سشن (بدون رفرش) اجرا شده:
    if (hasTypedOnce) {
      setText(script);
      setShowSuggestions(true);
      return; // دیگر انیمیشن اجرا نکن
    }

    // بار اول در این سشن → انیمیشن تایپ
    let i = 0;
    function typeChar() {
      if (i <= script.length) {
        setText(script.slice(0, i++));
        const delay = 60 + Math.random() * 60; // تاخیر رندوم طبیعی
        setTimeout(typeChar, delay);
      } else {
        setShowSuggestions(true);
        hasTypedOnce = true; // علامت‌گذاری برای این سشن
      }
    }

    typeChar();
  }, []);

  return (
    <div className="mx-auto max-w-2xl rounded-2xl border shadow-sm p-4 md:p-6 md:pt-3 md:pb-0 bg-white border-neutral-200 shadow-card">
      <div className="flex items-center gap-3">
        <span className="text-neutral-400">🔎</span>
        <input
          value={text}
          readOnly
          aria-label="search"
          className="w-full outline-none bg-transparent placeholder-neutral-700 text-sm"
          placeholder="search…"
        />
        <button
          className="text-neutral-700"
          onClick={() => { setText(""); setShowSuggestions(false); /* عمداً فلگ رو دست نمی‌زنیم */ }}
          aria-label="clear"
        >
          ✖️
        </button>
      </div>

      <div
        className={`overflow-hidden transition-all duration-1000 border-t pt-2 border-neutral-200 ${
          showSuggestions ? "max-h-[500px] opacity-100 mt-4" : "max-h-0 opacity-0 mt-0"
        }`}
      >
        <div className="space-y-3">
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

        <div className="pt-3 flex gap-3 md:pb-6">
          <a href="/Hana_Ghanati_Resume.pdf" className="rounded-md border border-neutral-200 px-4 py-2 text-sm">
            Hana’s resume
          </a>
          <Link href="/portfolio" className="rounded-md border border-neutral-200 px-4 py-2 text-sm">
            I’m feeling Curious
          </Link>
        </div>
      </div>
    </div>
  );
}