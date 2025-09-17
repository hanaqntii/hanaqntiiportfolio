import Image from "next/image";

export default function MiniGallery() {
  return (
    <div className="grid grid-cols-9 gap-1 bg-amber-300 auto-rows-[9rem] sm:auto-rows-[10rem]">
     <section className="bg-red-300 grid grid-cols-5  ">
       <div className="relative col-span-3 row-span-2 border-2 rounded-tl-xl overflow-hidden">
        {/*  <Image
          src="/hanas/pic1.jpg"
          alt="avatar"
          fill
          className="object-cover"
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
        />*/}
      </div>
     
      <div className="relative col-span-4 border-2 overflow-hidden">
        {/*  <Image
          src="/hanas/pic5.jpg"
          alt="avatar"
          fill
          className="object-cover"
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
        />*/}
      </div>

      <div className="relative col-span-2 border-2 rounded-tr-xl overflow-hidden">
        {/*  <Image
          src="/hanas/pic4.jpg"
          alt="avatar"
          fill
          className="object-cover"
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
        />*/}
      </div>
     
    </section>
    
    <section>
       <div className="relative col-span-3 overflow-hidden">
        {/*  <Image
          src="/hanas/pic2.jpg"
          alt="avatar"
          fill
          className="object-cover"
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
        />*/}
        <span>
          <p> Lorem ipsum dolor sit amet consectetur,
             .</p>
        </span>
      </div>
    </section>

     <section>

      <div className="relative col-span-3 overflow-hidden">
        {/*  <Image
          src="/hanas/pic3.jpg"
          alt="avatar"
          fill
          className="object-cover"
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
        />*/}
      </div>
     </section>

    </div>
  );
}