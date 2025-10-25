export interface LikeAction {
  userId: string
  targetUserId: string
  action: "like" | "dislike"
  timestamp: string
}

const LIKES_KEY = "titanit_likes"

export const likesService = {
  addLike: (userId: string, targetUserId: string, action: "like" | "dislike") => {
    const likes = likesService.getAllLikes()

    // Remove existing action for this pair
    const filtered = likes.filter((l) => !(l.userId === userId && l.targetUserId === targetUserId))

    filtered.push({
      userId,
      targetUserId,
      action,
      timestamp: new Date().toISOString(),
    })

    localStorage.setItem(LIKES_KEY, JSON.stringify(filtered))
  },

  getLikedUsers: (userId: string): string[] => {
    const likes = likesService.getAllLikes()
    return likes.filter((l) => l.userId === userId && l.action === "like").map((l) => l.targetUserId)
  },

  getDislikedUsers: (userId: string): string[] => {
    const likes = likesService.getAllLikes()
    return likes.filter((l) => l.userId === userId && l.action === "dislike").map((l) => l.targetUserId)
  },

  getUserAction: (userId: string, targetUserId: string): "like" | "dislike" | null => {
    const likes = likesService.getAllLikes()
    const action = likes.find((l) => l.userId === userId && l.targetUserId === targetUserId)
    return action ? action.action : null
  },

  getAllLikes: (): LikeAction[] => {
    const likesStr = localStorage.getItem(LIKES_KEY)
    return likesStr ? JSON.parse(likesStr) : []
  },
}
