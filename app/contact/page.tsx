   import Image from "next/image";
   
   
   
   
   export default function ContactPage(){
  return (
    <section className="py-10 px-10 flex max-w-3/4 m-auto items-center ">
      <div className="w-1/2"> 
        <Image src="/contactpic.jpeg" alt="Contact Hero" width={350} height={400} className=" mb-6" />
        </div> 
    
      <div className="flex flex-col gap-4 w-1/2 mb-12">
      <h1 className="text-2xl font-semibold  mb-4">Contact</h1>
      <p className="text-neutral-600 mb-6">Let’s work together. Send me a message:</p>
      <form className="grid gap-4">
        <input className="border border-neutral-300 rounded-md px-3 py-2" placeholder="Your email"/>
        <textarea className="border border-neutral-300 rounded-md px-3 py-2 min-h-[140px]" placeholder="Your message"/>
        <button className="btn bg-neutral-200 px-3 py-1  rounded w-fit">Send</button>
      </form>
      
       <section className="space-y-2">
            <h3 className="font-semibold">Social Media Link</h3>
            <div className="flex gap-3">
              <div className="h-10 w-16 rounded-lg bg-neutral-200" />
              <div className="h-10 w-16 rounded-lg bg-neutral-200" />
              <div className="h-10 w-16 rounded-lg bg-neutral-200" />
            </div>
          </section>
          <div className="mt-6 text-sm text-neutral-500">Or email me at: hana@example.com</div>
        </div>
    </section>
  )
}