import { Mail, Phone, MapPin } from "lucide-react";
import type { ContactSettings, SiteSettings } from "@/lib/content-defaults";
import SectionHeading from "./SectionHeading";
import ContactForm from "./ContactForm";

export default function ContactSection({ site, contact }: { site: SiteSettings; contact: ContactSettings }) {
  return (
    <section id="contact" className="py-20">
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <SectionHeading eyebrow="Get in touch" title={contact.title} intro={contact.intro} />
          <ul className="mt-8 space-y-5">
            {site.email && (
              <li className="flex items-start gap-4">
                <span className="rounded-full bg-brand-50 p-3 text-brand-700"><Mail className="h-5 w-5" /></span>
                <div>
                  <p className="text-sm font-semibold text-slate-500">E-mail</p>
                  <a href={`mailto:${site.email}`} className="text-lg font-semibold break-all text-brand-800 hover:underline">{site.email}</a>
                </div>
              </li>
            )}
            {site.phone && (
              <li className="flex items-start gap-4">
                <span className="rounded-full bg-brand-50 p-3 text-brand-700"><Phone className="h-5 w-5" /></span>
                <div>
                  <p className="text-sm font-semibold text-slate-500">Association&apos;s phone</p>
                  <a href={`tel:${site.phone.replace(/[^0-9+]/g, "")}`} className="text-lg font-semibold text-brand-800 hover:underline">{site.phone}</a>
                </div>
              </li>
            )}
            {site.address && (
              <li className="flex items-start gap-4">
                <span className="rounded-full bg-brand-50 p-3 text-brand-700"><MapPin className="h-5 w-5" /></span>
                <div>
                  <p className="text-sm font-semibold text-slate-500">Mailing address</p>
                  <p className="text-lg whitespace-pre-line text-brand-800">{site.address}</p>
                </div>
              </li>
            )}
          </ul>
        </div>
        <div className="rounded-2xl border border-brand-100 bg-white p-6 shadow-sm sm:p-8">
          <h3 className="font-display text-2xl font-bold text-brand-900">{contact.formTitle}</h3>
          <ContactForm successMessage={contact.successMessage} />
        </div>
      </div>
    </section>
  );
}
