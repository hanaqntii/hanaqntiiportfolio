

import AboutTabs from "@/components/about/AboutTabs";
import HeadComponent from "@/components/HeadComponent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hana Ghanati — Unofficial Wiki",
  description: "Front-end developer & UI/UX designer. Skills, projects, and biography."
};
export default function AboutPage() {
    
  return (
    
    <>
    <HeadComponent search="about hana"/>
    <main className="md:mx-5  max-w-full mt-16 md:px-8">      
        <AboutTabs/>
    </main>
    </>
  );
}
