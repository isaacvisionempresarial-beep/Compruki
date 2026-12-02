import { redirect } from "next/navigation";
import { LoginScreen } from "@/components/auth/login-screen";
import { getAuthUser, userHasPanelMembership } from "@/server/customer-auth";
import { loginMetadata } from "@/app/ingresar/page-metadata";
import { parseLoginParams, type LoginSearchParams } from "@/app/ingresar/page-params";
export const metadata = loginMetadata;
export default async function LoginPage({ searchParams }: { searchParams: Promise<LoginSearchParams> }) {
  const { initialMode, linkError, accessDenied, otherStore } = parseLoginParams(await searchParams);
  const user = await getAuthUser();
  if (user && initialMode !== "nueva-clave" && !accessDenied && !otherStore) redirect((await userHasPanelMembership(user.id)) ? "/panel" : "/tienda/cuenta");
  return <LoginScreen initialMode={initialMode} linkError={linkError} accessDenied={accessDenied} otherStore={otherStore} />;
}
