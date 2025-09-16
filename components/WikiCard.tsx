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
              Hana (Fatemeh) Ghanati (born April 23, 1991) is a front-end developer from Qom, Iran. She studied Mathematics and Physics in high school and later earned a degree in Computer Engineering (Hardware) from Azad University of Kashan in 2015.

After graduation, she pursued her passion for programming through self-study on YouTube, learning HTML, CSS, and web fundamentals. Shortly after, she joined the software company Fasaav, contributing to Foodila, the first online food ordering platform in Qom. During this period, she began learning JavaScript and advanced her coding skills.

Her growing interest in UI/UX design led her to attend professional courses in Adobe Photoshop, Illustrator, After Effects, and Adobe XD at Invers School and Tehran Technical Complex. Following the acquisition of Foodila by Delino, she ended her collaboration with Fasaav and shifted focus toward UI/UX. She completed a specialized UI/UX program at Shahid Beheshti University in Tehran, earning certification from Jahesh Academy, and began designing with Figma, converting interfaces into code using HTML, CSS, and JavaScript.

In 2016, Hana joined the startup Karavan in Qom as a front-end developer and designer. After a year, she moved to Tehran and worked at Parande Abi. Following that role, she transitioned to freelance work, where she focused on UI design with Figma and later expanded into React and Next.js, developing a range of freelance and personal projects, including dashboards, e-commerce sites, and portfolio platforms.

Her main technical stack includes React, Next.js, TypeScript, Tailwind CSS, Figma, and Adobe Creative Suite.

Beyond technology, Hana has also pursued her passion for art and watercolor painting, which she continues to practice professionally alongside her career in front-end development.

            </p>
          </header>
          <div>
            <h2 className="mb-3 text-xl font-semibold">Timeline</h2>
            <ul className="space-y-3 text-sm">
              <li><b>2011–2015</b> — Azad University of Kashan</li>
              <li><b>2016–2019</b> — HTML/CSS → JS fundamentals</li>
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
            <p className="text-sm text-neutral-600">Hana Ghanati is a front-end developer with a background in computer engineering, UI/UX design, and modern web technologies. With experience in both startups and freelance projects, she combines technical expertise with strong design skills, building user-centered digital products.</p>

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