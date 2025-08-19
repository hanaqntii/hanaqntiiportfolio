// app/about/page.tsx
import Link from "next/link";
import Image from "next/image";
import Icon from "@/components/Icon";
import AboutNav from "@/components/AboutNav";

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 grid gap-8 md:grid-cols-[1.6fr_1fr]">
      {/* ستون چپ: نتایج جستجو */}
      <section className="space-y-6">
        {/* مسیر/بریدرامب + سرچ‌بار کوچک بالای صفحه */}
        <div className="text-xs text-neutral-500">
         
          https://hanaghanti.com › about hana › <span className="text-neutral-700">Hana Ghanati</span>
        </div>
        <div className="rounded-full border mb-0 border-neutral-200 
         px-4 py-2 flex items-center gap-2 shadow-sm ">
         
          <input
            className="w-full bg-transparent outline-none  text-sm ml-3"
            defaultValue="about hana"
            aria-label="search"
          />

          <Icon name="search" size={20} className=" text-blue-500 border-r-2 border-neutral-200 pr-2" />
          <Icon name="close" size={16} className="text-neutral-400"/>
        </div>
         <AboutNav/>

        {/* کارت نتیجه ۱ */}
        <article className="space-y-1">
          <Link href="#" className="text-sm text-blue-700 underline">https://en.wikipedia.org › wiki › Hana Ghanati</Link>
          <h2 className="text-xl text-blue-700 hover:underline">Hana Ghanati – wikipedia</h2>
          <p className="text-sm text-neutral-700">
            Front-end developer & UI/UX designer. Experienced with React, Next.js and TypeScript…
          </p>
        </article>

        {/* People also ask */}
        <div className="rounded-xl">
          <div className="px-4 py-3 font-medium">People also ask</div>
          <hr  className="text-neutral-300"/>
          <details className="px-4 py-3 hover:bg-neutral-50">
            <summary className="cursor-pointer text-sm">How can we contact with Hana?</summary>
            <p className="mt-2 text-sm text-neutral-700">Use the contact page or email: me@example.com</p>
          </details>
          <hr className="text-neutral-300"/>
          <details className="px-4 py-3 hover:bg-neutral-50">
            <summary className="cursor-pointer text-sm">What are Hana’s top skills?</summary>
            <p className="mt-2 text-sm text-neutral-700">React, Next.js, TypeScript, UI design.</p>
          </details>
          <hr className="text-neutral-300"/>
          <details className="px-4 py-3 hover:bg-neutral-50">
            <summary className="cursor-pointer text-sm">What is Hana’s plan for next year?</summary>
            <p className="mt-2 text-sm text-neutral-700">More case studies and open-source.</p>
          </details>
        </div>

        {/* بخش‌های نمایشی دیگر (قابل تکمیل بعداً) */}
        <section className="space-y-2">
          <h3 className="font-semibold">Top Work</h3>
          <div className="grid grid-cols-3 gap-3">
            <div className="h-20 rounded-lg bg-neutral-200" />
            <div className="h-20 rounded-lg bg-neutral-200" />
            <div className="h-20 rounded-lg bg-neutral-200" />
          </div>
        </section>

        <section className="space-y-2">
          <h3 className="font-semibold">Social Media Link</h3>
          <div className="flex gap-3">
            <div className="h-10 w-16 rounded-lg bg-neutral-200" />
            <div className="h-10 w-16 rounded-lg bg-neutral-200" />
            <div className="h-10 w-16 rounded-lg bg-neutral-200" />
          </div>
        </section>
      </section>

      {/* ستون راست: Knowledge Panel */}
      <aside className="h-fit rounded-2xl border border-neutral-300 shadow-sm p-4">
        {/* گالری کوچک بالا */}
        <div className="grid grid-cols-9 gap-1 grid-rows-2 mb-3">
          <div className="col-span-3 row-span-2 rounded-l-xl bg-neutral-200 " />
          <div className="h-34 col-span-4  bg-neutral-200" />
          <div className="h-34 col-span-2 rounded-tr-xl bg-neutral-200" />
          <div className="h-34  col-span-3  bg-neutral-200" />
          <div className="h-34 rounded-br-xl  col-span-3 bg-neutral-200" />
        </div>

        <h3 className="text-2xl ">Hana Ghanati</h3>
        <p className="text-sm text-neutral-600">Front End Developer & UI/UX designer</p>

        <hr className="my-4  text-neutral-200" />

        <p className="text-sm leading-6 text-neutral-800">
          I started programming in 2014 with HTML/CSS and later JavaScript… (بیو کوتاه).
        </p>

        <hr className="my-4 text-neutral-200" />

        <dl className="space-y-2 text-sm">
          <div className="flex gap-2">
            <dt className="w-28 text-neutral-500">Born</dt>
            <dd>23 April 1991 · Qom, Iran</dd>
          </div>
          <div className="flex gap-2">
            <dt className="w-28 text-neutral-500">Education</dt>
            <dd>Azad University of Kashan (2010–2014)</dd>
          </div>
          <div className="flex gap-2">
            <dt className="w-28 text-neutral-500">Skills</dt>
            <dd>React, Next.js, TypeScript, UI</dd>
          </div>
          <div className="flex gap-2">
            <dt className="w-28 text-neutral-500">Profiles</dt>
            <dd className="flex gap-2">
              <span className="h-6 w-6 rounded bg-neutral-200 inline-block" />
              <span className="h-6 w-6 rounded bg-neutral-200 inline-block" />
              <span className="h-6 w-6 rounded bg-neutral-200 inline-block" />
            </dd>
          </div>
        </dl>
      </aside>
    </main>
  );
}