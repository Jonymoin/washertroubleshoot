import { Link } from "wouter";
import { PhoneCall } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { areaSeo } from "@/lib/route-seo";
import { trackGoogleAdsConversion } from "@/lib/googleAds";
import { brands, problems } from "./repair-data";
import { areas, type Area } from "./area-data";

const track = () => trackGoogleAdsConversion("tel:+6584130016");

export default function AreaDetail({ area }: { area: Area }) {
  useSEO(areaSeo(area));
  const wa = `https://wa.me/6584130016?text=${encodeURIComponent(`Hi, I need washing machine repair in ${area.name}.`)}`;
  const accent = { backgroundColor: area.accent, color: area.dark };

  return (
    <div className="flex flex-col">
      {/* Hero: the second background shows if the area image is missing */}
      <section
        className="relative bg-cover bg-center py-20 md:py-32"
        style={{ backgroundColor: area.dark, backgroundImage: `url('${area.image}'), url('/hero-laundry.webp')` }}
      >
        <div className="absolute inset-0" style={{ background: `linear-gradient(90deg, ${area.dark}f2, ${area.dark}b3 55%, ${area.dark}33)` }} />
        <div className="container relative mx-auto px-4 md:px-6 text-white">
          <div className="max-w-2xl">
            <h1 className="mb-6 text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">
              Washing Machine Repair in {area.name}
            </h1>
            <p className="mb-8 text-lg text-slate-200 md:text-xl">{area.intro}</p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a href={wa} target="_blank" rel="noopener noreferrer" onClick={track} className="rounded-full px-8 py-4 text-center text-lg font-bold" style={accent}>
                WhatsApp Us Now
              </a>
              <a href="tel:+6584130016" onClick={track} className="flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-8 py-4 text-lg font-semibold text-white hover:bg-white/25">
                <PhoneCall className="h-5 w-5" /> +65 8413 0016
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: area.dark }}>
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="mb-10 text-center text-3xl font-bold text-white md:text-4xl">
            Common Washer Problems We Solve in {area.name}
          </h2>
          <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-3">
            {problems.slice(0, 10).map((p) => (
              <Link key={p.slug} href={`/problems/${p.slug}`} className="flex flex-col gap-3 rounded-2xl border border-white/10 border-t-4 bg-white/5 p-6 hover:bg-white/10" style={{ borderTopColor: area.accent }}>
                <h3 className="text-lg font-bold text-white">{p.name}</h3>
                <p className="line-clamp-3 text-sm leading-relaxed text-slate-300">{p.intro}</p>
                <span className="mt-auto text-sm font-semibold" style={{ color: area.accent }}>See causes and tips</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="mb-10 text-center text-3xl font-bold text-slate-900 md:text-4xl">Brands We Service in {area.name}</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {brands.map((b) => (
              <Link key={b.slug} href={`/brands/${b.slug}`} className="rounded-xl px-4 py-5 text-center font-bold shadow-lg hover:opacity-85" style={{ backgroundColor: area.dark, color: area.accent }}>
                {b.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 text-center" style={accent}>
        <div className="container mx-auto px-4">
          <h2 className="mb-6 text-3xl font-bold">Need your washer fixed in {area.name}?</h2>
          <Link href="/contact" className="inline-block rounded-full px-8 py-4 text-lg font-bold text-white" style={{ backgroundColor: area.dark }}>
            Book a Repair
          </Link>
          <h3 className="mb-4 mt-12 text-lg font-bold">Other areas we cover</h3>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {areas.filter((a) => a.slug !== area.slug).map((a) => (
              <Link key={a.slug} href={`/areas/${a.slug}`} className="underline underline-offset-4" style={{ color: area.dark }}>
                {a.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
