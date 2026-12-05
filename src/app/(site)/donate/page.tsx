import type { Metadata } from "next";
import Image from "next/image";
import { HandHeart, Landmark, Mail } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import DonateWidget from "@/components/site/DonateWidget";
import EmbedHtml from "@/components/site/EmbedHtml";
import { getServices, getSettings } from "@/lib/data";
import { parseAmounts } from "@/lib/donations";
import { paragraphs } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Donate", description: "Support the Uruan Development Association, USA, Inc." };

export default async function DonatePage() {
  const [site, donate, services] = await Promise.all([getSettings("site"), getSettings("donate"), getServices()]);
  const amounts = parseAmounts(donate.amounts);

  return (
    <>
      <PageHero title={donate.title} subtitle={donate.intro} image={donate.image} />
      <section className="py-16">
        <div className="container-site grid items-start gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <div className="prose-site text-lg text-slate-700">
              {paragraphs(donate.body).map((p, i) => <p key={i}>{p}</p>)}
            </div>
            {services.length > 0 && (
              <div className="mt-10">
                <h2 className="font-display text-2xl font-bold text-brand-900">Your gift supports</h2>
                <ul className="mt-5 space-y-4">
                  {services.map((s) => (
                    <li key={s.id} className="flex gap-4 rounded-2xl border border-brand-100 p-4">
                      {s.image && (
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                          <Image src={s.image} alt="" fill sizes="80px" className="object-cover" />
                        </div>
                      )}
                      <div>
                        <h3 className="font-semibold text-brand-900">{s.title}</h3>
                        <p className="mt-1 line-clamp-2 text-sm text-slate-600">{s.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="space-y-6 lg:sticky lg:top-28">
            <div id="give" className="rounded-3xl border border-brand-100 bg-white p-6 shadow-lg sm:p-8">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-gold-100 p-3 text-gold-600"><HandHeart className="h-6 w-6" /></span>
                <h2 className="font-display text-2xl font-bold text-brand-900">Make a donation</h2>
              </div>
              {donate.embedCode ? (
                <EmbedHtml html={donate.embedCode} className="mt-6" />
              ) : (
                <DonateWidget
                  amounts={amounts}
                  donationUrl={donate.donationUrl}
                  buttonLabel={donate.buttonLabel}
                  comingSoonMessage={donate.comingSoonMessage}
                />
              )}
              {donate.taxNote && <p className="mt-6 text-xs text-slate-500">{donate.taxNote}</p>}
            </div>

            <div className="rounded-3xl bg-brand-900 p-6 text-white sm:p-8">
              <div className="flex items-center gap-3">
                <Landmark className="h-6 w-6 text-gold-300" />
                <h2 className="font-display text-xl font-bold">{donate.otherWaysTitle}</h2>
              </div>
              <p className="mt-3 whitespace-pre-line text-brand-100">{donate.otherWays}</p>
              {site.email && (
                <a href={`mailto:${site.email}?subject=Donation`} className="btn-gold mt-5">
                  <Mail className="h-4 w-4" /> Contact us
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
