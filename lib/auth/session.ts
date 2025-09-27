import { auth } from "@/lib/auth";

export type AuthSession = {
  user: {
    id: string
    role: string
    name?: string | null
    email?: string | null
  }
}

export async function getAuthSession() {
  const session = await auth();
  return session as AuthSession;
}

export async function getCurrentUser() {
  const session = await getAuthSession();
  return session?.user;
}

export async function checkRole(allowedRoles: string[]) {
  const user = await getCurrentUser();
  if (!user) return false;
  return allowedRoles.includes(user.role);
}