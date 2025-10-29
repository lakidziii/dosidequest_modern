import { useState, useEffect } from 'react'
import { User, UserProfile } from '../types/user'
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

  return {
    user,
    loading,
    error,
    updateUser,
    addXP,
    addAchievement,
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