"use client"

import { useState, useMemo } from "react"
import { Search, MapPin, Target, Briefcase, X, Filter } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { mockProfiles, mockUsers } from "@/lib/mock-data"
import { authService } from "@/lib/auth"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { UserProfileView } from "@/components/user-profile-view"
import type { User, Profile } from "@/lib/types"

const GOAL_OPTIONS = [
  "Друзья",
  "Партнер для стартапа",
  "Команда для проекта",
  "Путешествия",
  "Единомышленники",
  "Клиенты",
  "Инвестиции",
]

const CITY_OPTIONS = ["Москва", "Санкт-Петербург", "Казань", "Екатеринбург", "Новосибирск"]

const SKILL_OPTIONS = [
  "JavaScript",
  "React",
  "Python",
  "Дизайн",
  "Маркетинг",
  "Менеджмент",
  "Фотография",
  "Йога",
  "Писательство",
  "Английский",
]

export function SearchView() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedGoals, setSelectedGoals] = useState<string[]>([])
  const [selectedCities, setSelectedCities] = useState<string[]>([])
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [viewingProfile, setViewingProfile] = useState<{ user: User; profile: Profile } | null>(null)

  const currentUser = authService.getCurrentUser()

  const toggleGoal = (goal: string) => {
    setSelectedGoals((prev) => (prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]))
  }

  const toggleCity = (city: string) => {
    setSelectedCities((prev) => (prev.includes(city) ? prev.filter((c) => c !== city) : [...prev, city]))
  }

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) => (prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]))
  }

  const clearFilters = () => {
    setSelectedGoals([])
    setSelectedCities([])
    setSelectedSkills([])
    setSearchQuery("")
  }

  const filteredProfiles = useMemo(() => {
    return mockProfiles
      .filter((profile) => profile.user_id !== currentUser?.id)
      .filter((profile) => {
        // Text search
        if (searchQuery) {
          const user = mockUsers.find((u) => u.id === profile.user_id)
          const searchLower = searchQuery.toLowerCase()
          const matchesName = user?.name.toLowerCase().includes(searchLower)
          const matchesBio = profile.bio?.toLowerCase().includes(searchLower)
          const matchesSkills = profile.skills.some((s) => s.toLowerCase().includes(searchLower))
          const matchesInterests = profile.interests.some((i) => i.toLowerCase().includes(searchLower))

          if (!matchesName && !matchesBio && !matchesSkills && !matchesInterests) {
            return false
          }
        }

        // Goals filter
        if (selectedGoals.length > 0) {
          const hasMatchingGoal = profile.goals?.some((goal) => selectedGoals.includes(goal))
          if (!hasMatchingGoal) return false
        }

        // City filter
        if (selectedCities.length > 0) {
          if (!profile.location || !selectedCities.includes(profile.location)) {
            return false
          }
        }

        // Skills filter
        if (selectedSkills.length > 0) {
          const hasMatchingSkill = profile.skills.some((skill) => selectedSkills.includes(skill))
          if (!hasMatchingSkill) return false
        }

        return true
      })
  }, [searchQuery, selectedGoals, selectedCities, selectedSkills, currentUser?.id])

  const activeFiltersCount = selectedGoals.length + selectedCities.length + selectedSkills.length

  if (viewingProfile) {
    return (
      <UserProfileView
        user={viewingProfile.user}
        profile={viewingProfile.profile}
        onBack={() => setViewingProfile(null)}
      />
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50/30 via-purple-50/30 to-blue-50/30 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent mb-2">
            Поиск людей
          </h1>
          <p className="text-gray-600">Найдите друзей, партнеров для стартапа или команду для проекта</p>
        </div>

        <div className="mb-6 flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Поиск по имени, навыкам, интересам..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 bg-white/80 backdrop-blur-sm border-purple-200 focus:border-purple-400"
            />
          </div>

          <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                className="h-12 px-6 bg-white/80 backdrop-blur-sm border-purple-200 hover:bg-purple-50 relative"
              >
                <Filter className="w-5 h-5 mr-2" />
                Фильтры
                {activeFiltersCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-6 h-6 bg-purple-500 text-white text-xs rounded-full flex items-center justify-center">
                    {activeFiltersCount}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-md overflow-y-auto">
              <SheetHeader>
                <SheetTitle>Фильтры поиска</SheetTitle>
                <SheetDescription>Настройте параметры для точного поиска</SheetDescription>
              </SheetHeader>

              <div className="mt-6 space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Label className="text-base font-semibold flex items-center gap-2">
                      <Target className="w-4 h-4 text-purple-500" />
                      Цели поиска
                    </Label>
                  </div>
                  <div className="space-y-2">
                    {GOAL_OPTIONS.map((goal) => (
                      <div key={goal} className="flex items-center space-x-2">
                        <Checkbox
                          id={`goal-${goal}`}
                          checked={selectedGoals.includes(goal)}
                          onCheckedChange={() => toggleGoal(goal)}
                        />
                        <label
                          htmlFor={`goal-${goal}`}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                        >
                          {goal}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Label className="text-base font-semibold flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-purple-500" />
                      Город
                    </Label>
                  </div>
                  <div className="space-y-2">
                    {CITY_OPTIONS.map((city) => (
                      <div key={city} className="flex items-center space-x-2">
                        <Checkbox
                          id={`city-${city}`}
                          checked={selectedCities.includes(city)}
                          onCheckedChange={() => toggleCity(city)}
                        />
                        <label
                          htmlFor={`city-${city}`}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                        >
                          {city}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Label className="text-base font-semibold flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-purple-500" />
                      Навыки
                    </Label>
                  </div>
                  <div className="space-y-2">
                    {SKILL_OPTIONS.map((skill) => (
                      <div key={skill} className="flex items-center space-x-2">
                        <Checkbox
                          id={`skill-${skill}`}
                          checked={selectedSkills.includes(skill)}
                          onCheckedChange={() => toggleSkill(skill)}
                        />
                        <label
                          htmlFor={`skill-${skill}`}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                        >
                          {skill}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t flex gap-2">
                  <Button onClick={clearFilters} variant="outline" className="flex-1 bg-transparent">
                    Сбросить
                  </Button>
                  <Button
                    onClick={() => setIsFilterOpen(false)}
                    className="flex-1 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500"
                  >
                    Применить
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {activeFiltersCount > 0 && (
          <div className="mb-6 flex flex-wrap gap-2">
            {selectedGoals.map((goal) => (
              <Badge
                key={goal}
                variant="secondary"
                className="bg-purple-100 text-purple-700 hover:bg-purple-200 cursor-pointer"
                onClick={() => toggleGoal(goal)}
              >
                {goal}
                <X className="w-3 h-3 ml-1" />
              </Badge>
            ))}
            {selectedCities.map((city) => (
              <Badge
                key={city}
                variant="secondary"
                className="bg-blue-100 text-blue-700 hover:bg-blue-200 cursor-pointer"
                onClick={() => toggleCity(city)}
              >
                {city}
                <X className="w-3 h-3 ml-1" />
              </Badge>
            ))}
            {selectedSkills.map((skill) => (
              <Badge
                key={skill}
                variant="secondary"
                className="bg-pink-100 text-pink-700 hover:bg-pink-200 cursor-pointer"
                onClick={() => toggleSkill(skill)}
              >
                {skill}
                <X className="w-3 h-3 ml-1" />
              </Badge>
            ))}
          </div>
        )}

        <div className="mb-4 text-sm text-gray-600">
          Найдено: <span className="font-semibold text-purple-600">{filteredProfiles.length}</span> человек
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProfiles.map((profile) => {
            const user = mockUsers.find((u) => u.id === profile.user_id)
            if (!user) return null

            return (
              <Card
                key={profile.id}
                className="overflow-hidden hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm border-purple-100 hover:border-purple-300 group"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <Avatar className="w-16 h-16 ring-2 ring-purple-200 group-hover:ring-purple-400 transition-all">
                      <AvatarImage src={user.avatar_url || "/placeholder.svg"} />
                      <AvatarFallback className="bg-gradient-to-br from-pink-400 to-purple-400 text-white text-lg">
                        {user.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-lg text-gray-900 truncate">{user.name}</h3>
                      {profile.location && (
                        <div className="flex items-center gap-1 text-sm text-gray-600 mt-1">
                          <MapPin className="w-3 h-3" />
                          {profile.location}
                        </div>
                      )}
                      {profile.age && <p className="text-sm text-gray-500">{profile.age} лет</p>}
                    </div>
                  </div>

                  {profile.bio && <p className="text-sm text-gray-600 mb-4 line-clamp-2">{profile.bio}</p>}

                  {profile.goals && profile.goals.length > 0 && (
                    <div className="mb-3">
                      <div className="flex items-center gap-1 text-xs font-semibold text-purple-600 mb-2">
                        <Target className="w-3 h-3" />
                        Цели
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {profile.goals.slice(0, 3).map((goal) => (
                          <Badge key={goal} variant="secondary" className="text-xs bg-purple-100 text-purple-700">
                            {goal}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {profile.skills.length > 0 && (
                    <div className="mb-4">
                      <div className="flex items-center gap-1 text-xs font-semibold text-blue-600 mb-2">
                        <Briefcase className="w-3 h-3" />
                        Навыки
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {profile.skills.slice(0, 3).map((skill) => (
                          <Badge key={skill} variant="secondary" className="text-xs bg-blue-100 text-blue-700">
                            {skill}
                          </Badge>
                        ))}
                        {profile.skills.length > 3 && (
                          <Badge variant="secondary" className="text-xs bg-gray-100 text-gray-600">
                            +{profile.skills.length - 3}
                          </Badge>
                        )}
                      </div>
                    </div>
                  )}

                  <Button
                    onClick={() => setViewingProfile({ user, profile })}
                    className="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:opacity-90 transition-opacity"
                  >
                    Посмотреть профиль
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {filteredProfiles.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-12 h-12 text-purple-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Ничего не найдено</h3>
            <p className="text-gray-600 mb-4">Попробуйте изменить параметры поиска</p>
            <Button onClick={clearFilters} variant="outline">
              Сбросить фильтры
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
