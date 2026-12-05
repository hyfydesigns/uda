import PageHeader from "@/components/admin/PageHeader";
import { createService } from "../../../actions";
import ServiceForm from "../ServiceForm";

export const metadata = { title: "Add service" };

export default function NewServicePage() {
  return (
    <>
      <PageHeader title="Add service" back={{ href: "/admin/services", label: "Services" }} />
      <div className="card"><ServiceForm action={createService} /></div>
    </>
  );
}
