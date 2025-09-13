// app/wiki/hana-ghanati/page.tsx
import WikiCard from "@/components/WikiCard";
export const metadata = {
  title: "Hana Ghanati — Unofficial Wiki",
  description: "Bio, skills, timeline, and projects.",
};
export default function HanaWikiPage() {
  return (
    <main className="max-w-7xl mx-auto p-6">
      <WikiCard />
    </main>
  );
}