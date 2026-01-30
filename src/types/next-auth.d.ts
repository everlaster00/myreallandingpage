import { DefaultSession } from "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      role: 'ADMIN' | 'USER'
      nickname?: string | null
      isDeleted?: boolean
    } & DefaultSession["user"]
  }

  interface User {
    id: string
    role: 'ADMIN' | 'USER'
    nickname?: string | null
    isDeleted?: boolean
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string
    role: 'ADMIN' | 'USER'
    nickname?: string | null
    isDeleted?: boolean
  }
}
