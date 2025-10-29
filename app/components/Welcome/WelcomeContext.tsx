import React, { createContext, useContext, useState } from 'react'

interface WelcomeContextType {
    loading: boolean
}

const WelcomeContext = createContext<WelcomeContextType>({
    loading: false
})

export const useWelcome = () => {
    const context = useContext(WelcomeContext)
    if (!context) {
        throw new Error('useWelcome must be used within a WelcomeProvider')
    }
    return context
}

export function WelcomeProvider({ children }: { children: React.ReactNode }) {
    const [loading] = useState(false)

    return (
        <WelcomeContext.Provider value={{ 
            loading
        }}>
            {children}
        </WelcomeContext.Provider>
    )
}