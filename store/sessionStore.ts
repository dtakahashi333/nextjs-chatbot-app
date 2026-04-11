// store/sessionStore.ts

import { create } from "zustand"
import { persist } from "zustand/middleware"
import { Conversation } from "@/types"

interface SessionState {
  sessionId: string | null
  isReady: boolean
  conversations: Conversation[]
  setSessionId: (sessionId: string) => void
  clearSession: () => void
  fetchConversations: () => void
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      sessionId: null,
      isReady: false,
      conversations: [],

      setSessionId: (sessionId: string) => {
        set({ sessionId, isReady: true })
      },

      clearSession: () => {
        set({ sessionId: null, isReady: false })
      },

      fetchConversations: async () => {
        try {
          const res = await fetch("http://localhost:8000/conversations")
          const data = await res.json()
          set({ conversations: data.conversations })
        } catch (error) {
          console.error("Failed to fetch conversations:", error)
        }
      }
    }),
    {
      name: "chat-session",
      partialize: (state) => ({ sessionId: state.sessionId }),
    }
  )
)