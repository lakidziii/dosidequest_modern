import { useState, useEffect, useCallback } from 'react'
import { User, UserProfile, FriendRequest } from '../types/user'
import { UserService } from '../services/userService'
import { useAuth } from '../../components/Auth/AuthContext'

export function useUser() {
  const { user: authUser } = useAuth()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (authUser) {
      loadUser(authUser.id)
    } else {
      setUser(null)
      setLoading(false)
    }
  }, [authUser])

  const loadUser = async (id: string) => {
    setLoading(true)
    setError(null)
    
    const { user: userData, error: userError } = await UserService.getUserById(id)
    
    if (userError) {
      setError(userError)
    } else {
      setUser(userData)
    }
    
    setLoading(false)
  }

  const updateUser = async (updates: Partial<User>) => {
    if (!user) return { success: false, error: 'Žádný uživatel není přihlášen' }

    setLoading(true)
    const { user: updatedUser, error: updateError } = await UserService.updateUser(user.id, updates)
    
    if (updateError) {
      setError(updateError)
      setLoading(false)
      return { success: false, error: updateError }
    }
    
    setUser(updatedUser)
    setLoading(false)
    return { success: true, error: null }
  }

  const addXP = async (amount: number) => {
    if (!user) return { success: false, error: 'Žádný uživatel není přihlášen' }

    const { user: updatedUser, error: xpError } = await UserService.addXP(user.id, amount)
    
    if (xpError) {
      setError(xpError)
      return { success: false, error: xpError }
    }
    
    setUser(updatedUser)
    return { success: true, error: null }
  }

  const addAchievement = async (achievement: string) => {
    if (!user) return { success: false, error: 'Žádný uživatel není přihlášen' }

    const { user: updatedUser, error: achievementError } = await UserService.addAchievement(user.id, achievement)
    
    if (achievementError) {
      setError(achievementError)
      return { success: false, error: achievementError }
    }
    
    setUser(updatedUser)
    return { success: true, error: null }
  }

  // === FUNKCE PRO SPRÁVU PŘÁTEL ===

  const addFriend = async (friendId: string) => {
    if (!user) return { success: false, error: 'Žádný uživatel není přihlášen' }

    const result = await UserService.addFriend(user.id, friendId)
    
    if (result.error) {
      setError(result.error)
      return { success: false, error: result.error }
    }

    // Znovu načteme uživatele, aby se aktualizoval seznam přátel
    await loadUser(user.id)
    return { success: true, error: null }
  }

  const removeFriend = async (friendId: string) => {
    if (!user) return { success: false, error: 'Žádný uživatel není přihlášen' }

    const result = await UserService.removeFriend(user.id, friendId)
    
    if (result.error) {
      setError(result.error)
      return { success: false, error: result.error }
    }

    // Znovu načteme uživatele, aby se aktualizoval seznam přátel
    await loadUser(user.id)
    return { success: true, error: null }
  }

  const getFriends = async () => {
    if (!user) return { friends: [], error: 'Žádný uživatel není přihlášen' }

    const { friends, error: friendsError } = await UserService.getFriends(user.id)
    
    if (friendsError) {
      setError(friendsError)
      return { friends: [], error: friendsError }
    }

    return { friends, error: null }
  }

  const isFriend = async (friendId: string) => {
    if (!user) return { isFriend: false, error: 'Žádný uživatel není přihlášen' }

    const { isFriend: friendStatus, error: checkError } = await UserService.isFriend(user.id, friendId)
    
    if (checkError) {
      setError(checkError)
      return { isFriend: false, error: checkError }
    }

    return { isFriend: friendStatus, error: null }
  }

  // === FUNKCE PRO ŽÁDOSTI O PŘÁTELSTVÍ ===

  const sendFriendRequest = async (friendId: string) => {
    if (!user) return { success: false, error: 'Žádný uživatel není přihlášen' }

    const result = await UserService.sendFriendRequest(user.id, friendId)
    
    if (result.error) {
      setError(result.error)
      return { success: false, error: result.error }
    }

    // Znovu načteme uživatele, aby se aktualizovaly žádosti
    await loadUser(user.id)
    return { success: true, error: null }
  }

  const acceptFriendRequest = async (fromUserId: string) => {
    if (!user) return { success: false, error: 'Žádný uživatel není přihlášen' }

    const result = await UserService.acceptFriendRequest(user.id, fromUserId)
    
    if (result.error) {
      setError(result.error)
      return { success: false, error: result.error }
    }

    // Znovu načteme uživatele, aby se aktualizovaly přátelé a žádosti
    await loadUser(user.id)
    return { success: true, error: null }
  }

  const declineFriendRequest = async (fromUserId: string) => {
    if (!user) return { success: false, error: 'Žádný uživatel není přihlášen' }

    const result = await UserService.declineFriendRequest(user.id, fromUserId)
    
    if (result.error) {
      setError(result.error)
      return { success: false, error: result.error }
    }

    // Znovu načteme uživatele, aby se aktualizovaly žádosti
    await loadUser(user.id)
    return { success: true, error: null }
  }

  const getFriendRequests = async () => {
    if (!user) return { requests: [], error: 'Žádný uživatel není přihlášen' }

    const { requests, error: requestsError } = await UserService.getFriendRequests(user.id)
    
    if (requestsError) {
      setError(requestsError)
      return { requests: [], error: requestsError }
    }

    return { requests, error: null }
  }

  return {
    user,
    loading,
    error,
    updateUser,
    addXP,
    addAchievement,
    // Funkce pro správu přátel
    addFriend,
    removeFriend,
    getFriends,
    isFriend,
    // Funkce pro žádosti o přátelství
    sendFriendRequest,
    acceptFriendRequest,
    declineFriendRequest,
    getFriendRequests,
    refetch: () => authUser && loadUser(authUser.id)
  }
}

export function useUserSearch() {
  const [users, setUsers] = useState<UserProfile[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const searchUsers = async (query: string) => {
    if (!query.trim()) {
      setUsers([])
      return
    }

    setLoading(true)
    setError(null)
    
    const { users: searchResults, error: searchError } = await UserService.searchUsers(query)
    
    if (searchError) {
      setError(searchError)
    } else {
      setUsers(searchResults)
    }
    
    setLoading(false)
  }

  return {
    users,
    loading,
    error,
    searchUsers
  }
}

export function useTopUsers(limit: number = 10) {
  const [users, setUsers] = useState<UserProfile[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadTopUsers()
  }, [limit])

  const loadTopUsers = async () => {
    setLoading(true)
    setError(null)
    
    const { users: topUsers, error: topError } = await UserService.getTopUsers(limit)
    
    if (topError) {
      setError(topError)
    } else {
      setUsers(topUsers)
    }
    
    setLoading(false)
  }

  return {
    users,
    loading,
    error,
    refetch: loadTopUsers
  }
}

// Hook pro správu přátel
export function useFriends(userId?: string) {
  const [friends, setFriends] = useState<UserProfile[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { user: currentUser } = useAuth()

  const targetUserId = userId || currentUser?.id

  useEffect(() => {
    if (targetUserId) {
      loadFriends()
    }
  }, [targetUserId])

  const loadFriends = async () => {
    if (!targetUserId) return { friendsCount: 0, error: 'Žádný uživatel není přihlášen' }

    console.log('🔄 useFriends.loadFriends: Začínám načítání přátel pro:', targetUserId)
    setLoading(true)
    setError(null)
    
    const { friends: friendsList, error: friendsError } = await UserService.getFriends(targetUserId)
    
    console.log('🔄 useFriends.loadFriends: Výsledek načítání:', {
      friendsCount: friendsList?.length || 0,
      friends: friendsList,
      error: friendsError
    })
    
    if (friendsError) {
      console.error('❌ useFriends.loadFriends: Chyba při načítání přátel:', friendsError)
      setError(friendsError)
      setLoading(false)
      return { friendsCount: 0, error: friendsError }
    } else {
      console.log('✅ useFriends.loadFriends: Nastavuji přátele, počet:', friendsList.length)
      setFriends(friendsList)
      setLoading(false)
      return { friendsCount: friendsList.length, error: null }
    }
  }

  const addFriend = async (friendId: string) => {
    if (!targetUserId) return { success: false, error: 'Žádný uživatel není přihlášen' }

    const result = await UserService.addFriend(targetUserId, friendId)
    
    if (result.success) {
      // Znovu načteme seznam přátel
      await loadFriends()
    } else {
      setError(result.error)
    }
    
    return result
  }

  const removeFriend = async (friendId: string) => {
    if (!targetUserId) return { success: false, error: 'Žádný uživatel není přihlášen' }

    const result = await UserService.removeFriend(targetUserId, friendId)
    
    if (result.success) {
      // Znovu načteme seznam přátel
      await loadFriends()
    } else {
      setError(result.error)
    }
    
    return result
  }

  const checkFriendship = async (friendId: string) => {
    if (!targetUserId) return { isFriend: false, error: 'Žádný uživatel není přihlášen' }

    return await UserService.isFriend(targetUserId, friendId)
  }

  return {
    friends,
    loading,
    error,
    addFriend,
    removeFriend,
    checkFriendship,
    refetch: loadFriends
  }
}

// Hook pro správu žádostí o přátelství
export function useFriendRequests() {
  const [requests, setRequests] = useState<FriendRequest[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { user } = useAuth()

  const loadRequests = useCallback(async () => {
    if (!user) {
      console.log('useFriendRequests: Žádný uživatel není přihlášen')
      return
    }

    console.log('useFriendRequests: Načítám žádosti pro uživatele:', user.id)
    setLoading(true)
    setError(null)

    try {
      const { requests: fetchedRequests, error: requestsError } = await UserService.getFriendRequests(user.id)
      
      console.log('useFriendRequests: Výsledek načítání žádostí:', {
        requests: fetchedRequests,
        error: requestsError,
        count: fetchedRequests?.length || 0
      })
      
      if (requestsError) {
        console.error('useFriendRequests: Chyba při načítání žádostí:', requestsError)
        setError(requestsError)
      } else {
        console.log('useFriendRequests: Nastavuji žádosti:', fetchedRequests)
        setRequests(fetchedRequests)
      }
    } catch (err) {
      console.error('useFriendRequests: Neočekávaná chyba:', err)
      setError('Chyba při načítání žádostí o přátelství')
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => {
    loadRequests()
  }, [loadRequests])

  const acceptRequest = async (fromUserId: string) => {
    if (!user) return { success: false, error: 'Žádný uživatel není přihlášen' }

    const result = await UserService.acceptFriendRequest(user.id, fromUserId)
    
    if (result.success) {
      // Odstraníme žádost ze seznamu
      setRequests(prev => prev.filter(req => req.from_user_id !== fromUserId))
    } else {
      setError(result.error)
    }

    return result
  }

  const declineRequest = async (fromUserId: string) => {
    if (!user) return { success: false, error: 'Žádný uživatel není přihlášen' }

    const result = await UserService.declineFriendRequest(user.id, fromUserId)
    
    if (result.success) {
      // Odstraníme žádost ze seznamu
      setRequests(prev => prev.filter(req => req.from_user_id !== fromUserId))
    } else {
      setError(result.error)
    }

    return result
  }

  const sendRequest = async (toUserId: string) => {
    if (!user) return { success: false, error: 'Žádný uživatel není přihlášen' }

    const result = await UserService.sendFriendRequest(user.id, toUserId)
    
    if (result.error) {
      setError(result.error)
    }

    return result
  }

  return {
    requests,
    loading,
    error,
    acceptRequest,
    declineRequest,
    sendRequest,
    refetch: loadRequests
  }
}