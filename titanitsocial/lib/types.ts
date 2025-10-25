export interface User {
  id: number
  email: string
  name: string
  avatar_url?: string
  gender?: "male" | "female"
  created_at: string
}

export interface Profile {
  id: number
  user_id: number
  bio?: string
  location?: string
  age?: number
  gender?: "male" | "female"
  interests: string[]
  skills: string[]
  goals?: string[]
  looking_for?: string
  updated_at: string
}

export interface Match {
  id: number
  user_id: number
  matched_user_id: number
  compatibility_score: number
  status: "pending" | "accepted" | "rejected"
  created_at: string
  user?: User
  profile?: Profile
}

export interface Message {
  id: number
  sender_id: number
  receiver_id: number
  content: string
  read: boolean
  created_at: string
  sender?: User
}

export interface AnalyticsEvent {
  id: number
  user_id: number
  event_type: string
  event_data: Record<string, any>
  created_at: string
}

export interface ChatRoom {
  id: number
  user: User
  lastMessage: string
  timestamp: string
  unread: number
  online: boolean
}
