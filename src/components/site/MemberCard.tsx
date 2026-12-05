import Image from "next/image";
import { Mail, User } from "lucide-react";
import type { Member } from "@/db/schema";

export default function MemberCard({ member }: { member: Member }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm transition hover:shadow-md">
      <div className="relative aspect-[4/5] bg-brand-50">
        {member.photo ? (
          <Image
            src={member.photo}
            alt={member.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-brand-300">
            <User className="h-20 w-20" />
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-display text-lg font-bold text-brand-900">{member.name}</h3>
        <p className="mt-1 text-sm font-semibold text-gold-600">{member.title}</p>
        {member.bio && <p className="mt-3 text-sm text-slate-600">{member.bio}</p>}
        {member.email && (
          <a
            href={`mailto:${member.email}`}
            className="mt-3 inline-flex items-center gap-1.5 text-sm break-all text-brand-700 hover:underline"
          >
            <Mail className="h-4 w-4 shrink-0" /> {member.email}
          </a>
        )}
      </div>
    </article>
  );
}
