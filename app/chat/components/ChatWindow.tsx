// app/chat/components/ChatWindow.tsx
// main chat container

"use client"

import { useSessionStore } from "@/store/sessionStore"
import { useChatStore } from "@/store/chatStore"
import MessageList from "./MessageList"
import ChatInput from "./ChatInput"
import { useEffect } from "react"

export default function ChatWindow() {
  const { sessionId } = useSessionStore()       // 👈 no more initSession
  const { messages, isLoading, isRecovering, sendMessage, recoverMessages } = useChatStore()

  // 👇 recover messages when sessionId is available
  useEffect(() => {
    if (sessionId) {
      recoverMessages(sessionId)
    }
  }, [sessionId])

  if (isRecovering) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400">
        Recovering conversation...
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full max-w-3xl mx-auto w-full">
      <MessageList messages={messages} isLoading={isLoading} />
      <ChatInput onSend={sendMessage} isLoading={isLoading} />
    </div>
  )
}