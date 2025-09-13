"use client";
import Icon from "@/components/Icon";



type QA = { q: string; a: string };

export default function PeopleAlsoAsk({ items }: { items: QA[] }) {
  return (
    <div className="overflow-hidden">
      <h3 className="px-4 py-3 text-xl font-medium flex items-center gap-28 text-neutral-900">People also ask</h3>
      {items.map(({ q, a }) => (
        <details key={q} className=" group border-b border-neutral-200 last:border-b-0  px-4 py-3">
         <summary className="flex justify-between gap-2 cursor-pointer px-4 ">
              
                <span className="text-sm text-neutral-800">{q}</span> 
                <span className="rounded-full flex w-8 h-8 items-center justify-center  bg-neutral-100 text-neutral-500 transition-transform">
                 <Icon
                  name="expand_more"
                  size={18}
                  className="text-neutral-500 transition-transform  group-open:rotate-180 "
                /></span>
              </summary>
          <p className="mt-2 px-4 py-3  text-neutral-700 text-sm">{a}</p>
        </details>
      ))}
    </div>
  );
}