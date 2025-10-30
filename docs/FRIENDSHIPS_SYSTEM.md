# Systém přátelství - DoSideQuest

## Přehled

Nový systém přátelství používá dedikovanou tabulku `friendships` místo pole `friends` v tabulce `users`. Tento přístup poskytuje lepší výkon, atomicitu operací a jednodušší správu.

## Výhody nového systému

### 1. **Atomicita**
- Všechny operace s přátelstvím jsou atomické
- Žádné problémy s částečnými aktualizacemi
- Konzistentní stav databáze

### 2. **Výkon**
- Rychlejší dotazy díky indexům
- Žádné aktualizace velkých polí
- Efektivnější vyhledávání

### 3. **Jednoduchost**
- Méně kódu pro správu přátelství
- Automatická bidireksionalita
- Jednodušší logika

### 4. **Spolehlivost**
- Žádné problémy s duplicitními daty
- Automatické zajištění konzistence
- Lepší error handling

## Databázová struktura

### Tabulka `friendships`

```sql
CREATE TABLE friendships (
  id UUID PRIMARY KEY,
  user1_id UUID REFERENCES users(id),
  user2_id UUID REFERENCES users(id),
  created_at TIMESTAMP,
  
  CONSTRAINT check_user_order CHECK (user1_id < user2_id),
  CONSTRAINT unique_friendship UNIQUE (user1_id, user2_id)
);
```

### Klíčové vlastnosti:
- **user1_id < user2_id**: Zajišťuje konzistentní pořadí a zabráníuje duplicitám
- **Unique constraint**: Jeden záznam na přátelství
- **Bidireksionalita**: Jedno přátelství reprezentuje vztah v obou směrech

## Databázové funkce

### 1. `create_friendship(user1, user2)`
```sql
SELECT create_friendship('uuid1', 'uuid2');
```
- Vytvoří přátelství mezi dvěma uživateli
- Automaticky zajistí správné pořadí ID
- Ignoruje duplicity

### 2. `are_friends(user1, user2)`
```sql
SELECT are_friends('uuid1', 'uuid2');
```
- Zkontroluje, zda jsou dva uživatelé přátelé
- Vrací boolean hodnotu

### 3. `get_user_friends(uid)`
```sql
SELECT * FROM get_user_friends('uuid');
```
- Vrací všechny přátele daného uživatele
- Vrací tabulku s `friend_id`

## Použití v kódu

### Přijetí žádosti o přátelství
```typescript
static async acceptFriendRequest(userId: string, fromUserId: string) {
  // 1. Najdeme pending žádost
  const { data: request } = await supabase
    .from('friend_requests')
    .select('*')
    .eq('to_user_id', userId)
    .eq('from_user_id', fromUserId)
    .eq('status', 'pending')
    .single()

  if (!request) {
    return { success: false, error: 'Žádost nenalezena' }
  }

  // 2. Vytvoříme přátelství
  const { error: friendshipError } = await supabase
    .rpc('create_friendship', { user1: userId, user2: fromUserId })

  if (friendshipError) {
    return { success: false, error: friendshipError.message }
  }

  // 3. Označíme žádost jako přijatou
  const { error: updateError } = await supabase
    .from('friend_requests')
    .update({ status: 'accepted' })
    .eq('id', request.id)

  return { success: !updateError, error: updateError?.message || null }
}
```

### Získání přátel
```typescript
static async getFriends(userId: string) {
  // Získáme ID přátel
  const { data: friendIds } = await supabase
    .rpc('get_user_friends', { uid: userId })

  // Načteme jejich data
  const { data: friends } = await supabase
    .from('users')
    .select('id, username, nickname, role, rank, xp')
    .in('id', friendIds.map(row => row.friend_id))

  return { friends, error: null }
}
```

### Kontrola přátelství
```typescript
static async isFriend(userId: string, friendId: string) {
  const { data: isFriend } = await supabase
    .rpc('are_friends', { user1: userId, user2: friendId })

  return { isFriend: isFriend || false, error: null }
}
```

## Migrace ze starého systému

### 1. Spuštění SQL skriptu
```sql
-- Spusťte create_friendships_table.sql v Supabase Dashboard
```

### 2. Migrace dat (volitelné)
```sql
-- Pokud máte existující data v users.friends, můžete je migrovat:
INSERT INTO friendships (user1_id, user2_id)
SELECT 
  LEAST(u1.id, u2.id) as user1_id,
  GREATEST(u1.id, u2.id) as user2_id
FROM users u1
CROSS JOIN LATERAL unnest(u1.friends) as friend_id
JOIN users u2 ON u2.id = friend_id::uuid
WHERE u1.id != u2.id
ON CONFLICT (user1_id, user2_id) DO NOTHING;
```

### 3. Aktualizace kódu
- Nahraďte funkce v `userService.ts`
- Otestujte všechny operace s přátelstvím

## Testování

### 1. Vytvoření přátelství
```typescript
const result = await UserService.acceptFriendRequest(userId, fromUserId)
console.log('Přátelství vytvořeno:', result.success)
```

### 2. Kontrola přátelství
```typescript
const { isFriend } = await UserService.isFriend(userId, friendId)
console.log('Jsou přátelé:', isFriend)
```

### 3. Načtení přátel
```typescript
const { friends } = await UserService.getFriends(userId)
console.log('Počet přátel:', friends.length)
```

## Výhody oproti starému systému

| Aspekt | Starý systém | Nový systém |
|--------|--------------|-------------|
| **Atomicita** | ❌ Částečné aktualizace | ✅ Plně atomické |
| **Výkon** | ❌ Pomalé při mnoha přátelích | ✅ Rychlé díky indexům |
| **Konzistence** | ❌ Možné nekonzistence | ✅ Vždy konzistentní |
| **Složitost** | ❌ Komplexní logika | ✅ Jednoduchá logika |
| **Debugging** | ❌ Těžké ladění | ✅ Snadné ladění |
| **Škálovatelnost** | ❌ Problémy při růstu | ✅ Dobře škálovatelné |

## Závěr

Nový systém přátelství poskytuje robustní, výkonné a spolehlivé řešení pro správu přátelských vztahů v aplikaci. Doporučuje se přejít na tento systém co nejdříve pro lepší uživatelskou zkušenost a stabilitu aplikace.