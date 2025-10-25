import { type NextRequest, NextResponse } from "next/server"
import { mockUsers } from "@/lib/mock-data"

export async function POST(request: NextRequest) {
  try {
    const { email, password, name } = await request.json()

    // Check if user exists
    const existingUser = mockUsers.find((u) => u.email === email)
    if (existingUser) {
      return NextResponse.json({ error: "Пользователь с таким email уже существует" }, { status: 400 })
    }

    // Create new user (in production, hash password and save to DB)
    const newUser = {
      id: mockUsers.length + 1,
      email,
      name,
      avatar_url: `https://i.pravatar.cc/150?img=${mockUsers.length + 1}`,
      created_at: new Date().toISOString(),
    }

    mockUsers.push(newUser)

    const token = Buffer.from(`${newUser.id}:${newUser.email}`).toString("base64")

    return NextResponse.json({
      user: newUser,
      token,
    })
  } catch (error) {
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 })
  }
}
