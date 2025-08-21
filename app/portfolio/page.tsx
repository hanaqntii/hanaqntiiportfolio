
import ProjectCard from "@/components/ProjectCard"

export default function Portfolio(){
  const projects = [
    { title:"Weather App", desc:"Clean UI, context, forecast, responsive", href:"#", tags:["React","API","Context"]},
    { title:"Portfolio Site", desc:"This site — playful Google‑style concept", href:"#", tags:["Next.js","Tailwind"]},
  ]
  return (
    <section className="py-10">
      <h1 className="text-2xl font-semibold mb-6">Selected Projects</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map(p => <ProjectCard key={p.title} {...p}/>)}
      </div>
    </section>
  )
}
