-- Vytvoření tabulky pro přátelství
CREATE TABLE IF NOT EXISTS friendships (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user1_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    user2_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Zajistíme, že user1_id je vždy menší než user2_id (konzistentní pořadí)
    CONSTRAINT check_user_order CHECK (user1_id < user2_id),
    -- Zajistíme jedinečnost přátelství
    CONSTRAINT unique_friendship UNIQUE (user1_id, user2_id)
);

-- Indexy pro rychlejší vyhledávání
CREATE INDEX IF NOT EXISTS idx_friendships_user1 ON friendships(user1_id);
CREATE INDEX IF NOT EXISTS idx_friendships_user2 ON friendships(user2_id);
CREATE INDEX IF NOT EXISTS idx_friendships_both_users ON friendships(user1_id, user2_id);

-- RLS (Row Level Security) politiky
ALTER TABLE friendships ENABLE ROW LEVEL SECURITY;

-- Uživatelé mohou vidět svá přátelství
CREATE POLICY "Users can view their friendships" ON friendships
    FOR SELECT USING (
        auth.uid() = user1_id OR 
        auth.uid() = user2_id
    );

-- Uživatelé mohou vytvářet přátelství (pouze přes funkce)
CREATE POLICY "Users can create friendships" ON friendships
    FOR INSERT WITH CHECK (
        auth.uid() = user1_id OR 
        auth.uid() = user2_id
    );

-- Uživatelé mohou mazat svá přátelství
CREATE POLICY "Users can delete their friendships" ON friendships
    FOR DELETE USING (
        auth.uid() = user1_id OR 
        auth.uid() = user2_id
    );

-- Databázové funkce pro správu přátelství

-- Nejdříve smažeme existující funkce (pokud existují)
DROP FUNCTION IF EXISTS create_friendship(UUID, UUID);
DROP FUNCTION IF EXISTS are_friends(UUID, UUID);
DROP FUNCTION IF EXISTS get_user_friends(UUID);

-- Funkce pro vytvoření přátelství
CREATE OR REPLACE FUNCTION create_friendship(user1 UUID, user2 UUID)
RETURNS UUID AS $$
DECLARE
    friendship_id UUID;
    smaller_id UUID;
    larger_id UUID;
BEGIN
    -- Zajistíme správné pořadí ID
    IF user1 < user2 THEN
        smaller_id := user1;
        larger_id := user2;
    ELSE
        smaller_id := user2;
        larger_id := user1;
    END IF;
    
    -- Vložíme přátelství (ignorujeme duplicity)
    INSERT INTO friendships (user1_id, user2_id)
    VALUES (smaller_id, larger_id)
    ON CONFLICT (user1_id, user2_id) DO NOTHING
    RETURNING id INTO friendship_id;
    
    RETURN friendship_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Funkce pro kontrolu přátelství
CREATE OR REPLACE FUNCTION are_friends(user1 UUID, user2 UUID)
RETURNS BOOLEAN AS $$
DECLARE
    smaller_id UUID;
    larger_id UUID;
    friendship_exists BOOLEAN;
BEGIN
    -- Zajistíme správné pořadí ID
    IF user1 < user2 THEN
        smaller_id := user1;
        larger_id := user2;
    ELSE
        smaller_id := user2;
        larger_id := user1;
    END IF;
    
    -- Zkontrolujeme existenci přátelství
    SELECT EXISTS(
        SELECT 1 FROM friendships 
        WHERE user1_id = smaller_id AND user2_id = larger_id
    ) INTO friendship_exists;
    
    RETURN friendship_exists;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Funkce pro získání přátel uživatele
CREATE OR REPLACE FUNCTION get_user_friends(uid UUID)
RETURNS UUID[] AS $$
DECLARE
    friend_ids UUID[];
BEGIN
    -- Získáme všechny přátele (z obou pozic v tabulce)
    SELECT ARRAY(
        SELECT 
            CASE 
                WHEN user1_id = uid THEN user2_id
                ELSE user1_id
            END as friend_id
        FROM friendships 
        WHERE user1_id = uid OR user2_id = uid
    ) INTO friend_ids;
    
    RETURN COALESCE(friend_ids, ARRAY[]::UUID[]);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;