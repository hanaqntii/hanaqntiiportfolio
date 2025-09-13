
import Link from "next/link";
import SkillSlider from "@/components/SkillsSlider";
import SocialLink from "@/components/SocialLink";
import PeopleAlsoAsk from "@/components/about/PeopleAlsoAsk";
import {faqs} from "@/app/about/about.data"
import ProjectsGrid from "./ProjectsGrid";
import ProfileCarf from "../Sidebar/ProfileCarf";
export const metadata = {
  title: "Hana Ghanati – About",
  description: "Front-end developer (React/Next.js). Portfolio, skills, and contact.",
};

export default function AboutDeatails() {
   
  return (
    
    <>
    <main className=" max-w-7xl  mt-10 lg:px-8 pb-16">

      <section className="grid gap-8 md:grid-cols-[1.6fr_1fr]">

        <section className="space-y-6  ">
          
          <article className="space-y-1 ">
            <p
             
              className="text-sm text-neutral-700 underline"
            >
              https://en.wikipedia.org › wiki › Hana Ghanati
            </p>
            <Link href="wiki/hana-ghanati" className="text-xl text-blue-700 hover:underline mt-4">
              Hana Ghanati
            </Link>
            <p className="text-sm text-neutral-700">
              Front-end developer & UI/UX designer. Experienced with React, Next.js and
              TypeScript…
            </p>
          </article>
          <SkillSlider/>
          <PeopleAlsoAsk items={faqs} />
        <article className="space-y-1 ml-6">
            <p
              className="text-sm text-neutral-700 underline"
            >
              https://en.wikipedia.org › wiki › Hana Ghanati
            </p>
            <Link href="/wiki/hana-ghanati" className="text-xl text-blue-700 hover:underline mt-4">
              Hana Ghanati
            </Link>
            <p className="text-sm text-neutral-700">
              Front-end developer & UI/UX designer. Experienced with React, Next.js and
              TypeScript…
            </p>
          </article>
          <ProjectsGrid/>
            <SocialLink/>
        </section>
        <aside>
          <ProfileCarf/>
        </aside>
      </section>
    </main>
    </>
  );
}
