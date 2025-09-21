import Image from "next/image";

export default function ProfileCarf(){
    return(
      <section className="h-fit rounded-2xl p-1 ">
  

          <div className="border-l-2 border-neutral-200 rounded-b-lg p-4">
            <h3 className="text-2xl pb-3.5 font-semibold">About</h3>
            <p className="text-sm leading-6 border-neutral-800">
            Hana Ghanati is a front-end developer with a background in computer engineering, UI/UX design, and modern web technologies. With experience in both startups and freelance projects, she combines technical expertise with strong design skills, building user-centered digital products.
            </p>
            <hr className="my-4 text-neutral-200" />
            <dl className="space-y-2 text-sm pb-3">
              <div className="flex gap-2">
                <dt className="w-28 text-neutral-500">Born</dt>
                <dd>23 April 1991 · Qom, Iran</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-28 text-neutral-500">Education</dt>
                <dd>Azad University of Kashan (2010–2015)</dd>
              </div>
              <div className="flex gap-2 mb-3">
                <dt className="w-28 text-neutral-500">Skills</dt>
                <dd>React, Next.js, TypeScript, UI</dd>
              </div>
              <div className="flex gap-2 border-t border-neutral-200 py-3  ">
                <dt className="w-28 text-neutral-500 pt-5">Profiles</dt>
                <dd className="flex gap-2">
                <div className="flex gap-3 ">
                                      <div className="h-16 w-16  border-2 rounded-full p-3 border-neutral-300">
                                      <Image src="/socialicon/linkedin.svg" alt="LinkedIn" width={40} height={40} />
                                         </div>
                                      <div className=" h-16 w-16 border-2 rounded-full p-3 border-neutral-300" > <Image src="/socialicon/github_icon.svg" alt="LinkedIn" width={40} height={40}/> </div>
                                      <div className="h-16 w-16 border-2 rounded-full p-3 border-neutral-300 " > <Image src="/socialicon/gmail.svg" alt="LinkedIn" width={40} height={40}/> </div>
                                    </div>
                </dd>
              </div>
               <div className="flex gap-2  border-t border-neutral-200 py-1 ">
                <dt className="w-28 text-neutral-500 pt-10">Experience</dt>
                <dd className="flex gap-2">
                <div className="flex mt-5 gap-3  ">
                                      <div className="h-15 w-15 text-center py-5 text-xs rounded-xl bg-blue-50" > Fasav </div>
                                      <div className="h-15 w-15  text-center py-5  text-xs rounded-xl bg-blue-50 " > Karevan</div>
                                      <div className="h-15 w-15 p-3 text-center text-xs rounded-xl bg-blue-50" > BR Group </div>
                                    </div>
                </dd>
              </div>
            </dl>
          </div>
        </section>
    );
}