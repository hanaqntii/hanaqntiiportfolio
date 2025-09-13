
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects } from "@/app/data/projects";


export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}


export function generateMetadata(
  { params }: { params: { slug: string } }
): Metadata {
  const p = projects.find((x) => x.slug === params.slug);
  if (!p) return { title: "Project not found" };
  return {
    title: `${p.title} — Project`,
    description: p.desc,
    openGraph: {
      title: p.title,
      description: p.desc,
      images: p.image ? [{ url: p.image }] : undefined,
    },
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const p = projects.find((x) => x.slug === params.slug);
  if (!p) notFound();

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <nav className="mb-6 text-sm text-neutral-500">
        <a href="/" className="hover:underline">Home</a>
        <span className="mx-2">›</span>
        <a href="/portfolio" className="hover:underline">Portfolio</a>
        <span className="mx-2">›</span>
        <span className="text-neutral-700">{p.title}</span>
      </nav>

      <h1 className="text-3xl font-semibold tracking-tight">{p.title}</h1>
      <p className="mt-2 text-neutral-600">{p.desc}</p>

      {p.image && (
        <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-xl bg-neutral-100">
          <Image src={p.image} alt={p.title} fill className="object-cover" />
        </div>
      )}


      {p.tags?.length ? (
        <ul className="mt-4 flex flex-wrap gap-2 text-xs text-blue-700">
          {p.tags.map((t) => (
            <li key={t} className="rounded-full border border-blue-200 px-3 py-1">#{t}</li>
          ))}
        </ul>
      ) : null}

      <div className="mt-6 flex gap-3">
        {"demo" in p && (p as any).demo ? (
          <a
            href={(p as any).demo}
            target="_blank" rel="noopener noreferrer"
            className="rounded-md bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
          >
            Live Demo
          </a>
        ) : null}
        {"github" in p && (p as any).github ? (
          <a
            href={(p as any).github}
            target="_blank" rel="noopener noreferrer"
            className="rounded-md border border-neutral-300 px-4 py-2 text-sm hover:bg-neutral-50"
          >
            GitHub
          </a>
        ) : null}
      </div>

   
      <section className="prose prose-neutral mt-10">
        <h2>Goals</h2>
        <ul>
          <li>Clean UI & accessible UX</li>
          <li>Good performance & responsive layout</li>
        </ul>

        <h2>Process</h2>
        <ol>
          <li>Wireframes & UI kit</li>
          <li>Implementation with {p.tags?.join(", ")}</li>
          <li>Testing & polish</li>
        </ol>

        <h2>Outcomes</h2>
        <p>
          Summarize key results, what you learned, and possible next steps.
        </p>
      </section>
    </main>
  );
}