"use client";

export type ImageItem = { src: string; alt: string };
export type ArticleCard = {
   image?: string;
};
export type StatCard = { label: string; value: string; sub?: string };
export interface CelebrityPanelProps {
  images: ImageItem[];      // [big, top-right, bottom-right]
  article: ArticleCard;
  stats: StatCard[];        // e.g. [Age]
}

function Card({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={` bg-white/80 shadow-sm ring-1 ring-black/5 ${className}`}>{children}</div>;
}

export function CelebrityPanel({ images, article, stats }: CelebrityPanelProps) {
  const [big, topRight, bottomRight] = images;

  return (
    <div className="w-full max-w-[1200px] mx-auto p-4 md:p-6">
      {/* موبایل: یک ستون؛ دسکتاپ: سه ستون */}
      <div className="grid gap-2 md:gap-5 md:[grid-template-columns:1.7fr_1fr_1fr]">

        {/* ستون ۱: گالری — موبایل: اسلایدر افقی؛ md+: گرید قبلی */}
        <div className="order-1 md:order-none">
          {/* موبایل (اسلایدر) */}
          <div className="md:hidden">
            <div className="flex overflow-x-auto snap-x snap-mandatory gap-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {[big, topRight, bottomRight].map((it, i) => (
                <div key={i} className="flex-none w-full snap-center">
                  <Card className={`${i===0 ? "rounded-xl" : "rounded-xl"} overflow-hidden`}>
                    <img src={it?.src} alt={it?.alt} className="w-full object-cover aspect-[4/3]" />
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* md+ (چیدمان قبلی) */}
          <div className="hidden md:grid grid-cols-12 gap-1 h-[350px]">
            <Card className="col-span-12 sm:col-span-7 rounded-l-3xl overflow-hidden">
              <img src={big?.src} alt={big?.alt} className="h-full w-full object-cover aspect-[4/3]" />
            </Card>
            <div className="col-span-12 sm:col-span-5 grid gap-1">
              <Card className="overflow-hidden rounded-tr-3xl">
                <img src={topRight?.src} alt={topRight?.alt} className="h-full w-full object-cover aspect-[4/3]" />
              </Card>
              <Card className="overflow-hidden rounded-br-3xl">
                <img src={bottomRight?.src} alt={bottomRight?.alt} className="h-full w-full object-cover aspect-[4/3]" />
              </Card>
            </div>
          </div>
        </div>

        {/* ستون ۳: Age + Experience + Image پایین
            موبایل باید اول بیاد → order-2 */}
      
{/* Article card — موبایل قبل از Age/Experience؛ موبایل بدون عکس */}
<div className="order-2 md:order-none grid">
  <Card className="overflow-hidden flex self-start rounded-3xl">
    <div className="w-full md:h-[350px]">
      {/* عکس فقط در دسکتاپ */}
      <div className="hidden md:block col-span-12 sm:col-span-6 h-1/2">
        {article.image && (
          <img src={article.image} alt="hana" className="h-full w-full object-cover aspect-[3/2] md:aspect-[4/3]" />
        )}
      </div>
      <div className="col-span-12 sm:col-span-6 p-4 sm:p-5">
        <p className="text-sm text-neutral-600">
          Hana Ghanati is a front-end developer with a background in computer engineering,
          UI/UX design, and modern web technologies.
        </p>
      </div>
    </div>
  </Card>
</div>

{/* Age + Experience (افقی در موبایل) + Image پایین فقط دسکتاپ */}
<div className="order-3 md:order-none grid grid-cols-2 gap-2 md:grid-cols-2 md:h-[350px]">
  {/* Age */}
  <Card className="bg-rose-50 rounded-3xl md:h-[175px]">
    <div className="p-5 text-center">
      <div className="text-sm font-bold my-1 text-neutral-600">{stats[0]?.label || "Stat"}</div>
      <div className="text-2xl xl:my-6 font-semibold tracking-tight">{stats[0]?.value}</div>
      {stats[0]?.sub && <div className="mt-2 text-sm text-neutral-600">{stats[0]?.sub}</div>}
    </div>
  </Card>

  {/* Experience */}
  <Card className="bg-rose-50 rounded-3xl text-center md:h-[175px]">
    <div className="p-5">
      <div className="mt-2 space-y-1 text-base font-medium">
        <p className="font-semibold text-2xl xl:mb-5">6 years</p>
        <span className="font-semibold">Experience</span>
        <p className="text-sm text-neutral-400 xl:mt-6">Since 2015</p>
      </div>
    </div>
  </Card>

  {/* Image پایین → فقط دسکتاپ */}
  <Card className="hidden md:block overflow-hidden rounded-3xl col-span-2">
    <div className="relative">
      <img src="/hanas/pic5.jpg" alt="avatar" className="w-full object-cover aspect-[4/3]" />
    </div>
  </Card>
</div>
         

      </div>
    </div>
  );
}