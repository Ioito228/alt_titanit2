export interface User {
  id: string
  email: string
  name: string
  avatar_url: string
  gender: "male" | "female"
  created_at: string
  is_vip: boolean
}

export interface AuthUser extends User {
  password: string
}

const USERS_KEY = "titanit_users"
const CURRENT_USER_KEY = "titanit_current_user"

export const authService = {
  register: (
    email: string,
    password: string,
    name: string,
    gender: "male" | "female",
  ): { success: boolean; error?: string; user?: User } => {
    const users = authService.getAllUsers()

    if (users.find((u) => u.email === email)) {
      return { success: false, error: "Пользователь с таким email уже существует" }
    }

    const avatarSeed = gender === "male" ? `male-${email}` : `female-${email}`
    const avatarStyle = gender === "male" ? "avataaars" : "avataaars"

    const newUser: AuthUser = {
      id: Date.now().toString(),
      email,
      password,
      name,
      gender,
      avatar_url: `https://api.dicebear.com/7.x/${avatarStyle}/svg?seed=${avatarSeed}`,
      created_at: new Date().toISOString(),
      is_vip: false,
    }

    users.push(newUser)
    localStorage.setItem(USERS_KEY, JSON.stringify(users))

    const { password: _, ...userWithoutPassword } = newUser
    return { success: true, user: userWithoutPassword }
  },

  login: (email: string, password: string): { success: boolean; error?: string; user?: User } => {
    const users = authService.getAllUsers()
    const user = users.find((u) => u.email === email && u.password === password)

    if (!user) {
      return { success: false, error: "Неверный email или пароль" }
    }

    const { password: _, ...userWithoutPassword } = user
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userWithoutPassword))
    return { success: true, user: userWithoutPassword }
  },

  logout: () => {
    localStorage.removeItem(CURRENT_USER_KEY)
  },

  getCurrentUser: (): User | null => {
    const userStr = localStorage.getItem(CURRENT_USER_KEY)
    return userStr ? JSON.parse(userStr) : null
  },

  updateUser: (updates: Partial<User>): User | null => {
    const currentUser = authService.getCurrentUser()
    if (!currentUser) return null

    const updatedUser = { ...currentUser, ...updates }
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedUser))

    // Update in users list
    const users = authService.getAllUsers()
    const userIndex = users.findIndex((u) => u.id === currentUser.id)
    if (userIndex !== -1) {
      users[userIndex] = { ...users[userIndex], ...updates }
      localStorage.setItem(USERS_KEY, JSON.stringify(users))
    }

    return updatedUser
  },

  getAllUsers: (): AuthUser[] => {
    const usersStr = localStorage.getItem(USERS_KEY)
    return usersStr ? JSON.parse(usersStr) : []
  },

  upgradeToVIP: (): User | null => {
    return authService.updateUser({ is_vip: true })
  },
}
