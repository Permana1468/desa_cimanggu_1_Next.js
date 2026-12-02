/**
 * Menormalkan role efektif untuk akun KAUR dan KASI yang di database tersimpan
 * sebagai "KAUR" atau "KASI" umum berdasarkan email/nama lengkapnya.
 */
export function resolveEffectiveRole(user: {
  role?: string | null;
  email?: string | null;
  name?: string | null;
  fullName?: string | null;
} | null | undefined): string {
  if (!user) return "";
  const baseRole = String(user.role || "").toUpperCase();
  const email = String(user.email || "").toLowerCase();
  const name = String(user.name || user.fullName || "").toLowerCase();

  if (baseRole === "KAUR") {
    if (email.includes("perencanaan") || name.includes("perencanaan")) return "KAUR_PERENCANAAN";
    if (email.includes("keuangan") || name.includes("keuangan")) return "KAUR_KEUANGAN";
    if (email.includes("tu") || email.includes("umum") || name.includes("tata usaha")) return "KAUR_TU";
  }

  if (baseRole === "KASI") {
    if (email.includes("pemerintahan") || name.includes("pemerintahan")) return "KASI_PEMERINTAHAN";
    if (email.includes("pelayanan") || name.includes("pelayanan")) return "KASI_PELAYANAN";
    if (email.includes("kesra") || email.includes("kesejahteraan") || name.includes("kesejahteraan")) {
      return "KASI_KESEJAHTERAAN";
    }
  }

  return baseRole;
}

