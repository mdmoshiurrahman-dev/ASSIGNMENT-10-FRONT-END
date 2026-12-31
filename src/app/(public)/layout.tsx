import React from "react"
import { Chatbot } from "@/components/(public)/chatbot"
import { Footer } from "@/components/(public)/footer"
import { Navbar } from "@/components/(public)/nav"

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <Chatbot />
    </div>
  )
}

export default layout
