import type { Metadata } from "next";
import Image from "next/image";
import { Eye, Target } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import MemberCard from "@/components/site/MemberCard";
import SectionHeading from "@/components/site/SectionHeading";
import { getMembers, getServices, getSettings } from "@/lib/data";
import { paragraphs } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "About Us" };

export default async function AboutPage() {
  const [site, about, executives, trustees, services] = await Promise.all([
    getSettings("site"),
    getSettings("about"),
    getMembers("executive"),
    getMembers("trustee"),
    getServices(),
  ]);

  return (
    <>
      <PageHero title={about.title} subtitle={site.tagline} image={about.image} />

      <section className="py-20">
        <div className="container-site grid items-start gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="prose-site text-lg text-slate-700">
            {paragraphs(about.paragraphs).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="space-y-6">
            {about.image && (
              <Image src={about.image} alt="" width={1600} height={1200} sizes="(min-width: 1024px) 40vw, 100vw" className="h-auto w-full rounded-2xl shadow-lg" />
            )}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {about.mission && (
                <div className="rounded-2xl bg-brand-50 p-6">
                  <Target className="h-7 w-7 text-brand-700" />
                  <h3 className="mt-3 font-display text-lg font-bold text-brand-900">Our Mission</h3>
                  <p className="mt-2 text-slate-700">{about.mission}</p>
                </div>
              )}
              {about.vision && (
                <div className="rounded-2xl bg-gold-100 p-6">
                  <Eye className="h-7 w-7 text-gold-600" />
                  <h3 className="mt-3 font-display text-lg font-bold text-brand-900">Our Vision</h3>
                  <p className="mt-2 text-slate-700">{about.vision}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="leadership" className="scroll-mt-24 bg-sand py-20">
        <div className="container-site">
          {executives.length > 0 && (
            <>
              <SectionHeading eyebrow="Leadership" title={about.executivesTitle} />
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {executives.map((m) => (
                  <MemberCard key={m.id} member={m} />
                ))}
              </div>
            </>
          )}
          {trustees.length > 0 && (
            <div className="mt-20">
              <SectionHeading eyebrow="Governance" title={about.trusteesTitle} />
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {trustees.map((m) => (
                  <MemberCard key={m.id} member={m} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {services.length > 0 && (
        <section className="py-20">
          <div className="container-site">
            <SectionHeading eyebrow="What we do" title="Our Services & Initiatives" />
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {services.map((s) => (
                <article key={s.id}>
                  {s.image && (
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                      <Image src={s.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                    </div>
                  )}
                  <h3 className="mt-5 font-display text-xl font-bold text-brand-900">{s.title}</h3>
                  <p className="mt-2 text-slate-600">{s.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
