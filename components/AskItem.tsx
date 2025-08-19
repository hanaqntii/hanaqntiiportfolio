// components/AskItem.tsx
"use client";
import Icon from "@/components/Icon";

export default function AskItem({ question, children }: { question: string; children: React.ReactNode }) {
  return (
    <details className="group border-b border-neutral-200 last:border-b-0">
      <summary className="flex justify-between gap-2 cursor-pointer px-4 py-3">
      
        <span className="text-sm text-neutral-800">{question}</span> 
        <span className="rounded-full flex w-8 h-8 items-center justify-center  bg-neutral-100 text-neutral-500 transition-transform">
         <Icon
          name="expand_more"
          size={18}
          className="text-neutral-500 transition-transform  group-open:rotate-180 "
        /></span>
      </summary>
      <div className="px-4 py-3 text-sm text-neutral-700">
        {children}
      </div>
    </details>
  );
}