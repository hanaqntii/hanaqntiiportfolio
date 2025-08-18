
import Link from "next/link"
import Image from "next/image"

export default function Navbar(){
  return (
    <header className="border-b border-neutral-200  ">
      <div className="container h-10 flex items-center px-24  justify-between">
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/" className="hover:opacity-80">Home</Link>
          <Link href="/about" className="hover:opacity-80">About</Link>
          <Link href="/portfolio" className="hover:opacity-80">Portfolio</Link>
          <Link href="/contact" className="hover:opacity-80">Contact</Link>
        </nav>
        <div className="flex items-center gap-3">
          <span className="text-sm text-neutral-500">Gmail</span>
          <div className="w-8 h-8 rounded-full overflow-hidden border border-neutral-200">
            <Image src="/images/hana.jpg" alt="Hana" width={32} height={32}/>
          </div>
        </div>
      </div>
    </header>
  )
}
