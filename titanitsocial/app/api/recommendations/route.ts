import { type NextRequest, NextResponse } from "next/server"
import { mockProfiles, mockUsers, calculateCompatibility } from "@/lib/mock-data"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const userId = searchParams.get("userId")

    if (!userId) {
      return NextResponse.json({ error: "userId обязателен" }, { status: 400 })
    }

    const currentProfile = mockProfiles.find((p) => p.user_id === Number.parseInt(userId))

    if (!currentProfile) {
      return NextResponse.json({ error: "Профиль не найден" }, { status: 404 })
    }

    // Calculate compatibility with all other users
    const recommendations = mockProfiles
      .filter((p) => p.user_id !== Number.parseInt(userId))
      .map((profile) => {
        const user = mockUsers.find((u) => u.id === profile.user_id)
        const score = calculateCompatibility(currentProfile, profile)

        return {
          id: profile.id,
          user_id: profile.user_id,
          matched_user_id: profile.user_id,
          compatibility_score: score,
          status: "pending" as const,
          created_at: new Date().toISOString(),
          user,
          profile,
        }
      })
      .sort((a, b) => b.compatibility_score - a.compatibility_score)

    return NextResponse.json(recommendations)
  } catch (error) {
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 })
  }
}
