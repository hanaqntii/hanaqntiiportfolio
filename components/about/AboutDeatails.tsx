import Link from "next/link";
import SkillSlider from "@/components/SkillsSlider";
import PeopleAlsoAsk from "@/components/about/PeopleAlsoAsk";
import { faqs } from "@/app/about/about.data";
import ProjectsGrid from "./ProjectsGrid";
import ProfileCarf from "../Sidebar/ProfileCarf";
import Logo from "../Logo";

export const metadata = {
  title: "Hana Ghanati – About",
  description: "Front-end developer (React/Next.js). Portfolio, skills, and contact.",
};

export default function AboutDeatails() {
  return (
    <>
      <main className="w-full max-w-[1200px] mx-auto px-4 md:px-6 mt-2 pb-16 pt-2 border-t border-neutral-400 overflow-x-clip">
        {/* موبایل: فلکس ستونی — دسکتاپ: گرید با نسبت 1.6/1 */}
        <section id="overviow" className="
          flex flex-col gap-6 scroll-mt-24
          md:grid md:gap-8 md:[grid-template-columns:1.6fr_1fr]
        ">
          {/* ستون اصلی */}
          <section id="skills" className="min-w-0 max-w-full scroll-mt-24">
            <SkillSlider />

            <article className="space-y-1 w-full max-w-full">
              <p className="text-sm text-neutral-700 underline break-all">
                https://en.wikipedia.org › wiki › Hana Ghanati
              </p>
              <Link href="wiki/hana-ghanati" className="text-xl text-blue-700 hover:underline mt-4">
                Hana Ghanati
              </Link>
              <p className="text-sm text-neutral-700">
                Hana Ghanati is a front-end developer with a background in computer engineering, UI/UX design,
                and modern web technologies. With experience in both startups and freelance projects, she
                combines technical expertise with strong design skills, building user-centered digital products.
              </p>
            </article>

            <section className="w-full max-w-full">
              <PeopleAlsoAsk items={faqs} />
            </section>

            <section id="topwork" className="w-full max-w-full scroll-mt-24">
              <ProjectsGrid />
            </section>

              <article className="space-y-1 w-full max-w-full">
              <p className="text-sm text-neutral-700 underline break-all">
                https://hanaghanati.com › about › Hana Ghanati
              </p>
              <Link href="wiki/hana-ghanati" className="text-xl text-blue-700 hover:underline mt-4">
                Hana Ghanati work Experience
              </Link>
              <p className="text-sm text-neutral-700">
                Hana Ghanati is a front-end developer with a background in computer engineering, UI/UX design,
                and modern web technologies. With experience in both startups and freelance projects, she
                combines technical expertise with strong design skills, building user-centered digital products.
              </p>
            </article>
          </section>

          {/* سایدبار: مثل قبل در دسکتاپ دیده می‌شود؛ در موبایل پنهان (زیر sm) */}
          <aside className="hidden sm:block md:block shrink-0 min-w-0 md:min-w-[18rem] md:max-w-full">
            <ProfileCarf />
          </aside>
          <Logo size={"text-xl"}/>
        </section>
      </main>
    </>
  );
}