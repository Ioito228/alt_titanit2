"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { ProfileView } from "@/components/profile-view"
import { RecommendationsView } from "@/components/recommendations-view"
import { AnalyticsView } from "@/components/analytics-view"
import { ChatView } from "@/components/chat-view"
import { AuthForm } from "@/components/auth-form"
import { VIPView } from "@/components/vip-view"
import { LikesView } from "@/components/likes-view"
import { SearchView } from "@/components/search-view"
import { mockChatRooms } from "@/lib/mock-data"
import { authService } from "@/lib/auth"

export default function Home() {
  const [currentView, setCurrentView] = useState("profile")
  const [unreadCount, setUnreadCount] = useState(0)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const user = authService.getCurrentUser()
    setIsAuthenticated(!!user)
    setIsLoading(false)
  }, [])

  useEffect(() => {
    const totalUnread = mockChatRooms.reduce((sum, room) => sum + room.unread, 0)
    setUnreadCount(totalUnread)
  }, [])

  const handleAuthSuccess = () => {
    setIsAuthenticated(true)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-400 border-t-transparent" />
      </div>
    )
  }

  if (!isAuthenticated) {
    return <AuthForm onSuccess={handleAuthSuccess} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50/30 via-purple-50/30 to-blue-50/30">
      <Header currentView={currentView} onViewChange={setCurrentView} unreadCount={unreadCount} />

      <main>
        {currentView === "profile" && <ProfileView />}
        {currentView === "recommendations" && <RecommendationsView />}
        {currentView === "search" && <SearchView />}
        {currentView === "analytics" && <AnalyticsView />}
        {currentView === "chat" && <ChatView />}
        {currentView === "vip" && <VIPView />}
        {currentView === "likes" && <LikesView />}
      </main>
    </div>
  )
}
