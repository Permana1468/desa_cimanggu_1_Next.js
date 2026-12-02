import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { resolveEffectiveRole } from "@/lib/roleResolver";
import { LpjBastPekerjaanTab } from "@/components/dashboard/kesra/lpj/LpjBastPekerjaanTab";

export default async function BastPekerjaanReportPage() {
  const session = await getServerSession(authOptions);
  const role = resolveEffectiveRole(session?.user as any);
  
  if (!session?.user || !["OPERATOR_DESA", "ADMIN_DESA", "ADMIN_MASTER", "KASI_KESEJAHTERAAN", "KAUR_PERENCANAAN", "KADES", "SEKDES"].includes(role)) {
    redirect("/dashboard");
  }

  return (
    <div className="max-w-7xl mx-auto py-8 px-4">
      <LpjBastPekerjaanTab session={session} />
    </div>
  );
}
