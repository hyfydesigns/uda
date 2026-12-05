import Image from "next/image";

export default function PageHero({ title, subtitle, image }: { title: string; subtitle?: string; image?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-900 text-white">
      {image && <Image src={image} alt="" fill className="-z-10 object-cover opacity-25" sizes="100vw" priority />}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-950/80 via-brand-900/70 to-brand-700/60" />
      <div className="container-site py-16 sm:py-20">
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-lg text-brand-100">{subtitle}</p>}
      </div>
    </section>
  );
}
