import { redirect } from "next/navigation";
import { LoginScreen } from "@/components/auth/login-screen";
import { getAuthUser, userHasPanelMembership } from "@/server/customer-auth";
import { loginMetadata } from "@/app/ingresar/page-metadata";

export const metadata = loginMetadata;

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ modo?: string; error?: string }>;
}) {
  const params = await searchParams;
  const initialMode = params.modo === "nueva-clave" ? "nueva-clave" : params.error === "enlace" ? "recovery" : "login";
  const linkError = params.error === "enlace";
  const accessDenied = params.error === "sin-acceso";
  const otherStore = params.error === "otra-tienda";

  const user = await getAuthUser();
  if (user && initialMode !== "nueva-clave" && !accessDenied && !otherStore) {
    if (await userHasPanelMembership(user.id)) redirect("/panel");
    redirect("/tienda/cuenta");
  }

  return <LoginScreen initialMode={initialMode} linkError={linkError} accessDenied={accessDenied} otherStore={otherStore} />;
}
