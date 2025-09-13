import Logo from "@/components/Logo";
import SearchCard from "@/components/SearchCard";
import Nav from "@/components/Nav";
export default function Page() {
  return (
   <main id="content" className="flex flex-col items-center gap-y-8 py-6 pb-20">
  <Nav />
  <Logo />
  <SearchCard />
</main>
  );
}