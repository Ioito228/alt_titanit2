import { type NextRequest, NextResponse } from "next/server"
import { mockProfiles, mockUsers } from "@/lib/mock-data"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const userId = searchParams.get("userId")

    if (userId) {
      const profile = mockProfiles.find((p) => p.user_id === Number.parseInt(userId))
      const user = mockUsers.find((u) => u.id === Number.parseInt(userId))

      if (!profile || !user) {
        return NextResponse.json({ error: "Профиль не найден" }, { status: 404 })
      }

      return NextResponse.json({ ...profile, user })
    }

    // Return all profiles with user data
    const profilesWithUsers = mockProfiles.map((profile) => ({
      ...profile,
      user: mockUsers.find((u) => u.id === profile.user_id),
    }))

    return NextResponse.json(profilesWithUsers)
  } catch (error) {
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()
    const { userId, ...profileData } = data

    const profileIndex = mockProfiles.findIndex((p) => p.user_id === userId)

    if (profileIndex === -1) {
      return NextResponse.json({ error: "Профиль не найден" }, { status: 404 })
    }

    mockProfiles[profileIndex] = {
      ...mockProfiles[profileIndex],
      ...profileData,
      updated_at: new Date().toISOString(),
    }

    return NextResponse.json(mockProfiles[profileIndex])
  } catch (error) {
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 })
  }
}
