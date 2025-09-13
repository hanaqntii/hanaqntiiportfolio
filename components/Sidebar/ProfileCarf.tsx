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
              I started programming in 2014 with HTML/CSS and later JavaScript… (بیو
              کوتاه).
            </p>

            <hr className="my-4 text-neutral-200" />

            <dl className="space-y-2 text-sm">
              <div className="flex gap-2">
                <dt className="w-28 text-neutral-500">Born</dt>
                <dd>23 April 1991 · Qom, Iran</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-28 text-neutral-500">Education</dt>
                <dd>Azad University of Kashan (2010–2014)</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-28 text-neutral-500">Skills</dt>
                <dd>React, Next.js, TypeScript, UI</dd>
              </div>
              <div className="flex gap-2 border-t border-neutral-200 pt-3 ">
                <dt className="w-28 text-neutral-500">Profiles</dt>
                <dd className="flex gap-2">
                  <span className="h-6 w-6 rounded bg-neutral-200 inline-block" />
                  <span className="h-6 w-6 rounded bg-neutral-200 inline-block" />
                  <span className="h-6 w-6 rounded bg-neutral-200 inline-block" />
                </dd>
              </div>
                 <div className="flex gap-2 border-t border-neutral-200 pt-3">
                <dt className="w-28 text-neutral-500">Favourite book</dt>
                <dd className="flex gap-2 ">
                  <span className="h-6 w-6 rounded bg-neutral-200 inline-block" />
                  <span className="h-6 w-6 rounded bg-neutral-200 inline-block" />
                  <span className="h-6 w-6 rounded bg-neutral-200 inline-block" />
                </dd>
              </div>
              <div className="flex gap-2 border-t border-neutral-200 pt-3">
                <dt className="w-28 text-neutral-500">Favourite movies</dt>
                <dd className="flex gap-2">
                  <span className="h-6 w-6 rounded bg-neutral-200 inline-block" />
                  <span className="h-6 w-6 rounded bg-neutral-200 inline-block" />
                  <span className="h-6 w-6 rounded bg-neutral-200 inline-block" />
                </dd>
              </div>
            </dl>
          </div>
        </section>
    );
}