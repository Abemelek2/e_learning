import { auth } from "@/lib/auth"

export type AuthSession = {
  user: {
    id: string
    role: string
    name?: string | null
    email?: string | null
  }
}

export const session = async () => {
  const session = await auth()
  return session as AuthSession
}

export const getSession = async () => {
  const session = await auth()
  return session
}

export const getCurrentUser = async () => {
  const session = await auth()
  return session?.user
}