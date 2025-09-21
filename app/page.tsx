import Logo from "@/components/Logo";
import SearchCard from "@/components/SearchCard";
import Nav from "@/components/Nav";
export default function Page() {
  return (
   <main id="content" className="flex flex-col mx-3 items-center gap-y-8 py-6 pb-20">
  <Nav />
  <Logo size={"text-6xl"}/>
  <SearchCard />
</main>
  );
}