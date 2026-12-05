import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db, schema } from "@/db";
import PageHeader from "@/components/admin/PageHeader";
import DeleteButton from "@/components/admin/DeleteButton";
import { deleteService, updateService } from "../../../actions";
import ServiceForm from "../ServiceForm";

export const metadata = { title: "Edit service" };

export default async function EditServicePage({ params }: PageProps<"/admin/services/[id]">) {
  const { id } = await params;
  const [service] = await db.select().from(schema.services).where(eq(schema.services.id, Number(id)));
  if (!service) notFound();
  return (
    <>
      <PageHeader
        title={service.title}
        back={{ href: "/admin/services", label: "Services" }}
        actions={<DeleteButton action={deleteService} id={service.id} />}
      />
      <div className="card"><ServiceForm action={updateService.bind(null, service.id)} service={service} /></div>
    </>
  );
}
