import PageHeader from "@/components/admin/PageHeader";
import { createMember } from "../../../actions";
import MemberForm from "../MemberForm";

export const metadata = { title: "Add person" };

export default function NewMemberPage() {
  return (
    <>
      <PageHeader title="Add person" back={{ href: "/admin/leadership", label: "Leadership" }} />
      <div className="card"><MemberForm action={createMember} /></div>
    </>
  );
}
