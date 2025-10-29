import { supabase } from '../supabase'
import { User, CreateUserData, UpdateUserData, UserProfile } from '../types/user'

export class UserService {
  // Vytvoření nového uživatele
  static async createUser(userData: CreateUserData): Promise<{ user: User | null; error: string | null }> {
    try {
      // Nejdříve vytvoříme uživatele v auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: userData.email,
        password: userData.password,
      })

      if (authError) {
        return { user: null, error: authError.message }
      }

      if (!authData.user) {
        return { user: null, error: 'Nepodařilo se vytvořit uživatele' }
      }

      // Pak vytvoříme záznam v naší tabulce users
      const { data, error } = await supabase
        .from('users')
        .insert({
          id: authData.user.id,
          username: userData.username,
          nickname: userData.nickname || userData.username,
          email: userData.email,
          password_hash: 'handled_by_auth', // Supabase Auth se stará o hesla
          role: userData.role || 'user'
        })
        .select()
        .single()

      if (error) {
        // Pokud se nepodaří vytvořit záznam v users, smažeme auth uživatele
        await supabase.auth.admin.deleteUser(authData.user.id)
        return { user: null, error: error.message }
      }

      return { user: data, error: null }
    } catch (error) {
      return { user: null, error: 'Neočekávaná chyba při vytváření uživatele' }
    }
  }

  // Získání uživatele podle ID
  static async getUserById(id: string): Promise<{ user: User | null; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        return { user: null, error: error.message }
      }

      return { user: data, error: null }
    } catch (error) {
      return { user: null, error: 'Chyba při načítání uživatele' }
    }
  }

  // Získání uživatele podle username
  static async getUserByUsername(username: string): Promise<{ user: UserProfile | null; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('id, username, nickname, role, rank, xp, achievements, created_at')
        .eq('username', username)
        .single()

      if (error) {
        return { user: null, error: error.message }
      }

      return { user: data, error: null }
    } catch (error) {
      return { user: null, error: 'Chyba při načítání uživatele' }
    }
  }

  // Aktualizace uživatele
  static async updateUser(id: string, updates: UpdateUserData): Promise<{ user: User | null; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('users')
        .update(updates)
        .eq('id', id)
        .select()
        .single()

      if (error) {
        return { user: null, error: error.message }
      }

      return { user: data, error: null }
    } catch (error) {
      return { user: null, error: 'Chyba při aktualizaci uživatele' }
    }
  }

  // Přidání XP
  static async addXP(id: string, xpAmount: number): Promise<{ user: User | null; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('users')
        .update({ 
          xp: supabase.raw(`xp + ${xpAmount}`) 
        })
        .eq('id', id)
        .select()
        .single()

      if (error) {
        return { user: null, error: error.message }
      }

      return { user: data, error: null }
    } catch (error) {
      return { user: null, error: 'Chyba při přidávání XP' }
    }
  }

  // Přidání achievement
  static async addAchievement(id: string, achievement: string): Promise<{ user: User | null; error: string | null }> {
    try {
      // Nejdříve získáme současné achievements
      const { data: currentUser, error: fetchError } = await supabase
        .from('users')
        .select('achievements')
        .eq('id', id)
        .single()

      if (fetchError) {
        return { user: null, error: fetchError.message }
      }

      // Zkontrolujeme, jestli achievement už neexistuje
      const currentAchievements = currentUser.achievements || []
      if (currentAchievements.includes(achievement)) {
        return { user: null, error: 'Achievement už existuje' }
      }

      // Přidáme nový achievement
      const newAchievements = [...currentAchievements, achievement]

      const { data, error } = await supabase
        .from('users')
        .update({ achievements: newAchievements })
        .eq('id', id)
        .select()
        .single()

      if (error) {
        return { user: null, error: error.message }
      }

      return { user: data, error: null }
    } catch (error) {
      return { user: null, error: 'Chyba při přidávání achievement' }
    }
  }

  // Získání top uživatelů podle XP
  static async getTopUsers(limit: number = 10): Promise<{ users: UserProfile[]; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('id, username, nickname, role, rank, xp, achievements, created_at')
        .order('xp', { ascending: false })
        .limit(limit)

      if (error) {
        return { users: [], error: error.message }
      }

      return { users: data || [], error: null }
    } catch (error) {
      return { users: [], error: 'Chyba při načítání top uživatelů' }
    }
  }

  // Vyhledání uživatelů podle username
  static async searchUsers(query: string, limit: number = 20): Promise<{ users: UserProfile[]; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('id, username, nickname, role, rank, xp, achievements, created_at')
        .ilike('username', `%${query}%`)
        .limit(limit)

      if (error) {
        return { users: [], error: error.message }
      }

      return { users: data || [], error: null }
    } catch (error) {
      return { users: [], error: 'Chyba při vyhledávání uživatelů' }
    }
  }
}