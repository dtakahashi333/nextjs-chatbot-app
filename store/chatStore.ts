// store/chatStore.ts

import { create } from "zustand"
import { Message } from "@/types"
import { useSessionStore } from "@/store/sessionStore"   // 👈 import sessionStore

interface ChatState {
  messages: Message[]
  isLoading: boolean
  isRecovering: boolean
  recoverMessages: (sessionId: string) => Promise<void>
  sendMessage: (content: string) => Promise<void>
  clearMessages: () => void
}

export const useChatStore = create<ChatState>()((set) => ({
  messages: [],
  isLoading: false,
  isRecovering: false,

  // 👇 recover messages from backend
  recoverMessages: async (sessionId: string) => {
    set({ isRecovering: true })

    try {
      const res = await fetch(`http://localhost:8000/history/${sessionId}`)
      const data = await res.json()

      const recovered: Message[] = data.messages.map((m: any) => ({
        id: crypto.randomUUID(),
        role: m.role,
        content: m.content,
        // createdAt: new Date(m.created_at),
      }))

      set({ messages: recovered })
    } catch (error) {
      console.error("Failed to recover messages:", error)
    } finally {
      set({ isRecovering: false })
    }
  },

  // 👇 implementation goes here
  sendMessage: async (content: string) => {
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content,
      createdAt: new Date(),
    }

    set((state) => ({
      messages: [...state.messages, userMessage],
      isLoading: true,
    }))

    try {
      const { sessionId, setSessionId } = useSessionStore.getState()

      const res = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Session-Id": sessionId ?? "",    // 👈 custom request header
        },
        body: JSON.stringify({
          message: content,
        }),
      })

      const data = await res.json()

      // ✅ Convert to plain object first, then stringify
      const headersObj = Object.fromEntries(res.headers.entries())
      console.log(JSON.stringify(headersObj, null, 4))  // ✅ now works      // Store session_id returned from backend on first message
      // 👇 get specific header value
      const newSessionId = res.headers.get("x-session-id")
      if (newSessionId) {
        setSessionId(newSessionId)
      }
      console.log(`Session ID: ${sessionId}`)

      console.log(JSON.stringify(data, null, 4))

      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.reply,
        createdAt: new Date(),
      }

      set((state) => ({
        messages: [...state.messages, assistantMessage],
      }))
    } catch (error) {
      console.error("Failed to send message:", error)
    } finally {
      set({ isLoading: false })
    }
  },

  clearMessages: () => set({ messages: [] }),
}))