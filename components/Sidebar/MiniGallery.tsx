import React from 'react'

 export default function MiniGallery (){
  return (
     <div className="grid grid-cols-9 gap-1 grid-rows-2">
            <div className="col-span-3 row-span-2 rounded-tl-xl bg-neutral-200" />
            <div className="h-36 col-span-4 bg-neutral-200" />
            <div className="h-36 col-span-2 rounded-tr-xl bg-neutral-200" />
            <div className="h-36 col-span-3 bg-neutral-200" />
            <div className="h-36 col-span-3 bg-neutral-200" />
          </div>
  );
}
