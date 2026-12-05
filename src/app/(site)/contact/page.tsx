import type { Metadata } from "next";
import PageHero from "@/components/site/PageHero";
import ContactSection from "@/components/site/ContactSection";
import { getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Contact Us" };

export default async function ContactPage() {
  const [site, contact] = await Promise.all([getSettings("site"), getSettings("contact")]);
  return (
    <>
      <PageHero title={contact.title} subtitle={contact.intro} />
      <ContactSection site={site} contact={contact} />
    </>
  );
}
