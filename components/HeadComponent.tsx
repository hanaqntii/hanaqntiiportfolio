import Image from 'next/image';
import Icon from '@/components/Icon';
import SignIn from './SIgnIn';
import Link from 'next/link';


type HeadProps = {
  search?: string; 
};

export default function HeadComponent({search}:HeadProps) {
  return (
    <>
    <header className="bg-white mt-10 h-10">
      <div className="mx-auto  px-4 py-4 flex items-center justify-between gap-4 ">
        <div className="flex items-center gap-4 w-3/4 ">
       <Link href="/" className="flex items-center gap-2">
    <Image
      src="/logo1.png"
      alt="Logo"
      width={100}
      height={100}
    />
  </Link>
         <div
          className="rounded-full border border-neutral-200 px-4 py-2 w-full flex justify-between gap-2 shadow-sm"
          role="search"
          aria-label="site search"
        >
          <input
            className=" w-[80%] bg-transparent outline-none text-sm ml-3"
            defaultValue={search}
            aria-label="search"
          />
          <Icon
            name="search"
            size={20}
            className="text-blue-500 border-r-2 border-neutral-200 pr-2"
          />
          <Icon name="close" size={16} className="text-neutral-400" />
        </div>
        </div>
        
        <SignIn/>
      </div>
    </header>
    </>
  );
}