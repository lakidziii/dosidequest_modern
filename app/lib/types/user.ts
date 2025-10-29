// Typy pro uživatele v DoSideQuest aplikaci

export type UserRole = 'user' | 'mod' | 'admin'

export interface User {
  id: string
  username: string
  nickname: string
  email: string
  role: UserRole
  rank: number
  xp: number
  achievements: string[]
  created_at: string
  updated_at: string
}

export interface CreateUserData {
  username: string
  nickname?: string
  email: string
  password: string
  role?: UserRole
}

export interface UpdateUserData {
  username?: string
  nickname?: string
  email?: string
  role?: UserRole
  rank?: number
  xp?: number
  achievements?: string[]
}

export interface UserProfile {
  id: string
  username: string
  nickname: string
  role: UserRole
  rank: number
  xp: number
  achievements: string[]
  created_at: string
}

// Utility typy
export type PublicUserData = Omit<User, 'email'>
export type UserStats = Pick<User, 'rank' | 'xp' | 'achievements'>