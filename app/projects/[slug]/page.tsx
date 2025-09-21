// app/projects/[slug]/page.tsx
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { projects, Project } from "@/app/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

// Next 15: params به‌صورت Promise میاد
export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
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

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p: Project | undefined = projects.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <nav className="mb-6 text-sm text-neutral-500">
        <Link href="/" className="hover:underline">Home</Link>
        <span className="mx-2">›</span>
        <Link href="/portfolio" className="hover:underline">Portfolio</Link>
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

   {/*   <div className="mt-6 flex gap-3">
        {p.demo && (
          <a
            href={p.demo}
            target="_blank" rel="noopener noreferrer"
            className="rounded-md bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
          >
            Live Demo
          </a>
        )}
        {p.github && (
          <a
            href={p.github}
            target="_blank" rel="noopener noreferrer"
            className="rounded-md border border-neutral-300 px-4 py-2 text-sm hover:bg-neutral-50"
          >
            GitHub
          </a>
        )}
      </div>*/ }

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
        <p>Summarize key results, what you learned, and possible next steps.</p>
      </section>
    </main>
  );
}