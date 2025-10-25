import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const userId = searchParams.get("userId")

    // Mock analytics data
    const analytics = {
      profileViews: {
        total: 1247,
        trend: "+12%",
        data: [
          { date: "2024-01", views: 180 },
          { date: "2024-02", views: 220 },
          { date: "2024-03", views: 280 },
          { date: "2024-04", views: 320 },
          { date: "2024-05", views: 247 },
        ],
      },
      matches: {
        total: 89,
        trend: "+8%",
        data: [
          { date: "2024-01", matches: 12 },
          { date: "2024-02", matches: 15 },
          { date: "2024-03", matches: 18 },
          { date: "2024-04", matches: 22 },
          { date: "2024-05", matches: 22 },
        ],
      },
      messages: {
        total: 456,
        trend: "+15%",
        data: [
          { date: "2024-01", messages: 65 },
          { date: "2024-02", messages: 78 },
          { date: "2024-03", messages: 92 },
          { date: "2024-04", messages: 110 },
          { date: "2024-05", messages: 111 },
        ],
      },
      engagement: {
        rate: 68,
        trend: "+5%",
      },
      topInterests: [
        { name: "Путешествия", count: 45 },
        { name: "Фотография", count: 38 },
        { name: "Программирование", count: 32 },
        { name: "Йога", count: 28 },
        { name: "Музыка", count: 25 },
      ],
      activityByDay: [
        { day: "Пн", activity: 65 },
        { day: "Вт", activity: 72 },
        { day: "Ср", activity: 68 },
        { day: "Чт", activity: 85 },
        { day: "Пт", activity: 92 },
        { day: "Сб", activity: 78 },
        { day: "Вс", activity: 58 },
      ],
    }

    return NextResponse.json(analytics)
  } catch (error) {
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 })
  }
}
