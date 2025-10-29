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
        // Pokud uživatel neexistuje v tabulce users, zkusíme ho vytvořit
        if (error.code === 'PGRST116') {
          return await this.createUserFromAuth(id)
        }
        return { user: null, error: error.message }
      }

      return { user: data, error: null }
    } catch (error) {
      return { user: null, error: 'Chyba při načítání uživatele' }
    }
  }

  // Vytvoření uživatele z Auth dat (pokud neexistuje v tabulce users)
  static async createUserFromAuth(authId: string): Promise<{ user: User | null; error: string | null }> {
    try {
      // Získáme auth uživatele
      const { data: authUser, error: authError } = await supabase.auth.admin.getUserById(authId)
      
      if (authError || !authUser.user) {
        // Zkusíme získat aktuální session
        const { data: { session } } = await supabase.auth.getSession()
        if (!session?.user || session.user.id !== authId) {
          return { user: null, error: 'Nepodařilo se získat auth data uživatele' }
        }
        
        // Použijeme data ze session
        const email = session.user.email
        const username = email?.split('@')[0] || `user_${authId.slice(0, 8)}`
        
        const { data, error } = await supabase
          .from('users')
          .insert({
            id: authId,
            username: username,
            nickname: username,
            email: email || '',
            password_hash: 'handled_by_auth',
            role: 'user',
            rank: 1,
            xp: 0,
            achievements: []
          })
          .select()
          .single()

        if (error) {
          return { user: null, error: `Nepodařilo se vytvořit uživatele: ${error.message}` }
        }

        return { user: data, error: null }
      }

      // Použijeme auth data
      const email = authUser.user.email
      const username = email?.split('@')[0] || `user_${authId.slice(0, 8)}`
      
      const { data, error } = await supabase
        .from('users')
        .insert({
          id: authId,
          username: username,
          nickname: username,
          email: email || '',
          password_hash: 'handled_by_auth',
          role: 'user',
          rank: 1,
          xp: 0,
          achievements: [],
          friends: []  // Inicializace prázdného seznamu přátel
        })
        .select()
        .single()

      if (error) {
        return { user: null, error: `Nepodařilo se vytvořit uživatele: ${error.message}` }
      }

      return { user: data, error: null }
    } catch (error) {
      return { user: null, error: 'Neočekávaná chyba při vytváření uživatele' }
    }
  }

  // Získání uživatele podle username
  static async getUserByUsername(username: string): Promise<{ user: UserProfile | null; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('id, username, nickname, email, role, rank, xp, achievements, friends, created_at')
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
      console.log(`UserService.addXP: Přidávám ${xpAmount} XP pro uživatele ${id}`)
      
      // Nejdříve získáme aktuální data uživatele
      const { data: currentUser, error: fetchError } = await supabase
        .from('users')
        .select('xp, rank')
        .eq('id', id)
        .single()

      if (fetchError) {
        console.error('UserService.addXP: Chyba při načítání aktuálních dat:', fetchError)
        return { user: null, error: fetchError.message }
      }

      console.log(`UserService.addXP: Aktuální XP: ${currentUser.xp}, Aktuální rank: ${currentUser.rank}`)

      // Vypočítáme nové XP
      const newXP = (currentUser.xp || 0) + xpAmount
      console.log(`UserService.addXP: Nové XP: ${newXP}`)

      // Vypočítáme kolik nových ranků se má přidat
      // Pouze z přidaného XP, ne z celkového!
      const oldXPRemainder = (currentUser.xp || 0) % 1000
      const newXPTotal = oldXPRemainder + xpAmount
      const newRanksToAdd = Math.floor(newXPTotal / 1000)
      
      const currentRank = currentUser.rank || 1
      const newRank = currentRank + newRanksToAdd
      
      console.log(`UserService.addXP: Aktuální XP zbytek: ${oldXPRemainder}, Přidané XP: ${xpAmount}`)
      console.log(`UserService.addXP: Nových ranků k přidání: ${newRanksToAdd}`)
      console.log(`UserService.addXP: Aktuální rank: ${currentRank}, Nový rank: ${newRank}`)

      // Aktualizujeme XP a rank
      const { data, error } = await supabase
        .from('users')
        .update({ 
          xp: newXP,
          rank: newRank  // Ukládáme nový rank
        })
        .eq('id', id)
        .select()
        .single()

      if (error) {
        console.error('UserService.addXP: Chyba při aktualizaci dat:', error)
        return { user: null, error: error.message }
      }

      console.log('UserService.addXP: Data úspěšně aktualizována:', data)
      return { user: data, error: null }
    } catch (error) {
      console.error('UserService.addXP: Neočekávaná chyba:', error)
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
        .select('id, username, nickname, role, rank, xp, achievements, friends, created_at')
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
  // Test funkce pro ověření připojení k databázi
  static async testConnection(): Promise<{ success: boolean; userCount: number; error?: string }> {
    try {
      console.log('Testování připojení k databázi...')
      
      const { data, error, count } = await supabase
        .from('users')
        .select('id', { count: 'exact' })
        .limit(1)

      console.log('Test připojení - data:', data, 'count:', count, 'error:', error)

      if (error) {
        return { success: false, userCount: 0, error: error.message }
      }

      return { success: true, userCount: count || 0 }
    } catch (error) {
      console.error('Chyba při testování připojení:', error)
      return { success: false, userCount: 0, error: 'Neočekávaná chyba' }
    }
  }

  // Získání všech uživatelů (pro testování)
  static async getAllUsers(limit: number = 10): Promise<{ users: UserProfile[]; error: string | null }> {
    try {
      console.log('Získávání všech uživatelů...')
      
      const { data, error } = await supabase
        .from('users')
        .select('id, username, nickname, role, rank, xp, achievements, friends, created_at')
        .limit(limit)

      console.log('Všichni uživatelé - data:', data, 'error:', error)

      if (error) {
        console.error('Chyba při získávání všech uživatelů:', error)
        return { users: [], error: error.message }
      }

      return { users: data || [], error: null }
    } catch (error) {
      console.error('Neočekávaná chyba při získávání všech uživatelů:', error)
      return { users: [], error: 'Chyba při získávání uživatelů' }
    }
  }

  static async searchUsers(query: string, limit: number = 20): Promise<{ users: UserProfile[]; error: string | null }> {
    try {
      console.log('UserService.searchUsers volán s dotazem:', query)
      
      const { data, error } = await supabase
        .from('users')
        .select('id, username, nickname, role, rank, xp, achievements, friends, created_at')
        .or(`username.ilike.%${query}%,nickname.ilike.%${query}%`)
        .limit(limit)

      console.log('Supabase odpověď - data:', data, 'error:', error)

      if (error) {
        console.error('Supabase chyba při vyhledávání:', error)
        return { users: [], error: error.message }
      }

      console.log('Vrácené uživatele:', data?.length || 0)
      return { users: data || [], error: null }
    } catch (error) {
      console.error('Neočekávaná chyba při vyhledávání:', error)
      return { users: [], error: 'Chyba při vyhledávání uživatelů' }
    }
  }

  // === SYSTÉM PŘÁTEL ===

  // Přidání přítele (nyní odesílá žádost o přátelství)
  static async addFriend(userId: string, friendId: string): Promise<{ success: boolean; error: string | null }> {
    // Přesměrujeme na sendFriendRequest
    return await this.sendFriendRequest(userId, friendId)
  }

  // Odebrání přítele
  static async removeFriend(userId: string, friendId: string): Promise<{ success: boolean; error: string | null }> {
    try {
      console.log(`UserService.removeFriend: Odebírám přítele ${friendId} pro uživatele ${userId}`)
      
      // Nejdříve získáme aktuální seznam přátel
      const { data: currentUser, error: fetchError } = await supabase
        .from('users')
        .select('friends')
        .eq('id', userId)
        .single()

      if (fetchError) {
        console.error('UserService.removeFriend: Chyba při načítání přátel:', fetchError)
        return { success: false, error: fetchError.message }
      }

      const currentFriends = currentUser.friends || []
      
      // Odebereme přítele ze seznamu
      const newFriends = currentFriends.filter(id => id !== friendId)

      // Aktualizujeme seznam přátel
      const { error } = await supabase
        .from('users')
        .update({ friends: newFriends })
        .eq('id', userId)

      if (error) {
        console.error('UserService.removeFriend: Chyba při aktualizaci přátel:', error)
        return { success: false, error: error.message }
      }

      console.log('UserService.removeFriend: Přítel úspěšně odebrán')
      return { success: true, error: null }
    } catch (error) {
      console.error('UserService.removeFriend: Neočekávaná chyba:', error)
      return { success: false, error: 'Chyba při odebírání přítele' }
    }
  }

  // Získání seznamu přátel s jejich daty
  static async getFriends(userId: string): Promise<{ friends: UserProfile[]; error: string | null }> {
    try {
      console.log(`UserService.getFriends: Načítám přátele pro uživatele ${userId}`)
      
      // Nejdříve získáme seznam ID přátel
      const { data: currentUser, error: fetchError } = await supabase
        .from('users')
        .select('friends')
        .eq('id', userId)
        .single()

      if (fetchError) {
        console.error('UserService.getFriends: Chyba při načítání ID přátel:', fetchError)
        return { friends: [], error: fetchError.message }
      }

      const friendIds = currentUser.friends || []
      
      if (friendIds.length === 0) {
        return { friends: [], error: null }
      }

      // Načteme data všech přátel
      const { data: friendsData, error } = await supabase
        .from('users')
        .select('id, username, nickname, role, rank, xp, achievements, friends, created_at')
        .in('id', friendIds)

      if (error) {
        console.error('UserService.getFriends: Chyba při načítání dat přátel:', error)
        return { friends: [], error: error.message }
      }

      console.log(`UserService.getFriends: Načteno ${friendsData?.length || 0} přátel`)
      return { friends: friendsData || [], error: null }
    } catch (error) {
      console.error('UserService.getFriends: Neočekávaná chyba:', error)
      return { friends: [], error: 'Chyba při načítání přátel' }
    }
  }

  // Kontrola, zda je uživatel přítel
  static async isFriend(userId: string, friendId: string): Promise<{ isFriend: boolean; error: string | null }> {
    try {
      const { data: currentUser, error: fetchError } = await supabase
        .from('users')
        .select('friends')
        .eq('id', userId)
        .single()

      if (fetchError) {
        return { isFriend: false, error: fetchError.message }
      }

      const friends = currentUser.friends || []
      return { isFriend: friends.includes(friendId), error: null }
    } catch (error) {
      return { isFriend: false, error: 'Chyba při kontrole přátelství' }
    }
  }

  // === SYSTÉM ŽÁDOSTÍ O PŘÁTELSTVÍ ===

  // Odeslání žádosti o přátelství
  static async sendFriendRequest(fromUserId: string, toUserId: string): Promise<{ success: boolean; error: string | null }> {
    try {
      console.log(`UserService.sendFriendRequest: Odesílám žádost od ${fromUserId} pro ${toUserId}`)
      
      // Kontrola, zda se uživatel nesnaží poslat žádost sám sobě
      if (fromUserId === toUserId) {
        return { success: false, error: 'Nemůžete poslat žádost o přátelství sám sobě' }
      }

      // Kontrola, zda už nejsou přátelé
      const { isFriend } = await this.isFriend(fromUserId, toUserId)
      if (isFriend) {
        return { success: false, error: 'Už jste přátelé' }
      }

      // Kontrola, zda už nebyla žádost odeslána
      const { data: existingRequest, error: checkError } = await supabase
        .from('friend_requests')
        .select('id')
        .eq('from_user_id', fromUserId)
        .eq('to_user_id', toUserId)
        .eq('status', 'pending')
        .single()

      if (existingRequest) {
        return { success: false, error: 'Žádost už byla odeslána' }
      }

      // Vytvoříme novou žádost o přátelství
      const { error: insertError } = await supabase
        .from('friend_requests')
        .insert({
          from_user_id: fromUserId,
          to_user_id: toUserId,
          status: 'pending'
        })

      if (insertError) {
        console.error('UserService.sendFriendRequest: Chyba při vytváření žádosti:', insertError)
        return { success: false, error: 'Chyba při odesílání žádosti' }
      }

      console.log('UserService.sendFriendRequest: Žádost úspěšně odeslána')
      return { success: true, error: null }
    } catch (error) {
      console.error('UserService.sendFriendRequest: Neočekávaná chyba:', error)
      return { success: false, error: 'Chyba při odesílání žádosti o přátelství' }
    }
  }

  // Přijetí žádosti o přátelství
  static async acceptFriendRequest(userId: string, fromUserId: string): Promise<{ success: boolean; error: string | null }> {
    try {
      console.log(`UserService.acceptFriendRequest: ${userId} přijímá žádost od ${fromUserId}`)

      // Najdeme žádost o přátelství
      const { data: request, error: requestError } = await supabase
        .from('friend_requests')
        .select('id')
        .eq('from_user_id', fromUserId)
        .eq('to_user_id', userId)
        .eq('status', 'pending')
        .single()

      console.log('Nalezená žádost:', { request, requestError })

      if (requestError || !request) {
        return { success: false, error: 'Žádost o přátelství neexistuje' }
      }

      // Získáme aktuální data obou uživatelů
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('friends')
        .eq('id', userId)
        .single()

      const { data: fromUserData, error: fromUserError } = await supabase
        .from('users')
        .select('friends')
        .eq('id', fromUserId)
        .single()

      console.log('Aktuální přátelé:', {
        userData: userData?.friends || [],
        fromUserData: fromUserData?.friends || [],
        userError,
        fromUserError
      })

      if (userError || fromUserError) {
        return { success: false, error: 'Chyba při načítání uživatelů' }
      }

      // Přidáme do přátel (kontrolujeme duplicity)
      const currentUserFriends = userData.friends || []
      const currentFromUserFriends = fromUserData.friends || []
      
      const updatedUserFriends = currentUserFriends.includes(fromUserId) 
        ? currentUserFriends 
        : [...currentUserFriends, fromUserId]
      
      const updatedFromUserFriends = currentFromUserFriends.includes(userId) 
        ? currentFromUserFriends 
        : [...currentFromUserFriends, userId]

      console.log('Nové seznamy přátel:', {
        updatedUserFriends,
        updatedFromUserFriends
      })

      // Aktualizujeme oba uživatele a označíme žádost jako přijatou
      const { error: updateUserError } = await supabase
        .from('users')
        .update({ friends: updatedUserFriends })
        .eq('id', userId)

      const { error: updateFromUserError } = await supabase
        .from('users')
        .update({ friends: updatedFromUserFriends })
        .eq('id', fromUserId)

      const { error: updateRequestError } = await supabase
        .from('friend_requests')
        .update({ status: 'accepted' })
        .eq('id', request.id)

      console.log('Výsledky aktualizací:', {
        updateUserError,
        updateFromUserError,
        updateRequestError
      })

      if (updateUserError || updateFromUserError || updateRequestError) {
        console.error('Chyby při aktualizaci:', {
          updateUserError,
          updateFromUserError,
          updateRequestError
        })
        return { success: false, error: 'Chyba při přijímání žádosti' }
      }

      console.log('UserService.acceptFriendRequest: Žádost úspěšně přijata')
      return { success: true, error: null }
    } catch (error) {
      console.error('UserService.acceptFriendRequest: Neočekávaná chyba:', error)
      return { success: false, error: 'Chyba při přijímání žádosti o přátelství' }
    }
  }

  // Odmítnutí žádosti o přátelství
  static async declineFriendRequest(userId: string, fromUserId: string): Promise<{ success: boolean; error: string | null }> {
    try {
      console.log(`UserService.declineFriendRequest: ${userId} odmítá žádost od ${fromUserId}`)

      // Najdeme a označíme žádost jako odmítnutou
      const { error: updateError } = await supabase
        .from('friend_requests')
        .update({ status: 'declined' })
        .eq('from_user_id', fromUserId)
        .eq('to_user_id', userId)
        .eq('status', 'pending')

      if (updateError) {
        console.error('UserService.declineFriendRequest: Chyba při odmítání žádosti:', updateError)
        return { success: false, error: 'Chyba při odmítání žádosti' }
      }

      console.log('UserService.declineFriendRequest: Žádost úspěšně odmítnuta')
      return { success: true, error: null }
    } catch (error) {
      console.error('UserService.declineFriendRequest: Neočekávaná chyba:', error)
      return { success: false, error: 'Chyba při odmítání žádosti o přátelství' }
    }
  }

  // Test funkce pro ověření existence tabulky friend_requests
  static async checkFriendRequestsTable(): Promise<{ exists: boolean; error?: string }> {
    try {
      console.log('Kontroluji existenci tabulky friend_requests...')
      
      const { data, error } = await supabase
        .from('friend_requests')
        .select('id')
        .limit(1)

      console.log('Kontrola tabulky friend_requests:', { data, error })

      if (error) {
        if (error.code === '42P01') { // relation does not exist
          return { exists: false, error: 'Tabulka friend_requests neexistuje' }
        }
        return { exists: false, error: error.message }
      }

      return { exists: true }
    } catch (error) {
      console.error('Chyba při kontrole tabulky:', error)
      return { exists: false, error: 'Neočekávaná chyba' }
    }
  }

  // Funkce pro vymazání všech žádostí uživatele (pro testování)
  static async clearUserFriendRequests(userId: string): Promise<{ success: boolean; error?: string }> {
    try {
      console.log('Mažu všechny žádosti pro uživatele:', userId)
      
      // Smažeme všechny žádosti kde je uživatel příjemce nebo odesílatel
      const { error: deleteError } = await supabase
        .from('friend_requests')
        .delete()
        .or(`from_user_id.eq.${userId},to_user_id.eq.${userId}`)

      if (deleteError) {
        console.error('Chyba při mazání žádostí:', deleteError)
        return { success: false, error: deleteError.message }
      }

      console.log('Všechny žádosti úspěšně smazány')
      return { success: true }
    } catch (error) {
      console.error('Neočekávaná chyba při mazání žádostí:', error)
      return { success: false, error: 'Neočekávaná chyba' }
    }
  }

  // Jednoduchá test funkce - vytvoří žádost, kterou aktuální uživatel pošle jinému
  static async createSimpleTestRequest(currentUserId: string): Promise<{ success: boolean; error?: string }> {
    try {
      console.log('Vytvářím jednoduchou testovací žádost od uživatele:', currentUserId)
      
      // Najdeme jiného uživatele
      const { users, error: usersError } = await this.getAllUsers(10)
      if (usersError || !users.length) {
        return { success: false, error: 'Nelze najít uživatele pro test' }
      }
      
      const targetUser = users.find(u => u.id !== currentUserId)
      if (!targetUser) {
        return { success: false, error: 'Nelze najít jiného uživatele pro test' }
      }

      // Nejdříve zkontrolujeme, zda už žádost neexistuje
      const { data: existingRequest, error: checkError } = await supabase
        .from('friend_requests')
        .select('id')
        .eq('from_user_id', currentUserId)
        .eq('to_user_id', targetUser.id)
        .single()

      if (checkError && checkError.code !== 'PGRST116') { // PGRST116 = no rows found
        console.error('Chyba při kontrole existující žádosti:', checkError)
        return { success: false, error: checkError.message }
      }

      if (existingRequest) {
        return { success: false, error: `Žádost uživateli ${targetUser.username} už byla poslána` }
      }

      // Vytvoříme žádost (aktuální uživatel -> jiný uživatel)
      const { data, error } = await supabase
        .from('friend_requests')
        .insert({
          from_user_id: currentUserId, // Aktuální uživatel (splňuje RLS)
          to_user_id: targetUser.id,   // Jiný uživatel
          status: 'pending'
        })
        .select()

      console.log('Jednoduchá testovací žádost vytvořena:', { data, error })

      if (error) {
        return { success: false, error: error.message }
      }

      return { success: true }
    } catch (error) {
      console.error('Chyba při vytváření jednoduché testovací žádosti:', error)
      return { success: false, error: 'Neočekávaná chyba' }
    }
  }

  // Test funkce pro vytvoření žádosti o přátelství (pro debugging)
  // Vytvoří žádost, kterou někdo poslal aktuálnímu uživateli
  static async createTestFriendRequestForUser(targetUserId: string): Promise<{ success: boolean; error?: string }> {
    try {
      console.log('Vytvářím testovací žádost PRO uživatele:', targetUserId)
      
      // Najdeme jiného uživatele, který pošle žádost
      const { users, error: usersError } = await this.getAllUsers(10)
      if (usersError || !users.length) {
        return { success: false, error: 'Nelze najít uživatele pro test' }
      }
      
      const senderUser = users.find(u => u.id !== targetUserId)
      if (!senderUser) {
        return { success: false, error: 'Nelze najít jiného uživatele pro test' }
      }

      // Dočasně vypneme RLS pro tento test
      const { data, error } = await supabase.rpc('create_test_friend_request', {
        p_from_user_id: senderUser.id,
        p_to_user_id: targetUserId
      })

      console.log('Testovací žádost vytvořena pomocí RPC:', { data, error })

      if (error) {
        // Pokud RPC funkce neexistuje, zkusíme přímý insert
        console.log('RPC funkce neexistuje, zkouším přímý insert...')
        return await this.createTestFriendRequest(senderUser.id, targetUserId)
      }

      return { success: true }
    } catch (error) {
      console.error('Chyba při vytváření testovací žádosti:', error)
      return { success: false, error: 'Neočekávaná chyba' }
    }
  }

  // Test funkce pro vytvoření žádosti o přátelství (pro debugging)
  static async createTestFriendRequest(fromUserId: string, toUserId: string): Promise<{ success: boolean; error?: string }> {
    try {
      console.log('Vytvářím testovací žádost o přátelství:', { fromUserId, toUserId })
      
      // POZOR: RLS politika vyžaduje, aby auth.uid() = from_user_id
      // Takže fromUserId musí být aktuálně přihlášený uživatel
      const { data, error } = await supabase
        .from('friend_requests')
        .insert({
          from_user_id: fromUserId, // Toto musí být aktuálně přihlášený uživatel
          to_user_id: toUserId,
          status: 'pending'
        })
        .select()

      console.log('Testovací žádost vytvořena:', { data, error })

      if (error) {
        return { success: false, error: error.message }
      }

      return { success: true }
    } catch (error) {
      console.error('Chyba při vytváření testovací žádosti:', error)
      return { success: false, error: 'Neočekávaná chyba' }
    }
  }

  // Získání přijatých žádostí o přátelství
  static async getFriendRequests(userId: string): Promise<{ requests: any[]; error: string | null }> {
    try {
      console.log('UserService.getFriendRequests: Načítám žádosti pro uživatele:', userId)
      
      // Získáme žádosti o přátelství s detaily odesílatelů
      const { data: requests, error: requestError } = await supabase
        .from('friend_requests')
        .select(`
          id,
          from_user_id,
          to_user_id,
          status,
          created_at,
          from_user:users!friend_requests_from_user_id_fkey(
            id,
            username,
            nickname,
            rank,
            xp
          )
        `)
        .eq('to_user_id', userId)
        .eq('status', 'pending')
        .order('created_at', { ascending: false })

      console.log('UserService.getFriendRequests: Supabase odpověď:', {
        data: requests,
        error: requestError,
        count: requests?.length || 0
      })

      if (requestError) {
        console.error('UserService.getFriendRequests: Chyba při získávání žádostí:', requestError)
        return { requests: [], error: requestError.message }
      }

      console.log('UserService.getFriendRequests: Vrácím žádosti:', requests)
      return { requests: requests || [], error: null }
    } catch (error) {
      console.error('UserService.getFriendRequests: Neočekávaná chyba:', error)
      return { requests: [], error: 'Chyba při načítání žádostí o přátelství' }
    }
  }

  // Funkce pro zobrazení všech žádostí v databázi (pro debugging)
  static async getAllFriendRequests(): Promise<{ requests: any[]; error?: string }> {
    try {
      console.log('Načítám všechny žádosti o přátelství...')
      
      const { data, error } = await supabase
        .from('friend_requests')
        .select(`
          id,
          from_user_id,
          to_user_id,
          status,
          created_at,
          from_user:users!friend_requests_from_user_id_fkey(username, nickname),
          to_user:users!friend_requests_to_user_id_fkey(username, nickname)
        `)
        .order('created_at', { ascending: false })

      console.log('Všechny žádosti:', { data, error, count: data?.length || 0 })

      if (error) {
        return { requests: [], error: error.message }
      }

      return { requests: data || [] }
    } catch (error) {
      console.error('Chyba při načítání všech žádostí:', error)
      return { requests: [], error: 'Neočekávaná chyba' }
    }
  }
}