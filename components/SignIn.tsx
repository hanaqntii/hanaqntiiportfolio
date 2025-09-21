import Image from "next/image";
import Link from "next/link";

export default function SignIn() {
  return (
    <Link href="/contact" className="block">
      <div className="w-10 h-10 rounded-full overflow-hidden border border-neutral-200">
        <Image
          src="/hanagh.jpeg"
          alt="Hana picture"
          width={40}
          height={40}
          className="object-cover w-full h-full"
          priority
        />
      </div>
    </Link>
  );
}