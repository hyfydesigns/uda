import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db, schema } from "@/db";
import PageHeader from "@/components/admin/PageHeader";
import DeleteButton from "@/components/admin/DeleteButton";
import { deleteMember, updateMember } from "../../../actions";
import MemberForm from "../MemberForm";

export const metadata = { title: "Edit person" };

export default async function EditMemberPage({ params }: PageProps<"/admin/leadership/[id]">) {
  const { id } = await params;
  const [member] = await db.select().from(schema.members).where(eq(schema.members.id, Number(id)));
  if (!member) notFound();
  return (
    <>
      <PageHeader
        title={member.name}
        back={{ href: "/admin/leadership", label: "Leadership" }}
        actions={<DeleteButton action={deleteMember} id={member.id} confirmText={`Remove ${member.name}?`} />}
      />
      <div className="card"><MemberForm action={updateMember.bind(null, member.id)} member={member} /></div>
    </>
  );
}
