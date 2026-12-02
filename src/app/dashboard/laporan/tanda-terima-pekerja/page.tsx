import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { resolveEffectiveRole } from "@/lib/roleResolver";
import { LpjTandaTerimaPekerjaTab } from "@/components/dashboard/kesra/lpj/LpjTandaTerimaPekerjaTab";

export default async function TandaTerimaPekerjaReportPage() {
  const session = await getServerSession(authOptions);
  const role = resolveEffectiveRole(session?.user as any);
  
  if (!session?.user || !["OPERATOR_DESA", "ADMIN_DESA", "ADMIN_MASTER", "KASI_KESEJAHTERAAN", "KAUR_PERENCANAAN", "KADES", "SEKDES"].includes(role)) {
    redirect("/dashboard");
  }

  return (
    <div className="max-w-7xl mx-auto py-8 px-4">
      <LpjTandaTerimaPekerjaTab session={session} />
    </div>
  );
}
