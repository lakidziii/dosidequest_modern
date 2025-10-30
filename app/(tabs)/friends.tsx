import React, { useState, useEffect } from 'react'
import { View, Image, ScrollView, Text, TextInput, TouchableOpacity, Modal, Alert, RefreshControl } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { images } from "@/constants/images"
import { useFriends, useFriendRequests } from '../lib/hooks/useUser'
import { useAuth } from '../components/Auth/AuthContext'
import { UserService } from '../lib/services/userService'
import FriendsSection from '../components/Friends/FriendsSection'
import FriendRow from '../components/Friends/FriendRow'

const Friends = () => {
  const { user: currentUser } = useAuth()
  const { friends, loading: friendsLoading, addFriend, removeFriend, refetch: refetchFriends } = useFriends()
  const { requests, loading: requestsLoading, acceptRequest, declineRequest, refetch: refetchRequests } = useFriendRequests()
  const [searchQuery, setSearchQuery] = useState('')
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [addFriendQuery, setAddFriendQuery] = useState('')
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [searchLoading, setSearchLoading] = useState(false)
  const [refreshing, setRefreshing] = useState(false)

  // Test připojení k databázi při načtení komponenty
  useEffect(() => {
    const testDB = async () => {
      const result = await UserService.testConnection()
      console.log('Test databáze:', result)
    }
    testDB()
  }, [])

  // Filtrování přátel podle vyhledávacího dotazu
  const filteredFriends = friends.filter(friend => 
    friend.username?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    friend.nickname?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Test připojení k databázi při načtení komponenty
  useEffect(() => {
    const testDB = async () => {
      const result = await UserService.testConnection()
      console.log('Test databáze:', result)
      
      // Také zkusíme načíst všechny uživatele
      const allUsers = await UserService.getAllUsers(5)
      console.log('Všichni uživatelé:', allUsers)
    }
    testDB()
  }, [])

  // Funkce pro zobrazení přátel aktuálního uživatele
  const showMyFriends = async () => {
    if (!currentUser) {
      Alert.alert('Chyba', 'Nejste přihlášeni')
      return
    }

    const result = await UserService.getUserFriends(currentUser.id)
    if (result.friends.length === 0) {
      Alert.alert('Moji přátelé', 'Nemáte žádné přátele')
    } else {
      const friendsInfo = `Počet přátel: ${result.friends.length}\nID přátel: ${result.friends.join(', ')}`
      Alert.alert('Moji přátelé', friendsInfo)
    }
  }

  // Funkce pro kontrolu oboustranného přátelství
  const checkMutualFriendship = async () => {
    if (!currentUser) {
      Alert.alert('Chyba', 'Nejste přihlášeni')
      return
    }

    // Získáme všechny žádosti pro debugging
    const allRequests = await UserService.getAllFriendRequests()
    console.log('🔍 Všechny žádosti v databázi:', allRequests)

    // Najdeme posledního uživatele, kterému jsme poslali žádost
    const myOutgoingRequests = allRequests.requests?.filter(req => req.from_user_id === currentUser.id) || []
    
    if (myOutgoingRequests.length === 0) {
      Alert.alert('Info', 'Nemáte žádné odeslané žádosti')
      return
    }

    const lastRequest = myOutgoingRequests[myOutgoingRequests.length - 1]
    const otherUserId = lastRequest.to_user_id

    console.log('🔍 Kontroluji oboustranné přátelství mezi:', currentUser.id, 'a', otherUserId)

    // Zkontrolujeme přátelství pomocí nového systému
    const friendshipResult = await UserService.isFriend(currentUser.id, otherUserId)
    
    if (friendshipResult.error) {
      Alert.alert('Chyba', `Chyba při kontrole přátelství: ${friendshipResult.error}`)
      return
    }

    const areFriends = friendshipResult.isFriend

    const message = `Kontrola přátelství s uživatelem ${otherUserId}:
    
Jsou přátelé: ${areFriends ? '✅ ANO' : '❌ NE'}

Status: ${areFriends ? 'Přátelství existuje v databázi' : 'Přátelství neexistuje'}`

    Alert.alert('Kontrola oboustranného přátelství', message)
  }

  // Funkce pro zobrazení všech žádostí v databázi
  const showAllRequests = async () => {
    const result = await UserService.getAllFriendRequests()
    if (result.requests.length === 0) {
      Alert.alert('Debug', 'Žádné žádosti v databázi')
    } else {
      const requestsInfo = result.requests.map(req => 
        `${req.from_user?.username || req.from_user_id} → ${req.to_user?.username || req.to_user_id} (${req.status})`
      ).join('\n')
      Alert.alert('Všechny žádosti', requestsInfo)
    }
  }

  // Funkce pro vymazání všech žádostí
  const clearAllRequests = async () => {
    if (!currentUser) {
      Alert.alert('Chyba', 'Nejste přihlášeni')
      return
    }

    Alert.alert(
      'Potvrzení',
      'Opravdu chcete smazat všechny žádosti o přátelství?',
      [
        { text: 'Zrušit', style: 'cancel' },
        {
          text: 'Smazat',
          style: 'destructive',
          onPress: async () => {
            const result = await UserService.clearUserFriendRequests(currentUser.id)
            if (result.success) {
              Alert.alert('Úspěch', 'Všechny žádosti byly smazány!')
              refetchRequests() // Aktualizujeme seznam žádostí
            } else {
              Alert.alert('Chyba', result.error || 'Chyba při mazání žádostí')
            }
          }
        }
      ]
    )
  }

  // Jednoduchý test - vytvoří žádost, kterou aktuální uživatel pošle jinému
  const createSimpleTest = async () => {
    if (!currentUser) {
      Alert.alert('Chyba', 'Nejste přihlášeni')
      return
    }

    const result = await UserService.createSimpleTestRequest(currentUser.id)
    if (result.success) {
      Alert.alert('Úspěch', 'Poslali jste testovací žádost jinému uživateli!')
    } else {
      Alert.alert('Chyba', result.error || 'Chyba při vytváření žádosti')
    }
  }

  // Test funkce pro vytvoření žádosti o přátelství
  const createTestRequest = async () => {
    if (!currentUser) {
      Alert.alert('Chyba', 'Nejste přihlášeni')
      return
    }

    // Nejdříve zkontrolujeme, zda existuje tabulka
    const tableCheck = await UserService.checkFriendRequestsTable()
    if (!tableCheck.exists) {
      Alert.alert('Chyba', `Tabulka friend_requests neexistuje: ${tableCheck.error}\n\nMusíte spustit SQL script v Supabase!`)
      return
    }

    // Vytvoříme žádost PRO aktuálního uživatele (aby se zobrazila v seznamu)
    const result = await UserService.createTestFriendRequestForUser(currentUser.id)
    if (result.success) {
      Alert.alert('Úspěch', 'Testovací žádost vytvořena! Měla by se zobrazit v seznamu.')
      refetchRequests() // Aktualizujeme seznam žádostí
    } else {
      Alert.alert('Chyba', result.error || 'Chyba při vytváření žádosti')
    }
  }

  // Debounced search pro přidávání přátel
  useEffect(() => {
    if (!addFriendQuery.trim()) {
      setSearchResults([])
      return
    }

    const timeoutId = setTimeout(async () => {
      setSearchLoading(true)
      try {
        console.log('Vyhledávám uživatele pro dotaz:', addFriendQuery)
        
        let results, error
        
        // Pro krátké dotazy zobrazíme všechny uživatele
        if (addFriendQuery.length <= 2) {
          const response = await UserService.getAllUsers(10)
          results = response.users
          error = response.error
        } else {
          const response = await UserService.searchUsers(addFriendQuery)
          results = response.users
          error = response.error
        }
        
        console.log('Výsledky vyhledávání:', results, 'Chyba:', error)
        
        if (error) {
          console.error('Chyba při vyhledávání:', error)
          setSearchResults([])
          return
        }
        
        // Filtrujeme aktuálního uživatele a stávající přátele
        const filteredResults = results.filter(user => 
          user.id !== currentUser?.id && 
          !friends.some(friend => friend.id === user.id)
        )
        
        console.log('Filtrované výsledky:', filteredResults)
        setSearchResults(filteredResults)
      } catch (error) {
        console.error('Chyba při vyhledávání uživatelů:', error)
        setSearchResults([])
      } finally {
        setSearchLoading(false)
      }
    }, 300)

    return () => clearTimeout(timeoutId)
  }, [addFriendQuery, currentUser, friends])

  // Funkce pro odeslání žádosti o přátelství
  const handleSendFriendRequest = async (userId: string) => {
    if (!currentUser) return

    try {
      const result = await UserService.sendFriendRequest(currentUser.id, userId)
      if (result.success) {
        // Odstraníme uživatele z výsledků vyhledávání
        setSearchResults(prev => prev.filter(user => user.id !== userId))
        Alert.alert('Úspěch', 'Žádost o přátelství byla odeslána!')
        setShowAddDialog(false)
      } else {
        Alert.alert('Chyba', result.error || 'Chyba při odesílání žádosti')
      }
    } catch (error) {
      console.error('Chyba při odesílání žádosti:', error)
      Alert.alert('Chyba', 'Chyba při odesílání žádosti o přátelství')
    }
  }

  // Funkce pro odebrání přítele
  const handleRemoveFriend = async (friendId: string) => {
    if (!currentUser) return

    Alert.alert(
      'Odebrat přítele',
      'Opravdu chcete odebrat tohoto přítele?',
      [
        { text: 'Zrušit', style: 'cancel' },
        {
          text: 'Odebrat',
          style: 'destructive',
          onPress: async () => {
            try {
              const result = await UserService.removeFriend(currentUser.id, friendId)
              if (result.success) {
                refetchFriends()
              } else {
                Alert.alert('Chyba', result.error || 'Chyba při odebírání přítele')
              }
            } catch (error) {
              console.error('Chyba při odebírání přítele:', error)
              Alert.alert('Chyba', 'Chyba při odebírání přítele')
            }
          }
        }
      ]
    )
  }

  // Funkce pro přijetí žádosti o přátelství
  const handleAcceptRequest = async (fromUserId: string) => {
    const result = await acceptRequest(fromUserId)
    
    if (result.success) {
      await refetchFriends() // Aktualizujeme seznam přátel
      Alert.alert('Úspěch', 'Žádost o přátelství byla přijata!')
    } else {
      Alert.alert('Chyba', result.error || 'Chyba při přijímání žádosti')
    }
  }

  // Funkce pro odmítnutí žádosti o přátelství
  const handleDeclineRequest = async (fromUserId: string) => {
    const result = await declineRequest(fromUserId)
    if (!result.success) {
      Alert.alert('Chyba', result.error || 'Chyba při odmítání žádosti')
    }
  }

  // Pull-to-refresh funkce
  const handleRefresh = async () => {
    setRefreshing(true)
    try {
      await Promise.all([refetchFriends(), refetchRequests()])
    } finally {
      setRefreshing(false)
    }
  }

  return (
    <View className='flex-1 bg-primary_light'>
      <Image source={images.bg} className='absolute w-full z-0'/>
      <ScrollView 
        className='flex-1' 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={{ paddingBottom: 140 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor="#A8B5DB"
          />
        }
      >
        <View className='px-4 pt-12 gap-6'>
          
          {/* Header */}
          <View className="px-2">
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-secondary_light text-2xl font-bold">Přátelé</Text>
                <Text className="text-gray-400 text-base mt-1">Spravuj přátele a žádosti</Text>
              </View>

              <View className="flex-row items-center gap-2">
                <TouchableOpacity
                  onPress={() => setShowAddDialog(true)}
                  className="bg-[#151312] border border-[#2a293c] rounded-2xl px-3 py-2"
                >
                  <Ionicons name="person-add" size={18} color="#A8B5DB" />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Search Bar */}
          <View className="flex-row items-center bg-[#151312] border border-[#2a293c] rounded-2xl px-3 py-2">
            <Ionicons name="search" size={18} color="#A8B5DB" />
            <TextInput
              className="ml-2 text-gray-200 text-base flex-1"
              placeholder="Hledat mezi přáteli..."
              placeholderTextColor="#7b7b8e"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          {/* Friend Requests */}
          {requests.length > 0 && (
            <FriendsSection title={`Žádosti o přátelství (${requests.length})`}>
              <View>
                {requestsLoading ? (
                  <Text className="text-gray-500 text-center py-4">Načítání žádostí...</Text>
                ) : (
                  requests.map((request) => (
                    <View key={request.id} className="flex-row items-center justify-between py-2">
                      <View className="flex-row items-center gap-3">
                        <Ionicons name="person-add" size={22} color="#A8B5DB" />
                        <Text className="text-gray-200 text-base">
                          {request.from_user?.username || 'Neznámý uživatel'}
                        </Text>
                      </View>
                      <View className="flex-row items-center gap-2">
                        <TouchableOpacity 
                          onPress={() => handleAcceptRequest(request.from_user_id)} 
                          className="px-3 py-1 rounded-xl bg-[#6EC1FF]"
                        >
                          <Text className="text-[#151312] font-semibold text-sm">Přijmout</Text>
                        </TouchableOpacity>
                        <TouchableOpacity 
                          onPress={() => handleDeclineRequest(request.from_user_id)} 
                          className="px-3 py-1 rounded-xl bg-[#2a293c]"
                        >
                          <Text className="text-gray-200 text-sm">Odmítnout</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  ))
                )}
              </View>
            </FriendsSection>
      )}

          {/* Friends List */}
          <FriendsSection title={`Přátelé (${friends.length})`}>
            <View>
              {friendsLoading ? (
                <Text className="text-gray-500 text-center py-4">Načítání přátel...</Text>
              ) : filteredFriends.length === 0 ? (
                <Text className="text-gray-500 text-center py-4">
                  {searchQuery ? 'Žádní přátelé nenalezeni' : 'Zatím nemáte žádné přátele'}
                </Text>
              ) : (
                filteredFriends.map((friend) => (
                  <FriendRow 
                    key={friend.id} 
                    name={friend.nickname || friend.username} 
                    status="offline"
                    isFriend={true}
                    onPressPrimary={() => handleRemoveFriend(friend.id)}
                  />
                ))
              )}
            </View>
          </FriendsSection>

        </View>
      </ScrollView>

      {/* Add Friend Modal */}
      <Modal
        visible={showAddDialog}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowAddDialog(false)}
      >
        <View className="flex-1 bg-black/50 justify-center items-center px-4">
          <View className="bg-[#151312] rounded-2xl p-6 w-full max-w-sm border border-[#2a293c]">
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-gray-200 text-lg font-semibold">Přidat přítele</Text>
              <TouchableOpacity onPress={() => setShowAddDialog(false)}>
                <Ionicons name="close" size={24} color="#A8B5DB" />
              </TouchableOpacity>
            </View>

            <View className="flex-row items-center bg-[#2a293c] rounded-xl px-3 py-2 mb-4">
              <Ionicons name="search" size={18} color="#A8B5DB" />
              <TextInput
                className="ml-2 text-gray-200 text-base flex-1"
                placeholder="Hledat uživatele..."
                placeholderTextColor="#7b7b8e"
                value={addFriendQuery}
                onChangeText={setAddFriendQuery}
              />
            </View>

            <ScrollView className="max-h-60">
              {searchLoading ? (
                <Text className="text-gray-500 text-center py-4">Vyhledávání...</Text>
              ) : searchResults.length === 0 ? (
                <Text className="text-gray-500 text-center py-4">
                  {addFriendQuery ? 'Žádní uživatelé nenalezeni' : 'Začněte psát pro vyhledání'}
                </Text>
              ) : (
                searchResults.map((user) => (
                  <TouchableOpacity
                    key={user.id}
                    onPress={() => handleSendFriendRequest(user.id)}
                    className="flex-row items-center justify-between py-3 px-2 rounded-xl mb-2 bg-[#2a293c]"
                  >
                    <View className="flex-row items-center gap-3">
                      <View className="w-8 h-8 bg-[#6EC1FF] rounded-full items-center justify-center">
                        <Text className="text-[#151312] font-semibold text-sm">
                          {user.username.charAt(0).toUpperCase()}
                        </Text>
                      </View>
                      <View>
                        <Text className="text-gray-200 text-base font-medium">{user.username}</Text>
                        <Text className="text-gray-500 text-sm">Rank: {user.rank}</Text>
                      </View>
                    </View>
                    <View className="px-3 py-1 rounded-xl bg-[#6EC1FF]">
                      <Text className="text-[#151312] font-semibold text-sm">Poslat žádost</Text>
                    </View>
                  </TouchableOpacity>
                ))
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  )
}

export default Friends