import Logo from "@/components/Logo";
import SearchCard from "@/components/SearchCard";
import Nav from "@/components/Nav";
export default function Page() {
  return (
    <main className=" pb-32 py-3 ">
      <Nav/>
      <Logo />
      <SearchCard />
    </main>
  );
}