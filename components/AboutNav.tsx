import { div } from "framer-motion/client";
import Link from "next/link";
import Image from "next/image";
import Icon from "@/components/Icon";

// app/about/page.tsx

export default function AboutPage() {
  return (
    <div>
    <header className="border-b-1 mt-3 border-neutral-200  ">
      <div className="container h-10 flex items-center px-6  justify-between">
        <nav className="flex items-center gap-6 text-xs text-neutral-700">
          <Link href="/" className="hover:opacity-80">Home</Link>
          <Link href="/about" className="hover:opacity-80 border-b-4 py-3 border-neutral-800">About</Link>
          <Link href="/portfolio" className="hover:opacity-80">Portfolio</Link>
          <Link href="/contact" className="hover:opacity-80">Contact</Link>
        </nav>
      </div>
    </header>
    </div>
  )
}
   