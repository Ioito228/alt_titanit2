"use client"
import { MapPin, Briefcase, Heart, ArrowLeft, MessageCircle, UserIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import type { User, Profile } from "@/lib/types"

interface UserProfileViewProps {
  user: User
  profile: Profile
  onBack: () => void
  onMessage?: () => void
}

export function UserProfileView({ user, profile, onBack, onMessage }: UserProfileViewProps) {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <Button variant="outline" onClick={onBack} className="mb-4 border-purple-200 hover:bg-purple-50 bg-transparent">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Назад
      </Button>

      <Card className="border-2 border-purple-100 shadow-lg bg-white/80 backdrop-blur-sm">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="relative group">
              <Avatar className="w-32 h-32 ring-4 ring-purple-200 shadow-xl">
                <AvatarImage src={user?.avatar_url || "/placeholder.svg"} />
                <AvatarFallback className="bg-gradient-to-br from-pink-400 to-purple-400 text-white text-3xl">
                  {user?.name?.charAt(0) || "U"}
                </AvatarFallback>
              </Avatar>
            </div>

            <div className="flex-1 space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
                    {user?.name}
                  </h1>

                  <div className="flex items-center gap-4 mt-2 text-gray-600">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-purple-500" />
                      {profile?.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Briefcase className="w-4 h-4 text-purple-500" />
                      {profile?.age} лет
                    </span>
                    {profile?.gender && (
                      <span className="flex items-center gap-1">
                        <UserIcon className="w-4 h-4 text-purple-500" />
                        {profile.gender === "male" ? "Мужской" : "Женский"}
                      </span>
                    )}
                  </div>
                </div>

                {onMessage && (
                  <Button
                    onClick={onMessage}
                    className="bg-gradient-to-r from-pink-400 to-purple-400 hover:from-pink-500 hover:to-purple-500"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Написать
                  </Button>
                )}
              </div>

              <p className="text-gray-700 leading-relaxed">{profile?.bio}</p>

              <div className="space-y-3">
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Интересы</h3>
                  <div className="flex flex-wrap gap-2">
                    {profile?.interests.map((interest, idx) => (
                      <Badge
                        key={idx}
                        variant="secondary"
                        className="bg-purple-100 text-purple-700 hover:bg-purple-200"
                      >
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Навыки</h3>
                  <div className="flex flex-wrap gap-2">
                    {profile?.skills.map((skill, idx) => (
                      <Badge
                        key={idx}
                        className="bg-gradient-to-r from-pink-400 to-purple-400 hover:from-pink-500 hover:to-purple-500"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                {profile?.goals && profile.goals.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold text-gray-700 mb-2">Цели</h3>
                    <div className="flex flex-wrap gap-2">
                      {profile.goals.map((goal, idx) => (
                        <Badge key={idx} variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-200">
                          {goal}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Ищет</h3>
                  <div className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
                    <span className="text-gray-700">{profile?.looking_for}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
