"use client"

import { useState, useEffect, useRef } from "react"
import { Send, Search, MoreVertical, Check, CheckCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { Message, ChatRoom } from "@/lib/types"
import { mockChatRooms } from "@/lib/mock-data"

export function ChatView() {
  const [chatRooms, setChatRooms] = useState<ChatRoom[]>(mockChatRooms)
  const [selectedChat, setSelectedChat] = useState<ChatRoom | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (selectedChat) {
      fetchMessages(selectedChat.id)
    }
  }, [selectedChat])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const fetchMessages = async (chatWithId: number) => {
    setLoading(true)
    try {
      const response = await fetch(`/api/messages?userId=1&chatWithId=${chatWithId}`)
      const data = await response.json()
      setMessages(data)

      markMessagesAsRead(chatWithId)
    } catch (error) {
      console.error("[v0] Error fetching messages:", error)
    } finally {
      setLoading(false)
    }
  }

  const markMessagesAsRead = (chatWithId: number) => {
    setChatRooms((rooms) => rooms.map((room) => (room.id === chatWithId ? { ...room, unread: 0 } : room)))

    setMessages((msgs) => msgs.map((msg) => (msg.sender_id === chatWithId ? { ...msg, read: true } : msg)))
  }

  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedChat) return

    try {
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sender_id: 1,
          receiver_id: selectedChat.id,
          content: newMessage,
        }),
      })

      const data = await response.json()
      setMessages([...messages, data])
      setNewMessage("")

      setChatRooms((rooms) =>
        rooms.map((room) =>
          room.id === selectedChat.id ? { ...room, lastMessage: newMessage, timestamp: "Сейчас" } : room,
        ),
      )
    } catch (error) {
      console.error("[v0] Error sending message:", error)
    }
  }

  const filteredChatRooms = chatRooms.filter((room) => room.user.name.toLowerCase().includes(searchQuery.toLowerCase()))

  return (
    <div className="h-[calc(100vh-4rem)] flex">
      <div className="w-80 border-r border-gray-200 bg-white">
        <div className="p-4 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Поиск чатов..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-y-auto h-[calc(100%-5rem)]">
          {filteredChatRooms.length === 0 ? (
            <div className="p-4 text-center text-gray-500">Чаты не найдены</div>
          ) : (
            filteredChatRooms.map((room) => (
              <button
                key={room.id}
                onClick={() => setSelectedChat(room)}
                className={`w-full p-4 flex items-center gap-3 hover:bg-gray-50 transition-colors ${
                  selectedChat?.id === room.id ? "bg-purple-50" : ""
                }`}
              >
                <div className="relative">
                  <Avatar>
                    <AvatarImage src={room.user.avatar_url || "/placeholder.svg"} />
                    <AvatarFallback>{room.user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  {room.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                  )}
                </div>

                <div className="flex-1 text-left">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-sm">{room.user.name}</span>
                    <span className="text-xs text-gray-500">{room.timestamp}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-600 truncate">{room.lastMessage}</p>
                    {room.unread > 0 && (
                      <span className="ml-2 bg-purple-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {room.unread}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      <div className="flex-1 flex flex-col bg-gray-50">
        {selectedChat ? (
          <>
            <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={selectedChat.user.avatar_url || "/placeholder.svg"} />
                  <AvatarFallback>{selectedChat.user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold">{selectedChat.user.name}</h3>
                  <p className="text-sm text-gray-600">{selectedChat.online ? "В сети" : "Не в сети"}</p>
                </div>
              </div>
              <Button variant="ghost" size="icon">
                <MoreVertical className="w-5 h-5" />
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {loading ? (
                <div className="text-center text-gray-500">Загрузка сообщений...</div>
              ) : (
                messages.map((message) => (
                  <div key={message.id} className={`flex ${message.sender_id === 1 ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-md px-4 py-2 rounded-2xl ${
                        message.sender_id === 1
                          ? "bg-gradient-to-r from-purple-600 to-blue-500 text-white"
                          : "bg-white text-gray-900"
                      }`}
                    >
                      <p>{message.content}</p>
                      <div
                        className={`flex items-center gap-1 text-xs mt-1 ${message.sender_id === 1 ? "text-purple-100 justify-end" : "text-gray-500"}`}
                      >
                        <span>
                          {new Date(message.created_at).toLocaleTimeString("ru-RU", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                        {message.sender_id === 1 &&
                          (message.read ? <CheckCheck className="w-4 h-4" /> : <Check className="w-4 h-4" />)}
                      </div>
                    </div>
                  </div>
                ))
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="bg-white border-t border-gray-200 p-4">
              <div className="flex gap-2">
                <Input
                  type="text"
                  placeholder="Напишите сообщение..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                  className="flex-1"
                />
                <Button
                  onClick={sendMessage}
                  className="bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600"
                >
                  <Send className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500">Выберите чат для начала общения</div>
        )}
      </div>
    </div>
  )
}
