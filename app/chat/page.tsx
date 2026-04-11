// app/chat/page.tsx

import ChatWindow from "./components/ChatWindow"
import SideNav from "./components/SideNav"

export default function ChatPage() {
  return (
    <main className="h-screen w-full bg-gray-50 flex flex-co">
      <SideNav />                             {/* 👈 left side */}
      <div className="flex-1 flex flex-col bg-gray-50">
        <ChatWindow />                        {/* 👈 right side */}
      </div>
    </main>
  )
}