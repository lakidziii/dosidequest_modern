# Uživatelský systém - DoSideQuest

## Přehled

Uživatelský systém DoSideQuest aplikace je postaven na Supabase a poskytuje kompletní správu uživatelů s autentizací, rolemi, XP systémem a achievementy.

## Databázová struktura

### Tabulka `users`

```sql
CREATE TABLE users (
    id UUID PRIMARY KEY,                    -- Unikátní ID (z Supabase Auth)
    username VARCHAR(50) UNIQUE NOT NULL,   -- Uživatelské jméno
    nickname VARCHAR(50),                   -- Přezdívka (defaultně = username)
    email VARCHAR(255) UNIQUE NOT NULL,     -- Email
    password_hash VARCHAR(255) NOT NULL,    -- Šifrované heslo
    role VARCHAR(20) DEFAULT 'user',        -- Role: user, mod, admin
    rank INTEGER DEFAULT 1,                 -- Rank uživatele
    xp INTEGER DEFAULT 0,                   -- Experience points
    achievements TEXT[] DEFAULT '{}',       -- Pole achievementů
    friends TEXT[] DEFAULT '{}',            -- Pole ID přátel
    created_at TIMESTAMP DEFAULT NOW(),     -- Datum vytvoření
    updated_at TIMESTAMP DEFAULT NOW()      -- Datum aktualizace
);
```

## Použití

### 1. Registrace nového uživatele

```typescript
import { UserService } from '@/lib/services/userService'

const registerUser = async () => {
  const { user, error } = await UserService.createUser({
    username: 'novyuzivatel',
    nickname: 'Nový Uživatel', // volitelné
    email: 'user@example.com',
    password: 'bezpecneheslo123',
    role: 'user' // volitelné, defaultně 'user'
  })

  if (error) {
    console.error('Chyba registrace:', error)
  } else {
    console.log('Uživatel vytvořen:', user)
  }
}
```

### 2. Použití useUser hook

```typescript
import { useUser } from '@/lib/hooks/useUser'

function UserProfile() {
  const { user, loading, error, updateUser, addXP, addAchievement } = useUser()

  if (loading) return <Text>Načítání...</Text>
  if (error) return <Text>Chyba: {error}</Text>
  if (!user) return <Text>Uživatel není přihlášen</Text>

  const handleAddXP = async () => {
    const result = await addXP(100)
    if (result.success) {
      console.log('XP přidáno!')
    }
  }

  const handleAddAchievement = async () => {
    const result = await addAchievement('first_login')
    if (result.success) {
      console.log('Achievement přidán!')
    }
  }

  return (
    <View>
      <Text>Username: {user.username}</Text>
      <Text>Nickname: {user.nickname}</Text>
      <Text>Rank: {user.rank}</Text>
      <Text>XP: {user.xp}</Text>
      <Text>Role: {user.role}</Text>
      <Text>Achievements: {user.achievements.length}</Text>
      
      <Button title="Přidat XP" onPress={handleAddXP} />
      <Button title="Přidat Achievement" onPress={handleAddAchievement} />
    </View>
  )
}
```

### 3. Vyhledávání uživatelů

```typescript
import { useUserSearch } from '@/lib/hooks/useUser'

function UserSearch() {
  const { users, loading, error, searchUsers } = useUserSearch()

  return (
    <View>
      <TextInput
        placeholder="Hledat uživatele..."
        onChangeText={searchUsers}
      />
      
      {loading && <Text>Hledání...</Text>}
      {error && <Text>Chyba: {error}</Text>}
      
      {users.map(user => (
        <View key={user.id}>
          <Text>{user.username} ({user.nickname})</Text>
          <Text>XP: {user.xp} | Rank: {user.rank}</Text>
        </View>
      ))}
    </View>
  )
}
```

### 4. Top uživatelé (žebříček)

```typescript
import { useTopUsers } from '@/lib/hooks/useUser'

function Leaderboard() {
  const { users, loading, error, refetch } = useTopUsers(10)

  if (loading) return <Text>Načítání žebříčku...</Text>
  if (error) return <Text>Chyba: {error}</Text>

  return (
    <View>
      <Text>Top 10 uživatelů</Text>
      {users.map((user, index) => (
        <View key={user.id}>
          <Text>#{index + 1} {user.nickname}</Text>
          <Text>XP: {user.xp}</Text>
        </View>
      ))}
      
      <Button title="Obnovit" onPress={refetch} />
    </View>
  )
}
```

## Role systém

### Dostupné role:
- **user** - Základní uživatel (defaultní)
- **mod** - Moderátor
- **admin** - Administrátor

### Kontrola rolí:

```typescript
const isAdmin = user?.role === 'admin'
const isModerator = user?.role === 'mod' || user?.role === 'admin'
const canModerate = ['mod', 'admin'].includes(user?.role || '')
```

## XP a Rank systém

- **XP (Experience Points)** - Získávají se za aktivity v aplikaci
- **Rank** - Úroveň uživatele (zatím manuálně spravovaná)

### Přidání XP:

```typescript
// Přidání XP za dokončení úkolu
await addXP(50)

// Přidání XP za denní přihlášení
await addXP(10)
```

## Achievements systém

Achievements jsou uloženy jako pole stringů. Můžete definovat vlastní achievement systém:

```typescript
// Příklady achievementů
const ACHIEVEMENTS = {
  FIRST_LOGIN: 'first_login',
  WEEK_STREAK: 'week_streak',
  HUNDRED_XP: 'hundred_xp',
  FIRST_FRIEND: 'first_friend'
}

// Přidání achievement
await addAchievement(ACHIEVEMENTS.FIRST_LOGIN)
```

## Bezpečnost

- **RLS (Row Level Security)** je povolena
- Uživatelé mohou číst všechny profily
- Uživatelé mohou upravovat pouze svůj profil
- Hesla jsou spravována Supabase Auth

## Instalace

1. Spusťte SQL skript v Supabase Dashboard:
```bash
# Zkopírujte obsah souboru create_users_table.sql
# a spusťte ho v Supabase SQL Editor
```

2. Importujte potřebné soubory do vašeho projektu

3. Použijte hooks a služby podle dokumentace výše

## Rozšíření

Systém je navržen pro snadné rozšíření:
- Přidání nových sloupců do tabulky
- Rozšíření achievement systému
- Implementace rank systému
- **Systém přátel** - implementován

## Systém přátel

Systém přátel umožňuje uživatelům přidávat a spravovat své přátele v aplikaci.

### Databázová struktura
- **friends** - Pole stringů obsahující ID přátel uživatele

### Použití

#### Přidání přítele
```typescript
import { UserService } from '@/lib/services/userService'
// Nebo pomocí hook
import { useUser, useFriends } from '@/lib/hooks/useUser'

// Přímé použití UserService
const addFriend = async (friendId: string) => {
  const result = await UserService.addFriend(currentUserId, friendId)
  if (result.success) {
    console.log('Přítel přidán!')
  } else {
    console.error('Chyba:', result.error)
  }
}

// Použití přes useUser hook
function MyComponent() {
  const { addFriend } = useUser()
  
  const handleAddFriend = async (friendId: string) => {
    const result = await addFriend(friendId)
    if (result.success) {
      console.log('Přítel přidán!')
    }
  }
}

// Použití specializovaného useFriends hook
function FriendsComponent() {
  const { friends, loading, addFriend, removeFriend } = useFriends()
  
  return (
    <View>
      {loading ? (
        <Text>Načítání přátel...</Text>
      ) : (
        friends.map(friend => (
          <View key={friend.id}>
            <Text>{friend.nickname}</Text>
            <Button 
              title="Odebrat" 
              onPress={() => removeFriend(friend.id)} 
            />
          </View>
        ))
      )}
    </View>
  )
}
```

#### Odebrání přítele
```typescript
const removeFriend = async (friendId: string) => {
  const result = await UserService.removeFriend(currentUserId, friendId)
  if (result.success) {
    console.log('Přítel odebrán!')
  }
}
```

#### Získání seznamu přátel
```typescript
const loadFriends = async () => {
  const { friends, error } = await UserService.getFriends(currentUserId)
  if (!error) {
    console.log('Přátelé:', friends)
  }
}
```

#### Kontrola přátelství
```typescript
const checkFriendship = async (userId: string) => {
  const { isFriend, error } = await UserService.isFriend(currentUserId, userId)
  if (!error) {
    console.log('Je přítel:', isFriend)
  }
}
```

### Funkce systému přátel
- **Přidání přítele** - `UserService.addFriend(userId, friendId)`
- **Odebrání přítele** - `UserService.removeFriend(userId, friendId)`
- **Seznam přátel** - `UserService.getFriends(userId)`
- **Kontrola přátelství** - `UserService.isFriend(userId, friendId)`

### API Reference

#### UserService funkce
- `addFriend(userId: string, friendId: string)` - Přidá přítele
- `removeFriend(userId: string, friendId: string)` - Odebere přítele  
- `getFriends(userId: string)` - Získá seznam přátel
- `isFriend(userId: string, friendId: string)` - Zkontroluje přátelství

#### useUser hook funkce
- `addFriend(friendId: string)` - Přidá přítele aktuálnímu uživateli
- `removeFriend(friendId: string)` - Odebere přítele aktuálnímu uživateli
- `getFriends()` - Získá seznam přátel aktuálního uživatele
- `isFriend(friendId: string)` - Zkontroluje přátelství s aktuálním uživatelem

#### useFriends hook
Specializovaný hook pro správu přátel s automatickým načítáním a aktualizací:
- `friends: UserProfile[]` - Seznam přátel
- `loading: boolean` - Stav načítání
- `error: string | null` - Chybová zpráva
- `addFriend(friendId: string)` - Přidá přítele a aktualizuje seznam
- `removeFriend(friendId: string)` - Odebere přítele a aktualizuje seznam
- `checkFriendship(friendId: string)` - Zkontroluje přátelství
- `refetch()` - Znovu načte seznam přátel

### Bezpečnost
- Kontrola duplicitních přátel
- Validace existujících uživatelů
- Error handling pro všechny operace
- Přidání dalších rolí