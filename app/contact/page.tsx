export default function ContactPage(){
  return (
    <section className="py-10 max-w-xl">
      <h1 className="text-2xl font-semibold mb-4">Contact</h1>
      <p className="text-neutral-600 mb-6">Let’s work together. Send me a message:</p>
      <form className="grid gap-4">
        <input className="border border-neutral-300 rounded-md px-3 py-2" placeholder="Your email"/>
        <textarea className="border border-neutral-300 rounded-md px-3 py-2 min-h-[140px]" placeholder="Your message"/>
        <button className="btn w-fit">Send</button>
      </form>
      <div className="mt-6 text-sm text-neutral-500">Or email me at: hana@example.com</div>
    </section>
  )
}