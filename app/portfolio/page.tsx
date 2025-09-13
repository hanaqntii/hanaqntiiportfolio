
 "use client";
import AboutSkills from "@/components/Skills";
import HeadComponent from "@/components/HeadComponent";
import AboutTabs from "@/components/about/AboutTabs";
export default function AboutPage() {
  return (
    <>
    <HeadComponent search={"hana portfolio"} />
    <main className=" max-w-6xl px-4 py-8">
     
      <AboutTabs/>
      <AboutSkills />
    </main>
    </>
  );
}