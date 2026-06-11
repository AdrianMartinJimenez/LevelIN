import axios from 'axios'

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor for adding token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor for token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        const refreshToken = localStorage.getItem('refreshToken')
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/auth/refresh`,
          { refreshToken }
        )

        const { accessToken } = response.data
        localStorage.setItem('accessToken', accessToken)
        document.cookie = `accessToken=${accessToken}; path=/; max-age=${60 * 60 * 24 * 7}`

        originalRequest.headers.Authorization = `Bearer ${accessToken}`
        return api(originalRequest)
      } catch (refreshError) {
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')
        document.cookie = 'accessToken=; path=/; max-age=0'
        window.location.href = '/login'
        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  }
)

export default api

// Types
export interface Task {
  id: string
  userId: string
  title: string
  description?: string
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'ARCHIVED'
  difficulty: 'EASY' | 'MEDIUM' | 'HARD'
  basePoints: number
  earnedPoints?: number
  bonusStrength?: number
  bonusIntelligence?: number
  bonusDexterity?: number
  bonusVitality?: number
  bonusLuck?: number
  bonusCharisma?: number
  categoryId?: string
  goalId?: string
  tags?: string[]
  dueDate?: string
  completedAt?: string
  subtasks?: any
  timeSpentMin?: number
  createdAt: string
  updatedAt: string
}

export interface CreateTaskData {
  title: string
  description?: string
  difficulty: 'EASY' | 'MEDIUM' | 'HARD'
  basePoints?: number
  bonusStrength?: number
  bonusIntelligence?: number
  bonusDexterity?: number
  bonusVitality?: number
  bonusLuck?: number
  bonusCharisma?: number
  categoryId?: string
  goalId?: string
  tags?: string[]
  dueDate?: string
  subtasks?: any
}

export interface UpdateTaskData {
  title?: string
  description?: string
  status?: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'ARCHIVED'
  difficulty?: 'EASY' | 'MEDIUM' | 'HARD'
  basePoints?: number
  categoryId?: string
  goalId?: string
  tags?: string[]
  dueDate?: string
  subtasks?: any
}

export interface TaskStats {
  total: number
  completed: number
  pending: number
  inProgress: number
  totalPointsEarned: number
}

// Task API functions
export const taskApi = {
  create: (data: CreateTaskData) => api.post<Task>('/tasks', data),
  
  getAll: (filters?: { status?: string; categoryId?: string; goalId?: string }) => 
    api.get<Task[]>('/tasks', { params: filters }),
  
  getOne: (id: string) => api.get<Task>(`/tasks/${id}`),
  
  update: (id: string, data: UpdateTaskData) => api.patch<Task>(`/tasks/${id}`, data),
  
  complete: (id: string, timeSpentMin?: number) => 
    api.post<Task>(`/tasks/${id}/complete`, { timeSpentMin }),
  
  delete: (id: string) => api.delete(`/tasks/${id}`),
  
  getStats: () => api.get<TaskStats>('/tasks/stats'),
}

// Stats Types
export interface StatsOverview {
  user: {
    level: number
    xp: number
    totalXp: number
    xpForNextLevel: number
    levelProgress: number
    coins: number
  }
  tasks: {
    total: number
    completed: number
    pending: number
    inProgress: number
    completionRate: number
  }
  points: {
    total: number
    byCategory: Array<{
      category: string
      icon?: string
      color?: string
      count: number
      points: number
    }>
  }
  streaks: {
    current: number
    longest: number
  }
  attributes: Array<{
    name: string
    value: number
    percentage: number
  }>
  activity: {
    last30Days: Record<string, { tasks: number; points: number }>
    memberSince: string
    totalTasksCompleted: number
  }
}

export interface PointsHistoryEntry {
  id: string
  xpGained: number
  coinsGained: number
  source: string
  sourceId?: string
  streakMultiplier: number
  speedBonus: number
  categoryBonus: number
  strengthGained: number
  intelligenceGained: number
  dexterityGained: number
  vitalityGained: number
  luckGained: number
  charismaGained: number
  wisdomGained: number
  levelBefore: number
  levelAfter: number
  description?: string
  createdAt: string
}

export interface TaskCompletionResult {
  task: Task
  rewards: {
    xpGained: number
    coinsGained: number
    leveledUp: boolean
    newLevel: number
    currentStreak: number
    streakMultiplier: number
    bonuses: {
      speed: number
      category: number
    }
    attributes: {
      strength: number
      intelligence: number
      dexterity: number
      vitality: number
      luck: number
      charisma: number
      wisdom: number
    }
    achievements?: UnlockedAchievement[]
  }
}

export interface UnlockedAchievement {
  key: string
  title: string
  description: string
  icon: string
  rarity: string
  rewardXp: number
  rewardCoins: number
  rewardTitle: string | null
}

export interface Achievement {
  id: string
  key: string
  title: string
  description: string
  icon: string
  category: 'PROGRESS' | 'TASKS' | 'STREAKS' | 'SPECIAL' | 'SOCIAL' | 'SECRET'
  rarity: 'COMMON' | 'RARE' | 'EPIC' | 'LEGENDARY'
  isSecret: boolean
  tier: number
  conditionValue: number
  rewardXp: number
  rewardCoins: number
  rewardTitle: string | null
  progress: number
  isCompleted: boolean
  completedAt: string | null
  isFavorite: boolean
}

export interface AchievementStats {
  total: number
  unlocked: number
  percentage: number
  byCategory: Record<string, { total: number; unlocked: number }>
}

export interface LeaderboardEntry {
  rank: number
  id: string
  username: string
  displayName?: string
  avatar?: string
  level: number
  totalXp: number
  totalTasksCompleted: number
  currentStreak: number
}

// Stats API
export const statsApi = {
  getOverview: () => api.get<StatsOverview>('/stats/overview'),
  getPointsHistory: (limit?: number) =>
    api.get<PointsHistoryEntry[]>('/stats/points-history', { params: { limit } }),
  getLeaderboard: (limit?: number) =>
    api.get<LeaderboardEntry[]>('/stats/leaderboard', { params: { limit } }),
}

// Achievements API
export const achievementsApi = {
  getAll: () => api.get<Achievement[]>('/achievements'),
  getStats: () => api.get<AchievementStats>('/achievements/stats'),
  toggleFavorite: (key: string) => api.patch(`/achievements/${key}/favorite`),
}
