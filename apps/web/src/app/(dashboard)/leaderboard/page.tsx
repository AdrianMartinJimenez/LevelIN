'use client'

import { useState, useEffect } from 'react'
import api from '@/lib/api'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { AvatarDisplay } from '@/components/ui/avatar-editor'

interface LeaderboardEntry {
  userId: string
  username: string
  displayName: string | null
  avatar: string | null
  avatarStyle: any
  level: number
  totalXp: number
  coins: number
  totalTasksCompleted: number
  currentStreak: number
  rank: number
}

export default function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [userRank, setUserRank] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState<'global' | 'streaks' | 'friends'>('global')

  useEffect(() => {
    loadLeaderboard()
    loadUserRank()
  }, [tab])

  const loadLeaderboard = async () => {
    try {
      setLoading(true)
      let endpoint = '/leaderboard/global'
      if (tab === 'streaks') endpoint = '/leaderboard/streaks'
      if (tab === 'friends') endpoint = '/leaderboard/friends'

      const response = await api.get(endpoint)
      setLeaderboard(response.data)
    } catch (error) {
      console.error('Error loading leaderboard:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadUserRank = async () => {
    try {
      const response = await api.get('/leaderboard/rank')
      setUserRank(response.data)
    } catch (error) {
      console.error('Error loading user rank:', error)
    }
  }

  const getRankIcon = (rank: number) => {
    if (rank === 1) return '🥇'
    if (rank === 2) return '🥈'
    if (rank === 3) return '🥉'
    return `#${rank}`
  }

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'from-yellow-400 to-amber-500'
    if (rank === 2) return 'from-gray-300 to-gray-400'
    if (rank === 3) return 'from-orange-400 to-orange-600'
    return 'from-gray-700 to-gray-800'
  }

  if (loading) {
    return (
      <div className="container mx-auto p-6 max-w-6xl">
        <div className="text-center py-12">Cargando clasificación...</div>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">🏆 Clasificación</h1>

        {/* User Rank Card */}
        {userRank && (
          <Card className="p-6 bg-gradient-to-r from-primary/10 to-purple-500/10 border-primary">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold mb-1">Tu Posición Global</h3>
                <div className="text-3xl font-black text-primary">
                  {getRankIcon(userRank.globalRank)}
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-muted-foreground">
                  {userRank.totalUsers.toLocaleString()} jugadores
                </div>
                <div className="text-lg font-bold">
                  Top {userRank.percentile}%
                </div>
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {[
          { id: 'global', label: '🌍 Global' },
          { id: 'streaks', label: '🔥 Rachas' },
          { id: 'friends', label: '👥 Amigos' },
        ].map((t) => (
          <Button
            key={t.id}
            variant={tab === t.id ? 'default' : 'outline'}
            onClick={() => setTab(t.id as any)}
          >
            {t.label}
          </Button>
        ))}
      </div>

      {/* Leaderboard List */}
      <div className="space-y-3">
        {leaderboard.map((entry, index) => (
          <Card
            key={entry.userId}
            className={`p-4 transition-all hover:shadow-lg ${
              index < 3 ? `bg-gradient-to-r ${getRankColor(entry.rank)} text-white` : ''
            }`}
          >
            <div className="flex items-center gap-4">
              {/* Rank */}
              <div className="text-3xl font-black w-16 text-center">
                {getRankIcon(entry.rank)}
              </div>

              {/* Avatar */}
              <div>
                {entry.avatarStyle ? (
                  <AvatarDisplay config={entry.avatarStyle} size="md" />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-2xl">
                    {entry.username.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>

              {/* User Info */}
              <div className="flex-1">
                <div className="font-bold text-lg">
                  {entry.displayName || entry.username}
                </div>
                <div className={`text-sm ${index < 3 ? 'text-white/80' : 'text-muted-foreground'}`}>
                  @{entry.username}
                </div>
              </div>

              {/* Stats */}
              <div className="flex gap-6 text-center">
                <div>
                  <div className="text-2xl font-bold">
                    {entry.level}
                  </div>
                  <div className={`text-xs ${index < 3 ? 'text-white/70' : 'text-muted-foreground'}`}>
                    Nivel
                  </div>
                </div>

                <div>
                  <div className="text-xl font-bold">
                    {entry.totalXp.toLocaleString()}
                  </div>
                  <div className={`text-xs ${index < 3 ? 'text-white/70' : 'text-muted-foreground'}`}>
                    XP Total
                  </div>
                </div>

                {tab === 'global' && (
                  <div>
                    <div className="text-xl font-bold">
                      {entry.totalTasksCompleted}
                    </div>
                    <div className={`text-xs ${index < 3 ? 'text-white/70' : 'text-muted-foreground'}`}>
                      Tareas
                    </div>
                  </div>
                )}

                {tab === 'streaks' && (
                  <div>
                    <div className="text-xl font-bold">
                      🔥 {entry.currentStreak}
                    </div>
                    <div className={`text-xs ${index < 3 ? 'text-white/70' : 'text-muted-foreground'}`}>
                      Días
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {leaderboard.length === 0 && (
        <Card className="p-12 text-center">
          <p className="text-gray-500">
            {tab === 'friends'
              ? 'Añade amigos para verlos aquí'
              : 'No hay datos disponibles'}
          </p>
        </Card>
      )}
    </div>
  )
}
