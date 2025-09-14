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
    <div className={`mx-auto  w-auto md:w-1/2  max-w-6xl p-6 md:pt-3  border shadow-sm   md:pb-0 bg-white border-neutral-200 shadow-card ${
          showSuggestions ? " rounded-2xl " : " rounded-full "
        }`} >
      <div className="flex items-center gap-3">
        <span className="text-neutral-400 shrink-0"><Icon name="search"/></span>
        <input 
        id="site-search"
        type="search"
          value={text}
          readOnly
          aria-label="search"
          className=" flex-1 min-w-0 outline-none bg-transparent placeholder-neutral-700 text-sm"
          placeholder="search…"
        />
        <button
          className="text-neutral-700 shrink-0 "
        >
          ✖️
        </button>
      </div>

      <div role="region" aria-label="Quick links"
        className={`overflow-hidden transition-all duration-1000 border-t pt-2 border-neutral-200 ${
          showSuggestions ? "max-h-[500px]  opacity-100 mt-4" : "max-h-0 opacity-0 mt-0"
        }`}
      >
        <div className="space-y-3">
          <Link href="/about?tab=about" className="flex  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-300 items-center gap-3 hover:bg-neutral-50 p-2 rounded-lg">
            <div className=" rounded-full overflow-hidden border border-neutral-200">
                       <Image src="/hanagh.jpeg" alt="Hana" width={42} height={42}/>
                     </div><span>about hana</span>
          </Link>
          <Link href="/about?tab=portfolio" className="flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-300 items-center gap-3 hover:bg-neutral-50 p-2 rounded-lg">
            <Icon name="badge" className="text-neutral-200"/><span>hana’s portfolio</span>
          </Link>
          <Link href="/about?tab=contact" className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-300 gap-3 hover:bg-neutral-50 p-2 rounded-lg">
            <Icon name="phone" className="text-neutral-200"/><span>contact with hana</span>
          </Link>
        </div>

        <div className="pt-3 flex justify-center  gap-3 md:pb-6">
          <a href="/Hana_Ghanati_Resume.pdf" className="rounded-md text-xs sm:text-base  border-neutral-50 bg-neutral-50 px-4 py-2  hover:shadow-md  border hover:border-neutral-200">
            Hana’s resume
          </a>
          <Link href="/about?tab=portfolio" className="rounded-md border-neutral-50 text-xs sm:text-base  bg-neutral-50 px-4 py-2  hover:shadow-md border hover:border-neutral-200">
            I’m feeling Curious
          </Link>
        </div>
      </div>
    </div>
  );
}