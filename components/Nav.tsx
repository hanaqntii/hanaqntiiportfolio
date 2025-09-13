
import Link from "next/link"
import SignIn from "./SIgnIn"

export default function Navbar(){
  return (
    <header className="  w-full flex align-middle mx-24 mt-5 ">
      <div className="container h-10 flex align-middle  justify-between">
        <nav className="flex items-center gap-6 text-sm">
         {/*   <Link href="/" className="hover:opacity-80">Home</Link>
          <Link href="/about" className="hover:opacity-80">About</Link>
          <Link href="/portfolio" className="hover:opacity-80">Portfolio</Link>
          <Link href="/contact" className="hover:opacity-80">Contact</Link>*/}
        </nav>
        <div className="flex items-center gap-3 mb-1 ">
         <SignIn/>
        </div>
      </div>
    </header>
  )
}
