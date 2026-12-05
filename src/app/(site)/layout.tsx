import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import { getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const site = await getSettings("site");
  return (
    <>
      <Header name={site.name} shortName={site.shortName} logo={site.logo} />
      <main className="flex-1">{children}</main>
      <Footer site={site} />
    </>
  );
}
