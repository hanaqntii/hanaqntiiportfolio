"use client";

export type ImageItem = { src: string; alt: string };
export type ArticleCard = { image?: string };
export type StatCard = { label: string; value: string; sub?: string };

export interface CelebrityPanelProps {
  images: ImageItem[];     // [big, topRight, bottomRight]
  article: ArticleCard;
  stats: StatCard[];
}

function Card({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={`shadow-sm ring-1 ring-black/5 ${className}`}>{children}</div>;
}

export function CelebrityPanel({ images, article, stats }: CelebrityPanelProps) {
  const [big, topRight, bottomRight] = images ?? [];

  return (
    <div className="w-full max-w-[1200px] mx-auto  md:p-6">
    <div className="flex flex-col md:flex-row justify-between ">
  {/* عنوان + توضیح */}
  <div>
    <h2 className="p-3 pb-1 text-3xl font-semibold">Hana Ghanati</h2>
    <p className="px-3 pt-0">front end developer</p>
  </div>

  {/* تب‌ها */}
<div className="flex overflow-x-auto gap-2 my-4 md:my-0  md:mt-0 scroll-smooth
                [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
  {[
    { key: "overview", label: "Overview" },
    { key: "skills",   label: "Skills" },
    { key: "topwork",  label: "Top Work" },
  ].map(t => (
    <a
      key={t.key}
      href={`#${t.key}`}
      className="shrink-0 inline-flex items-center whitespace-nowrap
                 h-9 md:h-10 px-3 md:px-4 rounded-full
                 text-sm md:text-base leading-none
                 bg-blue-50 hover:bg-blue-100 transitionn"
    >
      {t.label}
    </a>
  ))}
</div>
</div>
    
      {/* موبایل: تک‌ستون | دسکتاپ: 1.7 / 1 / 1 */}
      <div className="grid gap-2 md:gap-5 md:[grid-template-columns:1.7fr_1fr_1fr]">
        {/* ستون ۱: گالری */}
        <div className="order-1 md:order-none min-w-0">
          {/* موبایل: اسلایدر افقی */}
        {/* موبایل (اسلایدر) — بدون گردی، بدون گپ، با peek اسلاید بعدی */}

<div className="md:hidden">
  <div
    className="flex overflow-x-auto snap-x snap-mandatory gap-0
               [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    aria-label="Gallery"
  >
    {[big, topRight, bottomRight].filter(Boolean).map((it, i, arr) => {
      const isFirst = i === 0;
      const isLast = i === arr.length - 1;

      // کلاس گوشه‌ها
      const roundedClass = isFirst
        ? "rounded-l-2xl"
        : isLast
        ? "rounded-r-2xl"
        : "rounded-none";

      return (
        <div key={i} className="flex-none w-[88%] snap-start">
          <div className={`overflow-hidden shadow-sm ring-0 ${roundedClass}`}>
            <img
              src={it!.src}
              alt={it!.alt}
              className="block w-full object-cover aspect-[4/3]"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      );
    })}
  </div>
</div>
          {/* دسکتاپ: گرید سه‌تایی با ارتفاع ثابت قبلی */}
          <div className="hidden md:grid grid-cols-12 gap-1 h-[350px]">
            <Card className="col-span-12 sm:col-span-7 rounded-l-3xl overflow-hidden">
              <img
                src={big?.src}
                alt={big?.alt}
                className="block h-full w-full object-cover aspect-[4/3]"
                loading="lazy"
                decoding="async"
              />
            </Card>

            <div className="col-span-12 sm:col-span-5 grid gap-1">
              <Card className="overflow-hidden rounded-tr-3xl">
                <img
                  src={topRight?.src}
                  alt={topRight?.alt}
                  className="block h-full w-full object-cover aspect-[4/3]"
                  loading="lazy"
                  decoding="async"
                />
              </Card>
              <Card className="overflow-hidden rounded-br-3xl">
                <img
                  src={bottomRight?.src}
                  alt={bottomRight?.alt}
                  className="block h-full w-full object-cover aspect-[4/3]"
                  loading="lazy"
                  decoding="async"
                />
              </Card>
            </div>
          </div>
        </div>

        {/* Article — بدون تغییر منطقی/چیدمانی */}
        <div className="order-2 md:order-none grid min-w-0">
          <Card className="overflow-hidden flex self-start rounded-3xl bg-blue-50">
            <div className="w-full md:h-[350px]">
              {/* عکس فقط در دسکتاپ */}
              <div className="hidden md:block col-span-12 sm:col-span-6 h-1/2">
                {article.image && (
                  <img
                    src={article.image}
                    alt="hana"
                    className="block h-full w-full object-cover aspect-[3/2] md:aspect-[4/3]"
                    loading="lazy"
                    decoding="async"
                  />
                )}
              </div>
              <div className="col-span-12 sm:col-span-6 p-4 sm:p-5">
                <h3>overviow</h3>
                <p className="text-sm text-neutral-600">
                  Hana Ghanati is a front-end developer with a background in computer engineering,
                  UI/UX design, and modern web technologies.
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* ستون ۳: Stats + تصویر پایین */}
        <div className="order-3 md:order-none grid grid-cols-2 gap-2 md:grid-cols-2 md:h-[350px] min-w-0">
          {/* Age */}
          <Card className="bg-blue-50 rounded-3xl md:h-[175px] text-center">
            <div className="p-5 md:p-0 lg:p-5">
              <div className="text-sm font-bold my-1 text-neutral-600">{stats?.[0]?.label || "Stat"}</div>
              <div className="text-xl xl:my-6 font-semibold tracking-tight">{stats?.[0]?.value}</div>
              {stats?.[0]?.sub && (
                <div className="mt-2 text-sm md:text-shadow-xs lg:text-sm text-neutral-600">{stats[0].sub}</div>
              )}
            </div>
          </Card>

          {/* Experience */}
          <Card className="bg-blue-50 rounded-3xl text-center md:h-[175px]">
            <div className="p-5 md:p-0 lg:p-5">
              <div className="mt-2 space-y-1 text-base font-medium">
                <p className="font-semibold text-xl xl:mb-5">9 years</p>
                <span className="text-neutral-600 md:text-shadow-xs lg:text-sm text-sm">Experience</span>
                <p className="text-sm text-neutral-400 xl:mt-6">Since 2015</p>
              </div>
            </div>
          </Card>

          {/* تصویر پایین — فقط دسکتاپ */}
          <Card className="hidden md:block overflow-hidden rounded-3xl col-span-2 bg-blue-50">
            <div className="relative">
              <img
                src="/hanas/pic5.jpg"
                alt="avatar"
                className="block w-full object-cover aspect-[4/3]"
                loading="lazy"
                decoding="async"
              />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}