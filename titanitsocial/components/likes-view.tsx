"use client"

import { useState, useEffect } from "react"
import { Heart, X, User } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { authService } from "@/lib/auth"
import { likesService } from "@/lib/likes"
import { mockUsers, mockProfiles } from "@/lib/mock-data"

export function LikesView() {
  const [likedUserIds, setLikedUserIds] = useState<string[]>([])
  const [dislikedUserIds, setDislikedUserIds] = useState<string[]>([])

  useEffect(() => {
    const user = authService.getCurrentUser()
    if (user) {
      setLikedUserIds(likesService.getLikedUsers(user.id))
      setDislikedUserIds(likesService.getDislikedUsers(user.id))
    }
  }, [])

  const likedUsers = mockUsers.filter((u) => likedUserIds.includes(u.id.toString()))
  const dislikedUsers = mockUsers.filter((u) => dislikedUserIds.includes(u.id.toString()))

  const UserCard = ({ user, type }: { user: (typeof mockUsers)[0]; type: "like" | "dislike" }) => {
    const profile = mockProfiles.find((p) => p.user_id === user.id)

    return (
      <Card className="border-2 border-purple-100 hover:shadow-lg transition-shadow bg-white/80">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <Avatar className="w-16 h-16 ring-2 ring-purple-200">
              <AvatarImage src={user.avatar_url || "/placeholder.svg"} />
              <AvatarFallback className="bg-gradient-to-br from-pink-400 to-purple-400 text-white">
                {user.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-lg truncate">{user.name}</h3>
                {type === "like" ? (
                  <Heart className="w-5 h-5 text-pink-500 fill-pink-500 flex-shrink-0" />
                ) : (
                  <X className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
              </div>
              {profile && (
                <>
                  <p className="text-sm text-gray-600 mb-2 line-clamp-2">{profile.bio}</p>
                  <div className="flex flex-wrap gap-1">
                    {profile.interests.slice(0, 3).map((interest, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs bg-purple-100 text-purple-700">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <Card className="border-2 border-purple-100 shadow-lg bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
            Ваши реакции
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="liked" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="liked" className="flex items-center gap-2">
                <Heart className="w-4 h-4" />
                Понравились ({likedUsers.length})
              </TabsTrigger>
              <TabsTrigger value="disliked" className="flex items-center gap-2">
                <X className="w-4 h-4" />
                Не понравились ({dislikedUsers.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="liked" className="space-y-4">
              {likedUsers.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <Heart className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>Вы еще никого не лайкнули</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-4">
                  {likedUsers.map((user) => (
                    <UserCard key={user.id} user={user} type="like" />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="disliked" className="space-y-4">
              {dislikedUsers.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <User className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>Список пуст</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-4">
                  {dislikedUsers.map((user) => (
                    <UserCard key={user.id} user={user} type="dislike" />
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
