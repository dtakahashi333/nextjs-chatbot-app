// app/chat/components/SideNav.tsx

"use client"

import { useEffect } from "react"
import { useSessionStore } from "@/store/sessionStore"
import { useChatStore } from "@/store/chatStore"
import { Conversation } from "@/types"
import NewChatButton from "./NewChatButton"

export default function SideNav() {
  const { sessionId, conversations, fetchConversations } = useSessionStore()
  const { recoverMessages, clearMessages } = useChatStore()

  useEffect(() => {
    fetchConversations()
  }, [sessionId])   // 👈 refetch when session changes

  const handleSelectConversation = (conversation: Conversation) => {
    useSessionStore.getState().setSessionId(conversation.session_id)
    recoverMessages(conversation.session_id)
  }

  return (
    <aside className="w-64 h-full bg-gray-900 text-white flex flex-col shrink-0">
      {/* Header */}
      <div className="px-4 py-4 border-b border-gray-700">
        <h1 className="font-serif text-xl text-white mb-3">My Chatbot</h1>
        <NewChatButton />
      </div>

      {/* Conversation List */}
      <div className="flex-1 overflow-y-auto px-2 py-3">
        {conversations.length === 0 ? (
          <p className="text-gray-500 text-xs text-center mt-4">
            No conversations yet
          </p>
        ) : (
          <div className="space-y-1">
            <p className="text-gray-500 text-xs px-2 mb-2 uppercase tracking-wide">
              Recent
            </p>
            {conversations.map((conv) => (
              <button
                key={conv.session_id}
                onClick={() => handleSelectConversation(conv)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors truncate ${sessionId === conv.session_id
                  ? "bg-gray-700 text-white"        // 👈 active conversation
                  : "text-gray-400 hover:bg-gray-800 hover:text-white"
                  }`}
              >
                {conv.title}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-gray-700 text-xs text-gray-500">
        My Chatbot v1.0
      </div>
    </aside>
  )
}