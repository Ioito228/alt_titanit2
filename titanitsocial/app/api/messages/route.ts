import { type NextRequest, NextResponse } from "next/server"
import { mockMessages, mockUsers } from "@/lib/mock-data"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const userId = searchParams.get("userId")
    const chatWithId = searchParams.get("chatWithId")

    if (!userId) {
      return NextResponse.json({ error: "userId обязателен" }, { status: 400 })
    }

    let messages = mockMessages.filter(
      (m) => m.sender_id === Number.parseInt(userId) || m.receiver_id === Number.parseInt(userId),
    )

    if (chatWithId) {
      messages = messages.filter(
        (m) =>
          (m.sender_id === Number.parseInt(chatWithId) && m.receiver_id === Number.parseInt(userId)) ||
          (m.sender_id === Number.parseInt(userId) && m.receiver_id === Number.parseInt(chatWithId)),
      )
    }

    // Add sender info
    const messagesWithSender = messages.map((msg) => ({
      ...msg,
      sender: mockUsers.find((u) => u.id === msg.sender_id),
    }))

    return NextResponse.json(messagesWithSender)
  } catch (error) {
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { sender_id, receiver_id, content } = await request.json()

    const newMessage = {
      id: mockMessages.length + 1,
      sender_id,
      receiver_id,
      content,
      read: false,
      created_at: new Date().toISOString(),
    }

    mockMessages.push(newMessage)

    return NextResponse.json({
      ...newMessage,
      sender: mockUsers.find((u) => u.id === sender_id),
    })
  } catch (error) {
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 })
  }
}
