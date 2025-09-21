import Image from "next/image";
import Icon from "@/components/Icon";
import SignIn from "./SIgnIn";
import Link from "next/link";

export default function HeadComponent() {
  return (
    <header className="bg-white">
      <div className="mx-auto max-w-7xl px-3 sm:px-4 md:px-6 py-3 md:py-4">
        {/* موبایل: ستون؛ دسکتاپ: ردیف */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          
          {/* لوگو + سرچ */}
          <div className="flex items-center gap-3 md:gap-4 w-full md:w-auto">
            <Link href="/" className="shrink-0 flex items-center gap-2">
              <Image
                src="/logo1.png"
                alt="Logo"
                width={112}
                height={32}
                className="h-8 w-auto md:h-9"
                priority
              />
            </Link>

            {/* سرچ: موبایل فول‌ویدث، دسکتاپ اندازه ثابت */}
            <div
              role="search"
              aria-label="site search"
              className="flex-1 min-w-0"
            >
              <div
                className="w-full md:w-[560px] lg:w-[640px] 
                           rounded-full border border-neutral-200 
                           px-4 py-2 flex items-center gap-3 
                           shadow-sm focus-within:ring-2 focus-within:ring-neutral-200"
              >
                <Icon name="search" size={18} className="text-neutral-400 shrink-0" />
                <input
                  className="flex-1 min-w-0 bg-transparent outline-none 
                             text-base sm:text-sm placeholder-neutral-500"
                  defaultValue="hana ghanati"
                  aria-label="search"
                  placeholder="Search…"
                />
                <span className="hidden sm:inline-block h-5 border-l border-neutral-200" />
                <Icon name="close" size={16} className="hidden sm:inline text-neutral-400" />
              </div>
            </div>
          </div>

          {/* دکمه/باکس ورود؛ موبایل زیر، دسکتاپ راست */}
          <div className="self-stretch md:self-auto hidden md:block">
            <SignIn />
          </div>
        </div>
      </div>
    </header>
  );
}