// app/wiki/hana-ghanati/page.tsx
import Image from "next/image";
import Link from "next/link";



export default function WikiCard() {
  return (
    <main className=" w-full py-10 ">
      <section className="grid gap-8 md:grid-cols-[1.6fr_1fr]">
        <section className="space-y-8">
          <header>
            <Image src="/Wikipedia.png" alt="wikipedia logo" width={200} height={200} />
            <h1 className="text-3xl font-semibold tracking-tight border-b mt-5 border-neutral-400">Hana Ghanati</h1>
            <p className="mt-2 text-neutral-700">
              Front-end developer (React/Next.js) & UI/UX designer.
               Started in 2014 with HTML/CSS, later JavaScript and modern React/Next.js.
              Focus on clean UI, accessibility, and performance. Building case studies and open-source.
            </p>
          </header>
          <div>
            <h2 className="mb-3 text-xl font-semibold">Timeline</h2>
            <ul className="space-y-3 text-sm">
              <li><b>2010–2014</b> — Azad University of Kashan</li>
              <li><b>2014–2019</b> — HTML/CSS → JS fundamentals</li>
              <li><b>2020–Now</b> — React/Next.js, design systems, case studies</li>
            </ul>
          </div>
        </section>

        {/* SIDEBAR (Infobox) */}
        <aside className="h-fit  border border-neutral-200">
          <div className="p-4">
            <div className="mb-4 grid place-items-center">
              <div className="relative h-28 w-28 overflow-hidden  bg-neutral-100">
                <Image src="/hanagh.jpeg" alt="Hana avatar" fill className="object-cover" />
              </div>
            </div>

            <h3 className="text-lg font-semibold">Hana Ghanati</h3>
            <p className="text-sm text-neutral-600">Front-end Dev & UI/UX</p>

            <hr className="my-4 border-neutral-200" />

            <dl className="space-y-2 text-sm">
              <div className="flex gap-2">
                <dt className="w-28 text-neutral-500">Born</dt>
                <dd>23 Apr 1991 · Qom, IR</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-28 text-neutral-500">Education</dt>
                <dd>Azad University of Kashan</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-28 text-neutral-500">Stack</dt>
                <dd>React, Next.js, TS, Tailwind</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-28 text-neutral-500">Profiles</dt>
                <dd className="flex gap-2">
                  <Link href="https://github.com/hanaqntii" className="underline">GitHub</Link>
                  <Link href="https://linkedin.com/in/hanaqntii" className="underline">LinkedIn</Link>
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </section>
    </main>
  );
}