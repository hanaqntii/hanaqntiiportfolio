// app/about/page.tsx
import Link from "next/link";
import Image from "next/image";
import Icon from "@/components/Icon";
import AboutNav from "@/components/AboutNav";
import AskItem from "@/components/AskItem";

export default function AboutPage() {
  return (
    <main className="mx-auto  max-w-6xl px-4 py-8 md:px-8">
      {/* ستون چپ: نتایج جستجو */}
      <section className="grid gap-8 md:grid-cols-[1.6fr_1fr] "> 
      <section className="space-y-6 ">
        {/* مسیر/بریدرامب + سرچ‌بار کوچک بالای صفحه */}
        <div className="rounded-full border mb-0  border-neutral-200 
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
        <article className="space-y-1  ml-6">
          <Link href="#" className="text-sm text-neutral-700 underline ">https://en.wikipedia.org › wiki › Hana Ghanati</Link>
          <h2 className="text-xl text-blue-700 hover:underline mt-4">Hana Ghanati – wikipedia</h2>
          <p className="text-sm text-neutral-700">
            Front-end developer & UI/UX designer. Experienced with React, Next.js and TypeScript…
          </p>
        </article>

        {/* People also ask */}
        <div className="overflow-hidden pl-2">
        <div className="px-4 py-3 font-medium">People also ask</div>
        <AskItem question="How can we contact with Hana?">
    Use the contact page or email: me@example.com
  </AskItem>
  <AskItem question="What are Hana’s top skills?">
    React, Next.js, TypeScript, UI design.
  </AskItem>
  <AskItem question="What is Hana’s plan for next year?">
    More case studies and open-source.
  </AskItem>
</div>
        {/* بخش‌های نمایشی دیگر (قابل تکمیل بعداً) */}
        <section className="space-y-2 ml-6">
          <h3 className="font-semibold">Top Work</h3>
          <div className="grid grid-cols-3 gap-3">
            <div className="h-20 rounded-lg bg-neutral-200" />
            <div className="h-20 rounded-lg bg-neutral-200" />
            <div className="h-20 rounded-lg bg-neutral-200" />
          </div>
        </section>

        <section className="space-y-2 ml-6">
          <h3 className="font-semibold">Social Media Link</h3>
          <div className="flex gap-3">
            <div className="h-10 w-16 rounded-lg bg-neutral-200" />
            <div className="h-10 w-16 rounded-lg bg-neutral-200" />
            <div className="h-10 w-16 rounded-lg bg-neutral-200" />
          </div>
        </section> 
        </section>
         <aside className="h-fit  rounded-2xl  p-1 sticky top-32">
        {/* گالری کوچک بالا */}
        <div className="grid grid-cols-9 gap-1 grid-rows-2  ">
          <div className="col-span-3 row-span-2 rounded-tl-xl bg-neutral-200 " />
          <div className="h-34 col-span-4  bg-neutral-200" />
          <div className="h-34 col-span-2 rounded-tr-xl bg-neutral-200" />
          <div className="h-34  col-span-3  bg-neutral-200" />
          <div className="h-34  col-span-3 bg-neutral-200" />
        </div>
        <div className="border border-neutral-200 rounded-b-lg p-4 ">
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
        </div>
      </aside>
      </section>

      {/* ستون راست: Knowledge Panel */}
     
    </main>
  );
}