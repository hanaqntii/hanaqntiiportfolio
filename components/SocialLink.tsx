

import Image from "next/image" 
import Icon from "./Icon"


 export default function SocialLink() {
    return (
        <>
        <section className="space-y-2 ml-6">
         <div className="flex ">
            <h3 className="font-semibold text-xl" >Social Media Link</h3>
            <Icon name="more_vert" className="text-neutral-900 pt-0.5"/>
                    
         </div>
                   
           <div className="flex gap-3">
                      <div className="h-10 w-16 ">
                      <Image src="/socialicon/linkedin.svg" alt="LinkedIn" width={40} height={40} className="m-auto mt-2"/>
                         </div>
                      <div className="h-10 w-16 " >  <Image src="/socialicon/instagram_icon.svg" alt="LinkedIn" width={40} height={40} className="m-auto mt-2"/></div>
                      <div className="h-10 w-16 " > <Image src="/socialicon/github_icon.svg" alt="LinkedIn" width={40} height={40} className="m-auto mt-2"/> </div>
                      <div className="h-10 w-16 " > <Image src="/socialicon/gmail.svg" alt="LinkedIn" width={40} height={40} className="m-auto mt-2"/> </div>
                    </div>
                    </section>
        </>
    )
    }