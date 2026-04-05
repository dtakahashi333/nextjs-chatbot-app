// app/providers/SessionProvider.tsx

"use client"

import { createContext, useContext, useEffect, useState } from "react"

interface SessionContextType {
  sessionId: string | null
  isReady: boolean
}

const SessionContext = createContext<SessionContextType>({
  sessionId: null,
  isReady: false,
})

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const initSession = async () => {
      // Reuse existing session from localStorage if available
      const existing = localStorage.getItem("session_id")
      if (existing) {
        setSessionId(existing)
        setIsReady(true)
        return
      }

      // Otherwise request a new session ID from backend
      const res = await fetch("http://localhost:8000/session", {
        method: "POST",
      })
      const data = await res.json()

      localStorage.setItem("session_id", data.session_id)  // 👈 persist
      setSessionId(data.session_id)
      setIsReady(true)
    }

    initSession()
  }, [])

  return (
    <SessionContext.Provider value={{ sessionId, isReady }}>
      {children}
    </SessionContext.Provider>
  )
}

// Custom hook for easy access
export function useSession() {
  return useContext(SessionContext)
}