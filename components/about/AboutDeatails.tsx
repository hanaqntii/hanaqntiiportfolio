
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
    <main className=" max-w-7xl w-full mt-2  lg:px-6 pb-16 pt-2 border-t-1 border-neutral-400">


      <section className="grid gap-8 md:grid-cols-[1.6fr_1fr]">

        <section className="space-y-6  ">
          <SkillSlider/>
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
            Hana Ghanati is a front-end developer with a background in computer engineering, UI/UX design, and modern web technologies. With experience in both startups and freelance projects, she combines technical expertise with strong design skills, building user-centered digital products.
            </p>
          </article>
          
          <PeopleAlsoAsk items={faqs} />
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
