// app/chat/components/MessageBubble.tsx
// individual message bubble

import { Message } from "@/types"

interface Props {
  message: Message
}

export default function MessageBubble({ message }: Props) {
  const isUser = message.role === "user"

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      {/* Avatar */}
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-indigo-500 text-white text-xs flex items-center justify-center mr-2 mt-1 shrink-0">
          AI
        </div>
      )}

      {/* Bubble */}
      <div
        className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${isUser
          ? "bg-indigo-500 text-white rounded-br-sm"
          : "bg-white text-gray-800 border border-gray-200 rounded-bl-sm"
          }`}
      >
        {message.content}
      </div>

      {/* User avatar */}
      {isUser && (
        <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-600 text-xs flex items-center justify-center ml-2 mt-1 shrink-0">
          You
        </div>
      )}
    </div>
  )
}