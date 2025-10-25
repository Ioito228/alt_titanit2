"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { MapPin, Briefcase, Heart, Edit, X, Save, Camera, Crown, UserIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { authService, type User } from "@/lib/auth"

export function ProfileView() {
  const [isEditing, setIsEditing] = useState(false)
  const [user, setUser] = useState<User | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    location: "Москва",
    age: "28",
    bio: "Расскажите о себе...",
    interests: ["Путешествия", "Фотография", "Йога"],
    skills: ["Дизайн", "Фотошоп"],
    lookingFor: "Друзей для путешествий",
  })
  const [newInterest, setNewInterest] = useState("")
  const [newSkill, setNewSkill] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)
  const webcamRef = useRef<HTMLVideoElement>(null)
  const [isWebcamActive, setIsWebcamActive] = useState(false)
  const [stream, setStream] = useState<MediaStream | null>(null)

  useEffect(() => {
    const currentUser = authService.getCurrentUser()
    if (currentUser) {
      setUser(currentUser)
      setFormData((prev) => ({
        ...prev,
        name: currentUser.name,
      }))
    }
  }, [])

  const handleSave = () => {
    if (user) {
      authService.updateUser({ name: formData.name })
      setUser(authService.getCurrentUser())
    }
    setIsEditing(false)
  }

  const handleCancel = () => {
    setIsEditing(false)
    if (user) {
      setFormData((prev) => ({
        ...prev,
        name: user.name,
      }))
    }
  }

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && user) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const newAvatarUrl = reader.result as string
        authService.updateUser({ avatar_url: newAvatarUrl })
        setUser(authService.getCurrentUser())
      }
      reader.readAsDataURL(file)
    }
  }

  const startWebcam = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true })
      setStream(mediaStream)
      setIsWebcamActive(true)
      if (webcamRef.current) {
        webcamRef.current.srcObject = mediaStream
      }
    } catch (err) {
      console.error("Error accessing webcam:", err)
      alert("Не удалось получить доступ к камере")
    }
  }

  const stopWebcam = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop())
      setStream(null)
    }
    setIsWebcamActive(false)
  }

  const capturePhoto = () => {
    if (webcamRef.current && user) {
      const canvas = document.createElement("canvas")
      canvas.width = webcamRef.current.videoWidth
      canvas.height = webcamRef.current.videoHeight
      const ctx = canvas.getContext("2d")
      if (ctx) {
        ctx.drawImage(webcamRef.current, 0, 0)
        const photoUrl = canvas.toDataURL("image/jpeg")
        authService.updateUser({ avatar_url: photoUrl })
        setUser(authService.getCurrentUser())
        stopWebcam()
      }
    }
  }

  const addInterest = () => {
    if (newInterest.trim()) {
      setFormData({ ...formData, interests: [...formData.interests, newInterest.trim()] })
      setNewInterest("")
    }
  }

  const removeInterest = (index: number) => {
    setFormData({ ...formData, interests: formData.interests.filter((_, i) => i !== index) })
  }

  const addSkill = () => {
    if (newSkill.trim()) {
      setFormData({ ...formData, skills: [...formData.skills, newSkill.trim()] })
      setNewSkill("")
    }
  }

  const removeSkill = (index: number) => {
    setFormData({ ...formData, skills: formData.skills.filter((_, i) => i !== index) })
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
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
              <div className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <Button
                  size="icon"
                  variant="ghost"
                  className="text-white hover:bg-white/20"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Camera className="w-5 h-5" />
                </Button>
                <Button size="icon" variant="ghost" className="text-white hover:bg-white/20" onClick={startWebcam}>
                  <Camera className="w-5 h-5 fill-white" />
                </Button>
              </div>
              <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
              {user?.is_vip && (
                <div className="absolute -top-2 -right-2 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full p-2 shadow-lg">
                  <Crown className="w-5 h-5 text-white fill-white" />
                </div>
              )}
            </div>

            <div className="flex-1 space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  {isEditing ? (
                    <Input
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="text-3xl font-bold mb-2 bg-white/50"
                    />
                  ) : (
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
                      {user?.name}
                    </h1>
                  )}

                  <div className="flex items-center gap-4 mt-2 text-gray-600">
                    {isEditing ? (
                      <>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <Input
                            value={formData.location}
                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            className="w-32 h-8 bg-white/50"
                          />
                        </div>
                        <div className="flex items-center gap-1">
                          <Briefcase className="w-4 h-4" />
                          <Input
                            value={formData.age}
                            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                            className="w-20 h-8 bg-white/50"
                          />
                          <span>лет</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4 text-purple-500" />
                          {formData.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Briefcase className="w-4 h-4 text-purple-500" />
                          {formData.age} лет
                        </span>
                        <span className="flex items-center gap-1">
                          <UserIcon className="w-4 h-4 text-purple-500" />
                          {user?.gender === "male" ? "Мужской" : "Женский"}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  {isEditing ? (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleCancel}
                        className="border-purple-200 hover:bg-purple-50 bg-transparent"
                      >
                        <X className="w-4 h-4 mr-2" />
                        Отмена
                      </Button>
                      <Button
                        size="sm"
                        onClick={handleSave}
                        className="bg-gradient-to-r from-pink-400 to-purple-400 hover:from-pink-500 hover:to-purple-500"
                      >
                        <Save className="w-4 h-4 mr-2" />
                        Сохранить
                      </Button>
                    </>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsEditing(true)}
                      className="border-purple-200 hover:bg-purple-50"
                    >
                      <Edit className="w-4 h-4 mr-2" />
                      Редактировать
                    </Button>
                  )}
                </div>
              </div>

              {isEditing ? (
                <Textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  className="min-h-20 bg-white/50"
                />
              ) : (
                <p className="text-gray-700 leading-relaxed">{formData.bio}</p>
              )}

              <div className="space-y-3">
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Интересы</h3>
                  <div className="flex flex-wrap gap-2">
                    {formData.interests.map((interest, idx) => (
                      <Badge
                        key={idx}
                        variant="secondary"
                        className="relative group bg-purple-100 text-purple-700 hover:bg-purple-200"
                      >
                        {interest}
                        {isEditing && (
                          <button onClick={() => removeInterest(idx)} className="ml-1 text-red-500 hover:text-red-700">
                            <X className="w-3 h-3" />
                          </button>
                        )}
                      </Badge>
                    ))}
                    {isEditing && (
                      <div className="flex gap-1">
                        <Input
                          value={newInterest}
                          onChange={(e) => setNewInterest(e.target.value)}
                          onKeyPress={(e) => e.key === "Enter" && addInterest()}
                          placeholder="Добавить..."
                          className="w-32 h-8 bg-white/50"
                        />
                        <Button size="sm" onClick={addInterest} className="h-8 bg-purple-400 hover:bg-purple-500">
                          +
                        </Button>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Навыки</h3>
                  <div className="flex flex-wrap gap-2">
                    {formData.skills.map((skill, idx) => (
                      <Badge
                        key={idx}
                        className="relative group bg-gradient-to-r from-pink-400 to-purple-400 hover:from-pink-500 hover:to-purple-500"
                      >
                        {skill}
                        {isEditing && (
                          <button onClick={() => removeSkill(idx)} className="ml-1 text-red-300 hover:text-red-100">
                            <X className="w-3 h-3" />
                          </button>
                        )}
                      </Badge>
                    ))}
                    {isEditing && (
                      <div className="flex gap-1">
                        <Input
                          value={newSkill}
                          onChange={(e) => setNewSkill(e.target.value)}
                          onKeyPress={(e) => e.key === "Enter" && addSkill()}
                          placeholder="Добавить..."
                          className="w-32 h-8 bg-white/50"
                        />
                        <Button size="sm" onClick={addSkill} className="h-8 bg-purple-400 hover:bg-purple-500">
                          +
                        </Button>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Ищу</h3>
                  {isEditing ? (
                    <Input
                      value={formData.lookingFor}
                      onChange={(e) => setFormData({ ...formData, lookingFor: e.target.value })}
                      className="bg-white/50"
                    />
                  ) : (
                    <div className="flex items-center gap-2">
                      <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
                      <span className="text-gray-700">{formData.lookingFor}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {isWebcamActive && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-2xl">
            <CardHeader>
              <CardTitle>Сделать фото</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <video ref={webcamRef} autoPlay playsInline className="w-full rounded-lg" />
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={stopWebcam}>
                  Отмена
                </Button>
                <Button onClick={capturePhoto} className="bg-gradient-to-r from-pink-400 to-purple-400">
                  <Camera className="w-4 h-4 mr-2" />
                  Сделать фото
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-4">
        <Card className="border-2 border-pink-100 bg-gradient-to-br from-pink-50 to-white shadow-md">
          <CardHeader>
            <CardTitle className="text-lg text-pink-700">Просмотры профиля</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-pink-600">1,247</div>
            <p className="text-sm text-green-600">+12% за месяц</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-100 bg-gradient-to-br from-purple-50 to-white shadow-md">
          <CardHeader>
            <CardTitle className="text-lg text-purple-700">Совпадения</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-600">89</div>
            <p className="text-sm text-green-600">+8% за месяц</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-blue-100 bg-gradient-to-br from-blue-50 to-white shadow-md">
          <CardHeader>
            <CardTitle className="text-lg text-blue-700">Сообщения</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">456</div>
            <p className="text-sm text-green-600">+15% за месяц</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
