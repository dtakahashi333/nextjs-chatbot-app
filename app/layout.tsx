// app/layout.tsx

import type { Metadata } from "next"
import { Geist, Playfair_Display } from "next/font/google"
import "./globals.css"

const geist = Geist({ subsets: ["latin"] })

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-playfair",   // 👈 expose as CSS variable
})

export const metadata: Metadata = {
  title: "My Chatbot",
  description: "AI Chat Application",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${geist.className} ${playfair.variable}`}>
        {children}
      </body>
    </html>
  )
}