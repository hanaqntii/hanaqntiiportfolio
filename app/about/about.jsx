export default function AboutPage() {
  return (
    <main className="py-10 grid md:grid-cols-[1.6fr_1fr] gap-8">
      <section className="space-y-8">
        <h2 className="text-xl font-medium">Hana Qhanati – wikipedia</h2>
        {/* اینجا کارت‌های نتایج/متن بیو/FAQ میاد */}
        <div className="border rounded-xl p-6">
          <h3 className="text-2xl font-semibold mb-3">Hana Ghanati</h3>
          <p className="text-neutral-700 leading-7">
            Front-end Developer & UI designer. (متن بیو کامل اینجا)
          </p>
        </div>
        {/* FAQ Accordion بعداً اضافه می‌کنیم */}
      </section>

      <aside className="border rounded-2xl p-4 sticky top-6 h-fit">
        {/* Knowledge Panel: عکس‌های شبکه‌ای + فکت‌ها */}
        <div className="grid grid-cols-4 gap-2 mb-4">
          <div className="col-span-4 h-28 bg-neutral-200 rounded" />
          <div className="h-20 bg-neutral-200 rounded" />
          <div className="h-20 bg-neutral-200 rounded" />
          <div className="h-20 bg-neutral-200 rounded" />
          <div className="h-20 bg-neutral-200 rounded" />
        </div>
        <h4 className="text-xl font-semibold">Hana Ghanati</h4>
        <p className="text-sm text-neutral-600">Front End Developer & UI/UX designer</p>
        <hr className="my-4" />
        {/* فیلدهای: Born, Education, Skills, Profiles … */}
        <div className="space-y-2 text-sm">
          <div><span className="font-medium">Born:</span> 23 April 1991</div>
          <div><span className="font-medium">Education:</span> Azad University of Kashan</div>
        </div>
      </aside>
    </main>
  );
}