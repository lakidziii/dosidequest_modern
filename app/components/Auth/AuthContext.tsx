import React, { createContext, useContext, useEffect, useState } from 'react'
import { Session, User } from '@supabase/supabase-js'
import { supabase } from '../../lib/supabase'

interface AuthContextType {
    session: Session | null
    user: User | null
    loading: boolean
    signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType>({
    session: null,
    user: null,
    loading: true,
    signOut: async () => {}
})

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [session, setSession] = useState<Session | null>(null)
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let retryCount = 0
        const maxRetries = 3

        const getInitialSession = async () => {
            try {
                console.log('Načítám session...')
                const { data: { session }, error } = await supabase.auth.getSession()
                
                if (error) {
                    console.error('Chyba při načítání session:', error)
                    // Pokud je to síťová chyba a máme ještě pokusy, zkusíme znovu
                    if (retryCount < maxRetries && (error.message.includes('network') || error.message.includes('fetch'))) {
                        retryCount++
                        console.log(`Opakuji načtení session (pokus ${retryCount}/${maxRetries})`)
                        setTimeout(getInitialSession, 1000 * retryCount) // Exponential backoff
                        return // Důležité: neukončujeme loading zde
                    }
                    // Pokud se vyčerpaly pokusy nebo není to síťová chyba
                    console.log('Ukončuji loading po chybě')
                } else {
                    console.log('Session načtena:', session ? 'Přihlášen' : 'Nepřihlášen')
                }
                
                console.log('Nastavuji session a ukončuji loading')
                setSession(session)
                setUser(session?.user ?? null)
                setLoading(false)
            } catch (error) {
                console.error('Neočekávaná chyba při načítání session:', error)
                console.log('Ukončuji loading po neočekávané chybě')
                setLoading(false)
            }
        }

        getInitialSession()

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            async (event, session) => {
                console.log('Auth state změna:', event, session ? 'Přihlášen' : 'Nepřihlášen')
                console.log('Nastavuji novou session a ukončuji loading')
                setSession(session)
                setUser(session?.user ?? null)
                setLoading(false)
            }
        )

        return () => subscription.unsubscribe()
    }, [])

    const signOut = async () => {
        await supabase.auth.signOut()
    }

    return (
        <AuthContext.Provider value={{ session, user, loading, signOut }}>
            {children}
        </AuthContext.Provider>
    )
}