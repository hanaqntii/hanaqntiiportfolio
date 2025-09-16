import Image from "next/image";
import MiniGallery from "./MiniGallery";

export default function ProfileCarf(){
    return(
      <section className="h-fit rounded-2xl p-1 ">
          {/* Small gallery */}
        <MiniGallery/>

          <div className="border border-neutral-200 rounded-b-lg p-4">
            <h3 className="text-2xl">Hana Ghanati</h3>
            <p className="text-sm text-neutral-600">
              Front End Developer & UI/UX designer
            </p>

            <hr className="my-4 text-neutral-200" />

            <p className="text-sm leading-6 border-neutral-800">
            Hana Ghanati is a front-end developer with a background in computer engineering, UI/UX design, and modern web technologies. With experience in both startups and freelance projects, she combines technical expertise with strong design skills, building user-centered digital products.
            </p>

            <hr className="my-4 text-neutral-200" />

            <dl className="space-y-2 text-sm">
              <div className="flex gap-2">
                <dt className="w-28 text-neutral-500">Born</dt>
                <dd>23 April 1991 · Qom, Iran</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-28 text-neutral-500">Education</dt>
                <dd>Azad University of Kashan (2010–2015)</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-28 text-neutral-500">Skills</dt>
                <dd>React, Next.js, TypeScript, UI</dd>
              </div>
              <div className="flex gap-2 border-t border-neutral-200 pt-1 ">
                <dt className="w-28 text-neutral-500 pt-3">Profiles</dt>
                <dd className="flex gap-2">
                <div className="flex gap-3">
                                      <div className="h-10 w-16 ">
                                      <Image src="/socialicon/linkedin.svg" alt="LinkedIn" width={40} height={40} className="m-auto mt-2"/>
                                         </div>
                                      <div className="h-10 w-16 " >  <Image src="/socialicon/instagram_icon.svg" alt="LinkedIn" width={40} height={40} className="m-auto mt-2"/></div>
                                      <div className="h-10 w-16 " > <Image src="/socialicon/github_icon.svg" alt="LinkedIn" width={40} height={40} className="m-auto mt-2"/> </div>
                                      <div className="h-10 w-16 " > <Image src="/socialicon/gmail.svg" alt="LinkedIn" width={40} height={40} className="m-auto mt-2"/> </div>
                                    </div>
                </dd>
              </div>
            </dl>
          </div>
        </section>
    );
}