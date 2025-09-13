import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/app/data/projects"; 

export default function ProjectCard(p: Project) {
  return (
    <Link href={`/projects/${p.slug}`} className="group block rounded-xl border hover:shadow-md">
      {p.image && (
        <div className="relative h-40 overflow-hidden rounded-t-xl">
          <Image
            src={p.image}
            alt={p.title}
            fill
            className="object-cover transition group-hover:scale-105"
            sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
            priority={false}
          />
        </div>
      )}
      <div className="p-4">
        <h3 className="font-medium">{p.title}</h3>
        <p className="mt-1 text-sm text-neutral-600">{p.desc}</p>
        <ul className="mt-2 flex flex-wrap gap-2 text-xs text-blue-600">
          {p.tags.map((t) => (
            <li key={t}>#{t}</li>
          ))}
        </ul>
      </div>
    </Link>
  );
}