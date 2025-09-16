import Image from "next/image";

export default function MiniGallery() {
  return (
    <div className="grid grid-cols-9 gap-1 auto-rows-[9rem] sm:auto-rows-[10rem]">
      <div className="relative col-span-3 row-span-2 rounded-tl-xl overflow-hidden">
        <Image
          src="/hanas/pic1.jpg"
          alt="avatar"
          fill
          className="object-cover"
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
        />
      </div>

      <div className="relative col-span-4 overflow-hidden">
        <Image
          src="/hanas/pic5.jpg"
          alt="avatar"
          fill
          className="object-cover"
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
        />
      </div>

      <div className="relative col-span-2 rounded-tr-xl overflow-hidden">
        <Image
          src="/hanas/pic4.jpg"
          alt="avatar"
          fill
          className="object-cover"
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
        />
      </div>

      <div className="relative col-span-3 overflow-hidden">
        <Image
          src="/hanas/pic2.jpg"
          alt="avatar"
          fill
          className="object-cover"
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
        />
      </div>

      <div className="relative col-span-3 overflow-hidden">
        <Image
          src="/hanas/pic3.jpg"
          alt="avatar"
          fill
          className="object-cover"
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
        />
      </div>
    </div>
  );
}