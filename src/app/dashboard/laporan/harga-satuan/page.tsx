import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { resolveEffectiveRole } from "@/lib/roleResolver";
import { CyberPlanHargaSatuanWrapper } from "@/components/dashboard/roles/operator/CyberPlanHargaSatuanWrapper";

export default async function HargaSatuanPage() {
  const session = await getServerSession(authOptions);
  const role = resolveEffectiveRole(session?.user as any);
  
  // Guard access
  if (!session?.user || !["OPERATOR_DESA", "KAUR_PERENCANAAN", "ADMIN_DESA", "ADMIN_MASTER"].includes(role)) {
    redirect("/dashboard");
  }

  return (
    <div className="max-w-7xl mx-auto py-8">
      <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-200">
         <CyberPlanHargaSatuanWrapper />
      </div>
    </div>
  );
}
