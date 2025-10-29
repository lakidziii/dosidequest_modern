-- Vytvoření tabulky pro žádosti o přátelství
CREATE TABLE IF NOT EXISTS friend_requests (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    from_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    to_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Zajistíme, že jeden uživatel nemůže poslat více žádostí stejnému uživateli
    UNIQUE(from_user_id, to_user_id)
);

-- Indexy pro rychlejší vyhledávání
CREATE INDEX IF NOT EXISTS idx_friend_requests_to_user ON friend_requests(to_user_id);
CREATE INDEX IF NOT EXISTS idx_friend_requests_from_user ON friend_requests(from_user_id);
CREATE INDEX IF NOT EXISTS idx_friend_requests_status ON friend_requests(status);

-- RLS (Row Level Security) politiky
ALTER TABLE friend_requests ENABLE ROW LEVEL SECURITY;

-- Uživatelé mohou vidět žádosti, které poslali nebo obdrželi
CREATE POLICY "Users can view their own friend requests" ON friend_requests
    FOR SELECT USING (
        auth.uid() = from_user_id OR 
        auth.uid() = to_user_id
    );

-- Uživatelé mohou vytvářet žádosti o přátelství
CREATE POLICY "Users can create friend requests" ON friend_requests
    FOR INSERT WITH CHECK (
        auth.uid() = from_user_id AND
        from_user_id != to_user_id
    );

-- Uživatelé mohou aktualizovat žádosti, které obdrželi (přijmout/odmítnout)
CREATE POLICY "Users can update received requests" ON friend_requests
    FOR UPDATE USING (
        auth.uid() = to_user_id
    );

-- Uživatelé mohou smazat žádosti, které poslali
CREATE POLICY "Users can delete sent requests" ON friend_requests
    FOR DELETE USING (
        auth.uid() = from_user_id
    );

-- Trigger pro automatické aktualizování updated_at
CREATE OR REPLACE FUNCTION update_friend_requests_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_friend_requests_updated_at
    BEFORE UPDATE ON friend_requests
    FOR EACH ROW
    EXECUTE FUNCTION update_friend_requests_updated_at();