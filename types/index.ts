// types/index.ts

export type Role = "user" | "assistant"

export interface Message {
  id: string
  role: Role
  content: string
  createdAt: Date
}

export interface Conversation {
  session_id: string
  title: string
  created_at: string
}