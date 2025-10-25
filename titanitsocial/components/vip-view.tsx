"use client"

import { useState, useEffect } from "react"
import { Crown, Check, Sparkles, Zap, Eye, MessageCircle, Star, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { authService, type User } from "@/lib/auth"

export function VIPView() {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    setUser(authService.getCurrentUser())
  }, [])

  const handleUpgrade = () => {
    const updatedUser = authService.upgradeToVIP()
    setUser(updatedUser)
  }

  const vipFeatures = [
    {
      icon: Eye,
      title: "Безлимитные просмотры",
      description: "Смотрите неограниченное количество профилей каждый день",
      color: "text-pink-500",
    },
    {
      icon: MessageCircle,
      title: "Приоритетные сообщения",
      description: "Ваши сообщения всегда показываются первыми",
      color: "text-purple-500",
    },
    {
      icon: Star,
      title: "Расширенные фильтры",
      description: "Используйте продвинутые фильтры для поиска идеальных совпадений",
      color: "text-blue-500",
    },
    {
      icon: TrendingUp,
      title: "Повышенная видимость",
      description: "Ваш профиль показывается в 10 раз чаще",
      color: "text-yellow-500",
    },
    {
      icon: Zap,
      title: "Суперлайки",
      description: "5 суперлайков в день для особенных людей",
      color: "text-orange-500",
    },
    {
      icon: Sparkles,
      title: "Эксклюзивный значок",
      description: "Золотая корона VIP на вашем профиле",
      color: "text-yellow-600",
    },
  ]

  if (user?.is_vip) {
    return (
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <Card className="border-2 border-yellow-200 bg-gradient-to-br from-yellow-50 via-white to-purple-50 shadow-2xl">
          <CardHeader className="text-center space-y-4">
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center shadow-xl">
                  <Crown className="w-10 h-10 text-white fill-white" />
                </div>
                <Sparkles className="w-8 h-8 text-yellow-400 absolute -top-2 -right-2 animate-pulse" />
              </div>
            </div>
            <div>
              <CardTitle className="text-4xl font-bold bg-gradient-to-r from-yellow-500 via-yellow-600 to-orange-500 bg-clip-text text-transparent">
                VIP Активен!
              </CardTitle>
              <CardDescription className="text-lg mt-2">
                Вы наслаждаетесь всеми преимуществами VIP статуса
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              {vipFeatures.map((feature, idx) => (
                <div key={idx} className="flex gap-3 p-4 rounded-lg bg-white/80 border border-purple-100 shadow-sm">
                  <div className={`${feature.color} mt-1`}>
                    <feature.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                      {feature.title}
                      <Check className="w-4 h-4 text-green-500" />
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 via-pink-50 to-white shadow-2xl">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center shadow-xl animate-pulse">
                <Crown className="w-10 h-10 text-white fill-white" />
              </div>
              <Sparkles className="w-8 h-8 text-yellow-400 absolute -top-2 -right-2 animate-bounce" />
            </div>
          </div>
          <div>
            <CardTitle className="text-4xl font-bold bg-gradient-to-r from-yellow-500 via-yellow-600 to-orange-500 bg-clip-text text-transparent">
              Станьте VIP
            </CardTitle>
            <CardDescription className="text-lg mt-2">
              Получите эксклюзивные возможности и выделитесь среди других
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="grid md:grid-cols-2 gap-4">
            {vipFeatures.map((feature, idx) => (
              <div
                key={idx}
                className="flex gap-3 p-4 rounded-lg bg-white/80 border border-purple-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className={`${feature.color} mt-1`}>
                  <feature.icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-yellow-100 via-purple-100 to-pink-100 rounded-xl p-8 text-center space-y-4">
            <div className="space-y-2">
              <div className="text-5xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                999₽
              </div>
              <p className="text-gray-600">в месяц</p>
            </div>
            <Button
              size="lg"
              onClick={handleUpgrade}
              className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-orange-500 hover:from-yellow-500 hover:via-yellow-600 hover:to-orange-600 text-white shadow-xl text-lg px-8 py-6"
            >
              <Crown className="w-5 h-5 mr-2 fill-white" />
              Активировать VIP
            </Button>
            <p className="text-sm text-gray-500">Отмените в любое время. Без скрытых платежей.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
