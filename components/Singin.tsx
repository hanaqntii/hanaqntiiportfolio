import Image from 'next/image';
import Link from 'next/link';   
   
   
   
   export default function SignIn() { 
    return (
          <Link href="/contact" className=" rounded-full overflow-hidden border border-neutral-200">
            <Image src="/hanagh.jpeg" alt="Hanapicture" width={42} height={42}/>
          </Link>
                
    )
}
