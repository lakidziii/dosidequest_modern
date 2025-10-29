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
  friends: string[]  // Pole ID přátel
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
  friends?: string[]  // Pole ID přátel
}

export interface UserProfile {
  id: string
  username: string
  nickname: string
  role: UserRole
  rank: number
  xp: number
  achievements: string[]
  friends: string[]  // Pole ID přátel
  created_at: string
}

// Typy pro žádosti o přátelství
export interface FriendRequest {
  id: string
  from_user_id: string
  to_user_id: string
  from_user: UserProfile
  to_user: UserProfile
  status: 'pending' | 'accepted' | 'declined'
  created_at: string
}

// Utility typy
export type PublicUserData = Omit<User, 'email'>
export type UserStats = Pick<User, 'rank' | 'xp' | 'achievements'>