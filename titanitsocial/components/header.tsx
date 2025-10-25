"use client"

import { useState, useEffect } from "react"
import { Bell, MessageSquare, Search, Menu, X, Heart, Crown, LogOut, Camera } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { authService, type User } from "@/lib/auth"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface HeaderProps {
  currentView: string
  onViewChange: (view: string) => void
  unreadCount: number
}

export function Header({ currentView, onViewChange, unreadCount }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    setUser(authService.getCurrentUser())
  }, [])

  const handleLogout = () => {
    authService.logout()
    window.location.reload()
  }

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-purple-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => onViewChange("profile")}>
              <div className="w-8 h-8 bg-gradient-to-br from-pink-400 via-purple-400 to-blue-400 rounded-xl shadow-md" />
              <span className="text-xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
                Titanit
              </span>
              {user?.is_vip && <Crown className="w-5 h-5 text-yellow-500 fill-yellow-500" />}
            </div>

            <nav className="hidden md:flex gap-6">
              <button
                onClick={() => onViewChange("profile")}
                className={`text-sm font-medium transition-colors ${
                  currentView === "profile" ? "text-purple-600" : "text-gray-600 hover:text-purple-500"
                }`}
              >
                Профиль
              </button>
              <button
                onClick={() => onViewChange("recommendations")}
                className={`text-sm font-medium transition-colors ${
                  currentView === "recommendations" ? "text-purple-600" : "text-gray-600 hover:text-purple-500"
                }`}
              >
                Рекомендации
              </button>
              <button
                onClick={() => onViewChange("search")}
                className={`text-sm font-medium transition-colors flex items-center gap-1 ${
                  currentView === "search" ? "text-purple-600" : "text-gray-600 hover:text-purple-500"
                }`}
              >
                <Search className="w-4 h-4" />
                Поиск
              </button>
              <button
                onClick={() => onViewChange("likes")}
                className={`text-sm font-medium transition-colors flex items-center gap-1 ${
                  currentView === "likes" ? "text-purple-600" : "text-gray-600 hover:text-purple-500"
                }`}
              >
                <Heart className="w-4 h-4" />
                Лайки
              </button>
              <button
                onClick={() => onViewChange("analytics")}
                className={`text-sm font-medium transition-colors ${
                  currentView === "analytics" ? "text-purple-600" : "text-gray-600 hover:text-purple-500"
                }`}
              >
                Аналитика
              </button>
              <button
                onClick={() => onViewChange("chat")}
                className={`text-sm font-medium transition-colors ${
                  currentView === "chat" ? "text-purple-600" : "text-gray-600 hover:text-purple-500"
                }`}
              >
                Чаты
              </button>
              <button
                onClick={() => onViewChange("vip")}
                className={`text-sm font-medium transition-colors flex items-center gap-1 ${
                  currentView === "vip" ? "text-purple-600" : "text-gray-600 hover:text-purple-500"
                }`}
              >
                <Crown className="w-4 h-4" />
                VIP
              </button>
            </nav>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => onViewChange("search")} className="hover:bg-purple-50">
              <Search className="w-5 h-5" />
            </Button>

            <Button variant="ghost" size="icon" className="relative hover:bg-purple-50">
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-400 text-white text-xs rounded-full flex items-center justify-center shadow-md">
                  {unreadCount}
                </span>
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => onViewChange("chat")}
              className="relative hover:bg-purple-50"
            >
              <MessageSquare className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-purple-400 text-white text-xs rounded-full flex items-center justify-center shadow-md">
                  {unreadCount}
                </span>
              )}
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Avatar className="w-8 h-8 cursor-pointer ring-2 ring-purple-200 hover:ring-purple-300 transition-all">
                  <AvatarImage src={user?.avatar_url || "/placeholder.svg"} />
                  <AvatarFallback className="bg-gradient-to-br from-pink-400 to-purple-400 text-white">
                    {user?.name?.charAt(0) || "U"}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="px-2 py-2">
                  <p className="text-sm font-medium">{user?.name}</p>
                  <p className="text-xs text-muted-foreground">{user?.email}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => onViewChange("profile")}>
                  <Camera className="w-4 h-4 mr-2" />
                  Мой профиль
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onViewChange("vip")}>
                  <Crown className="w-4 h-4 mr-2" />
                  VIP статус
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                  <LogOut className="w-4 h-4 mr-2" />
                  Выйти
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-purple-100">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => {
                  onViewChange("profile")
                  setMobileMenuOpen(false)
                }}
                className="text-left text-sm font-medium text-gray-600 hover:text-purple-500"
              >
                Профиль
              </button>
              <button
                onClick={() => {
                  onViewChange("recommendations")
                  setMobileMenuOpen(false)
                }}
                className="text-left text-sm font-medium text-gray-600 hover:text-purple-500"
              >
                Рекомендации
              </button>
              <button
                onClick={() => {
                  onViewChange("search")
                  setMobileMenuOpen(false)
                }}
                className="text-left text-sm font-medium text-gray-600 hover:text-purple-500"
              >
                Поиск
              </button>
              <button
                onClick={() => {
                  onViewChange("likes")
                  setMobileMenuOpen(false)
                }}
                className="text-left text-sm font-medium text-gray-600 hover:text-purple-500"
              >
                Лайки
              </button>
              <button
                onClick={() => {
                  onViewChange("analytics")
                  setMobileMenuOpen(false)
                }}
                className="text-left text-sm font-medium text-gray-600 hover:text-purple-500"
              >
                Аналитика
              </button>
              <button
                onClick={() => {
                  onViewChange("chat")
                  setMobileMenuOpen(false)
                }}
                className="text-left text-sm font-medium text-gray-600 hover:text-purple-500"
              >
                Чаты
              </button>
              <button
                onClick={() => {
                  onViewChange("vip")
                  setMobileMenuOpen(false)
                }}
                className="text-left text-sm font-medium text-gray-600 hover:text-purple-500"
              >
                VIP
              </button>
              <button onClick={handleLogout} className="text-left text-sm font-medium text-red-600 hover:text-red-700">
                Выйти
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
