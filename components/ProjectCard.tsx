
import Image from "next/image"

type ProjectCardProps = {
  title: string;
  desc: string;
  href: string;
  tags?: string[];
};

export default function ProjectCard({
  title,
  desc,
  href,
  tags = [],
}: ProjectCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="block border border-neutral-200 rounded-xl p-4 shadow-card"
    >
      <div className="aspect-video w-full bg-neutral-100 rounded-lg mb-3 overflow-hidden grid place-items-center">
        <span className="text-xs text-neutral-400">project preview</span>
      </div>
      <h3 className="font-medium">{title}</h3>
      <p className="text-sm text-neutral-600 mt-1">{desc}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {tags.map((t) => (
          <span key={t} className="badge">
            {t}
          </span>
        ))}
      </div>
    </a>
  );
}