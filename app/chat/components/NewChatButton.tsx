// app/chat/components/NewChatButton.tsx

"use client"

import { useSessionStore } from "@/store/sessionStore"
import { useChatStore } from "@/store/chatStore"

export default function NewChatButton() {
  const { clearSession } = useSessionStore()
  const { clearMessages } = useChatStore()

  const handleNewChat = () => {
    clearSession()    // 👈 reset sessionId in store + localStorage
    clearMessages()   // 👈 clear messages from chatStore
  }

  return (
    <button
      onClick={handleNewChat}
      className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm bg-gray-800 hover:bg-gray-700 text-white transition-colors"
    >
      <span className="text-lg leading-none">+</span>
      New Chat
    </button>
  )
}