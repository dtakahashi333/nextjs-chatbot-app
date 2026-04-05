// store/sessionStore.ts

import { create } from "zustand"
import { persist } from "zustand/middleware"

interface SessionState {
  sessionId: string | null
  isReady: boolean
  setSessionId: (sessionId: string) => void
  clearSession: () => void
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      sessionId: null,
      isReady: false,

      setSessionId: (sessionId: string) => {
        set({ sessionId, isReady: true })
      },

      clearSession: () => {
        set({ sessionId: null, isReady: false })
      },
    }),
    {
      name: "chat-session",
      partialize: (state) => ({ sessionId: state.sessionId }),
    }
  )
)