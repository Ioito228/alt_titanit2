"use client"

import { useState, useEffect } from "react"
import { Heart, X, MapPin, Sparkles, Search, UserIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { mockUsers, mockProfiles } from "@/lib/mock-data"
import { authService } from "@/lib/auth"
import { likesService } from "@/lib/likes"
import { UserProfileView } from "@/components/user-profile-view"
import type { User, Profile } from "@/lib/types"

interface Recommendation {
  user: (typeof mockUsers)[0]
  profile: (typeof mockProfiles)[0]
  compatibility_score: number
}

export function RecommendationsView() {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [allRecommendations, setAllRecommendations] = useState<Recommendation[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [loading, setLoading] = useState(true)
  const [showSearch, setShowSearch] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [viewingProfile, setViewingProfile] = useState<{ user: User; profile: Profile } | null>(null)

  useEffect(() => {
    fetchRecommendations()
  }, [])

  const fetchRecommendations = () => {
    try {
      const currentUser = authService.getCurrentUser()
      if (!currentUser) return

      // Get users that current user hasn't interacted with yet
      const likedIds = likesService.getLikedUsers(currentUser.id)
      const dislikedIds = likesService.getDislikedUsers(currentUser.id)
      const interactedIds = [...likedIds, ...dislikedIds]

      const availableUsers = mockUsers.filter(
        (u) => u.id.toString() !== currentUser.id && !interactedIds.includes(u.id.toString()),
      )

      const recs: Recommendation[] = availableUsers.map((user) => {
        const profile = mockProfiles.find((p) => p.user_id === user.id)!
        return {
          user,
          profile,
          compatibility_score: Math.floor(Math.random() * 30) + 70, // 70-100
        }
      })

      // Sort by compatibility score
      recs.sort((a, b) => b.compatibility_score - a.compatibility_score)

      setRecommendations(recs)
      setAllRecommendations(recs)
    } catch (error) {
      console.error("[v0] Error fetching recommendations:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setRecommendations(allRecommendations)
      return
    }

    const filtered = allRecommendations.filter((rec) => {
      const name = rec.user?.name.toLowerCase() || ""
      const location = rec.profile?.location?.toLowerCase() || ""
      const bio = rec.profile?.bio?.toLowerCase() || ""
      const interests = rec.profile?.interests.join(" ").toLowerCase() || ""
      const skills = rec.profile?.skills.join(" ").toLowerCase() || ""
      const query = searchQuery.toLowerCase()

      return (
        name.includes(query) ||
        location.includes(query) ||
        bio.includes(query) ||
        interests.includes(query) ||
        skills.includes(query)
      )
    })

    setRecommendations(filtered)
    setCurrentIndex(0)
  }

  const handleLike = () => {
    const currentUser = authService.getCurrentUser()
    if (!currentUser) return

    if (currentIndex < recommendations.length) {
      const current = recommendations[currentIndex]
      likesService.addLike(currentUser.id, current.user.id.toString(), "like")

      if (currentIndex < recommendations.length - 1) {
        setCurrentIndex(currentIndex + 1)
      } else {
        // Remove the liked user from recommendations
        setRecommendations(recommendations.filter((_, idx) => idx !== currentIndex))
        setAllRecommendations(allRecommendations.filter((r) => r.user.id !== current.user.id))
      }
    }
  }

  const handlePass = () => {
    const currentUser = authService.getCurrentUser()
    if (!currentUser) return

    if (currentIndex < recommendations.length) {
      const current = recommendations[currentIndex]
      likesService.addLike(currentUser.id, current.user.id.toString(), "dislike")

      if (currentIndex < recommendations.length - 1) {
        setCurrentIndex(currentIndex + 1)
      } else {
        // Remove the disliked user from recommendations
        setRecommendations(recommendations.filter((_, idx) => idx !== currentIndex))
        setAllRecommendations(allRecommendations.filter((r) => r.user.id !== current.user.id))
      }
    }
  }

  if (viewingProfile) {
    return (
      <UserProfileView
        user={viewingProfile.user}
        profile={viewingProfile.profile}
        onBack={() => setViewingProfile(null)}
      />
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-400 border-t-transparent" />
      </div>
    )
  }

  if (recommendations.length === 0 || currentIndex >= recommendations.length) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <Sparkles className="w-16 h-16 mx-auto text-purple-600 mb-4" />
          <h3 className="text-xl font-semibold mb-2">
            {searchQuery ? "Ничего не найдено" : "Рекомендации закончились"}
          </h3>
          <p className="text-gray-600">
            {searchQuery ? "Попробуйте изменить запрос" : "Загляните позже для новых совпадений!"}
          </p>
          {searchQuery && (
            <Button
              onClick={() => {
                setSearchQuery("")
                setRecommendations(allRecommendations)
                setCurrentIndex(0)
              }}
              className="mt-4 bg-gradient-to-r from-pink-400 to-purple-400 hover:from-pink-500 hover:to-purple-500"
            >
              Сбросить поиск
            </Button>
          )}
        </div>
      </div>
    )
  }

  const current = recommendations[currentIndex]

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="text-center flex-1">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
              Рекомендации для вас
            </h2>
            <p className="text-gray-600 mt-2">
              {currentIndex + 1} из {recommendations.length}
            </p>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setShowSearch(!showSearch)}
            className="border-purple-200 hover:bg-purple-50"
          >
            <Search className="w-5 h-5" />
          </Button>
        </div>

        {showSearch && (
          <div className="flex gap-2">
            <Input
              type="text"
              placeholder="Поиск по имени, интересам, навыкам..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
              className="flex-1 bg-white/50"
            />
            <Button onClick={handleSearch} className="bg-gradient-to-r from-pink-400 to-purple-400">
              Найти
            </Button>
          </div>
        )}
      </div>

      <Card className="overflow-hidden border-2 border-purple-100 shadow-xl bg-white/80 backdrop-blur-sm">
        <div className="relative h-96 bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100">
          <Avatar className="w-full h-full rounded-none">
            <AvatarImage src={current.user?.avatar_url || "/placeholder.svg"} className="object-cover" />
            <AvatarFallback className="rounded-none text-6xl bg-gradient-to-br from-pink-400 to-purple-400 text-white">
              {current.user?.name.charAt(0)}
            </AvatarFallback>
          </Avatar>

          <div className="absolute top-4 right-4">
            <div className="bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg border-2 border-purple-200">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <span className="font-bold text-purple-600">{current.compatibility_score}% совпадение</span>
              </div>
            </div>
          </div>
        </div>

        <CardContent className="p-6 space-y-4">
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              {current.user?.name}
            </h3>
            <div className="flex items-center gap-2 text-gray-600 mt-1">
              <MapPin className="w-4 h-4 text-purple-500" />
              <span>{current.profile?.location}</span>
              <span>•</span>
              <span>{current.profile?.age} лет</span>
              {current.profile?.gender && (
                <>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <UserIcon className="w-4 h-4 text-purple-500" />
                    {current.profile.gender === "male" ? "Мужской" : "Женский"}
                  </span>
                </>
              )}
            </div>
          </div>

          <p className="text-gray-700 leading-relaxed">{current.profile?.bio}</p>

          <div className="space-y-3">
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-2">Интересы</h4>
              <div className="flex flex-wrap gap-2">
                {current.profile?.interests.map((interest, idx) => (
                  <Badge key={idx} variant="secondary" className="bg-purple-100 text-purple-700">
                    {interest}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-2">Навыки</h4>
              <div className="flex flex-wrap gap-2">
                {current.profile?.skills.map((skill, idx) => (
                  <Badge key={idx} className="bg-gradient-to-r from-pink-400 to-purple-400">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-2">Ищет</h4>
              <p className="text-gray-700">{current.profile?.looking_for}</p>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <Button
              variant="outline"
              size="lg"
              className="flex-1 border-2 border-gray-300 hover:bg-gray-50 hover:border-gray-400 bg-transparent"
              onClick={handlePass}
            >
              <X className="w-5 h-5 mr-2" />
              Пропустить
            </Button>
            <Button
              size="lg"
              className="flex-1 bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 hover:from-pink-500 hover:via-purple-500 hover:to-blue-500 shadow-lg"
              onClick={handleLike}
            >
              <Heart className="w-5 h-5 mr-2" />
              Нравится
            </Button>
          </div>

          <Button
            variant="outline"
            className="w-full border-purple-200 hover:bg-purple-50 bg-transparent"
            onClick={() => setViewingProfile({ user: current.user, profile: current.profile })}
          >
            Посмотреть полный профиль
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
