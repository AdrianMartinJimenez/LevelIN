'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { statsApi, type StatsOverview, type PointsHistoryEntry, type LeaderboardEntry } from '@/lib/api'

export default function StatsPage() {
  const [overview, setOverview] = useState<StatsOverview | null>(null)
  const [history, setHistory] = useState<PointsHistoryEntry[]>([])
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [activeTab, setActiveTab] = useState<'overview' | 'history' | 'leaderboard'>('overview')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setLoading(true)
      const [overviewRes, historyRes, leaderboardRes] = await Promise.all([
        statsApi.getOverview(),
        statsApi.getPointsHistory(20),
        statsApi.getLeaderboard(10),
      ])
      setOverview(overviewRes.data)
      setHistory(historyRes.data)
      setLeaderboard(leaderboardRes.data)
    } catch (error) {
      console.error('Error loading stats:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6 max-w-6xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Estadísticas y Progreso</h1>
        <p className="text-muted-foreground">Tu rendimiento y evolución en detalle</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 border-b pb-2">
        {([
          { key: 'overview', label: '📊 Resumen' },
          { key: 'history', label: '📜 Historial' },
          { key: 'leaderboard', label: '🏆 Clasificación' },
        ] as const).map((tab) => (
          <Button
            key={tab.key}
            variant={activeTab === tab.key ? 'default' : 'ghost'}
            onClick={() => setActiveTab(tab.key)}
            size="sm"
          >
            {tab.label}
          </Button>
        ))}
      </div>

      {activeTab === 'overview' && overview && <OverviewTab overview={overview} />}
      {activeTab === 'history' && <HistoryTab history={history} />}
      {activeTab === 'leaderboard' && <LeaderboardTab leaderboard={leaderboard} />}
    </div>
  )
}

// === OVERVIEW TAB ===
function OverviewTab({ overview }: { overview: StatsOverview }) {
  const attributeIcons: Record<string, string> = {
    strength: '💪',
    intelligence: '🧠',
    dexterity: '⚡',
    vitality: '❤️',
    luck: '🍀',
    charisma: '✨',
    wisdom: '📖',
  }

  const attributeNames: Record<string, string> = {
    strength: 'Fuerza',
    intelligence: 'Inteligencia',
    dexterity: 'Destreza',
    vitality: 'Vitalidad',
    luck: 'Suerte',
    charisma: 'Carisma',
    wisdom: 'Sabiduría',
  }

  return (
    <div className="space-y-6">
      {/* Level Progress Card */}
      <Card className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border-purple-200">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-5xl font-black text-primary">{overview.user.level}</div>
              <div className="text-sm text-muted-foreground mt-1">Nivel Actual</div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">{overview.user.totalXp.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">XP Total</div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-yellow-600">🪙 {overview.user.coins}</div>
              <div className="text-sm text-muted-foreground">Monedas</div>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Progreso al nivel {overview.user.level + 1}</span>
              <span>{overview.user.xp} / {overview.user.xpForNextLevel} XP ({Math.round(overview.user.levelProgress)}%)</span>
            </div>
            <div className="relative w-full h-5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className="absolute h-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 transition-all duration-1000 ease-out rounded-full"
                style={{ width: `${overview.user.levelProgress}%` }}
              />
              <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white drop-shadow">
                {Math.round(overview.user.levelProgress)}%
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6 text-center">
            <div className="text-3xl font-bold text-green-600">{overview.tasks.completed}</div>
            <div className="text-sm text-muted-foreground">Completadas</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <div className="text-3xl font-bold text-yellow-600">{overview.tasks.pending}</div>
            <div className="text-sm text-muted-foreground">Pendientes</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <div className="text-3xl font-bold text-orange-600">🔥 {overview.streaks.current}</div>
            <div className="text-sm text-muted-foreground">Racha Actual</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <div className="text-3xl font-bold text-purple-600">{overview.points.total.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground">Puntos Totales</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Attributes Radar */}
        <Card>
          <CardHeader>
            <CardTitle>Atributos del Avatar</CardTitle>
            <CardDescription>Tu distribución de habilidades</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {overview.attributes.map((attr) => {
                const maxAttr = Math.max(...overview.attributes.map(a => a.value), 1)
                const barWidth = (attr.value / maxAttr) * 100

                return (
                  <div key={attr.name} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2">
                        <span className="text-lg">{attributeIcons[attr.name] || '🔹'}</span>
                        <span className="font-medium">{attributeNames[attr.name] || attr.name}</span>
                      </span>
                      <span className="font-bold text-primary">{attr.value}</span>
                    </div>
                    <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-700"
                        style={{ width: `${barWidth}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Points by Category */}
        <Card>
          <CardHeader>
            <CardTitle>Puntos por Categoría</CardTitle>
            <CardDescription>Distribución de tu actividad</CardDescription>
          </CardHeader>
          <CardContent>
            {overview.points.byCategory.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">
                Aún no has completado tareas con categorías
              </p>
            ) : (
              <div className="space-y-3">
                {overview.points.byCategory.map((cat, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-accent/50">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{cat.icon || '📁'}</span>
                      <div>
                        <p className="font-medium">{cat.category}</p>
                        <p className="text-xs text-muted-foreground">{cat.count} tareas</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-primary">{cat.points.toLocaleString()}</span>
                      <span className="text-xs text-muted-foreground ml-1">pts</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Activity Timeline - Last 30 days */}
      <Card>
        <CardHeader>
          <CardTitle>Actividad - Últimos 30 días</CardTitle>
          <CardDescription>
            Tu progreso diario · Racha más larga: {overview.streaks.longest} días
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ActivityGrid activity={overview.activity.last30Days} />
        </CardContent>
      </Card>

      {/* Completion Rate */}
      <Card>
        <CardHeader>
          <CardTitle>Resumen General</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-black text-primary">{overview.tasks.total}</div>
              <div className="text-sm text-muted-foreground mt-1">Total Tareas</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-green-600">
                {Math.round(overview.tasks.completionRate)}%
              </div>
              <div className="text-sm text-muted-foreground mt-1">Tasa Completado</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-orange-600">
                {overview.streaks.longest}
              </div>
              <div className="text-sm text-muted-foreground mt-1">Mejor Racha</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-blue-600">
                {overview.activity.totalTasksCompleted}
              </div>
              <div className="text-sm text-muted-foreground mt-1">Total Completadas</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Activity Grid (GitHub-style)
function ActivityGrid({ activity }: { activity: Record<string, { tasks: number; points: number }> }) {
  const days: string[] = []
  const today = new Date()
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(d.getDate() - i)
    days.push(d.toISOString().split('T')[0])
  }

  const maxTasks = Math.max(...days.map(d => activity[d]?.tasks || 0), 1)

  return (
    <div className="flex flex-wrap gap-1">
      {days.map((day) => {
        const data = activity[day]
        const tasks = data?.tasks || 0
        const intensity = tasks / maxTasks

        let bgColor = 'bg-gray-100 dark:bg-gray-800'
        if (tasks > 0) {
          if (intensity <= 0.25) bgColor = 'bg-green-200 dark:bg-green-900'
          else if (intensity <= 0.5) bgColor = 'bg-green-400 dark:bg-green-700'
          else if (intensity <= 0.75) bgColor = 'bg-green-500 dark:bg-green-600'
          else bgColor = 'bg-green-600 dark:bg-green-500'
        }

        const dateLabel = new Date(day).toLocaleDateString('es', { day: 'numeric', month: 'short' })

        return (
          <div
            key={day}
            className={`w-8 h-8 rounded ${bgColor} flex items-center justify-center cursor-default transition-transform hover:scale-125`}
            title={`${dateLabel}: ${tasks} tareas, ${data?.points || 0} pts`}
          >
            {tasks > 0 && <span className="text-[10px] font-bold text-white">{tasks}</span>}
          </div>
        )
      })}
    </div>
  )
}

// === HISTORY TAB ===
function HistoryTab({ history }: { history: PointsHistoryEntry[] }) {
  const sourceLabels: Record<string, string> = {
    TASK_COMPLETION: '✅ Tarea Completada',
    GOAL_COMPLETION: '🎯 Objetivo Logrado',
    ACHIEVEMENT: '🏆 Logro Desbloqueado',
    BONUS: '🎁 Bonificación',
    PURCHASE: '🛒 Compra',
  }

  return (
    <div className="space-y-4">
      {history.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">No hay historial de puntos todavía</p>
          <p className="text-sm text-muted-foreground mt-2">Completa tareas para empezar a ganar puntos</p>
        </Card>
      ) : (
        history.map((entry) => (
          <Card key={entry.id} className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium">
                    {sourceLabels[entry.source] || entry.source}
                  </span>
                  {entry.levelBefore !== entry.levelAfter && (
                    <span className="px-2 py-0.5 bg-yellow-100 text-yellow-800 rounded-full text-xs font-bold animate-pulse">
                      🆙 LEVEL UP! {entry.levelBefore} → {entry.levelAfter}
                    </span>
                  )}
                </div>
                {entry.description && (
                  <p className="text-sm text-muted-foreground">{entry.description}</p>
                )}
                <div className="flex gap-3 mt-2 text-xs text-muted-foreground">
                  {entry.streakMultiplier > 1 && (
                    <span className="text-orange-600">🔥 x{entry.streakMultiplier}</span>
                  )}
                  {entry.speedBonus > 0 && (
                    <span className="text-blue-600">⚡ +{entry.speedBonus} speed</span>
                  )}
                  {entry.categoryBonus > 0 && (
                    <span className="text-purple-600">📂 +{entry.categoryBonus} cat</span>
                  )}
                </div>
                {/* Attribute gains */}
                <div className="flex gap-2 mt-1 text-xs">
                  {entry.strengthGained > 0 && <span>💪+{entry.strengthGained}</span>}
                  {entry.intelligenceGained > 0 && <span>🧠+{entry.intelligenceGained}</span>}
                  {entry.dexterityGained > 0 && <span>⚡+{entry.dexterityGained}</span>}
                  {entry.vitalityGained > 0 && <span>❤️+{entry.vitalityGained}</span>}
                  {entry.luckGained > 0 && <span>🍀+{entry.luckGained}</span>}
                  {entry.charismaGained > 0 && <span>✨+{entry.charismaGained}</span>}
                  {entry.wisdomGained > 0 && <span>📖+{entry.wisdomGained}</span>}
                </div>
              </div>
              <div className="text-right ml-4">
                <div className="text-xl font-bold text-green-600">+{entry.xpGained} XP</div>
                {entry.coinsGained > 0 && (
                  <div className="text-sm text-yellow-600">🪙 +{entry.coinsGained}</div>
                )}
                <div className="text-xs text-muted-foreground mt-1">
                  {new Date(entry.createdAt).toLocaleDateString('es', {
                    day: 'numeric',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </div>
              </div>
            </div>
          </Card>
        ))
      )}
    </div>
  )
}

// === LEADERBOARD TAB ===
function LeaderboardTab({ leaderboard }: { leaderboard: LeaderboardEntry[] }) {
  const getMedalEmoji = (rank: number) => {
    if (rank === 1) return '🥇'
    if (rank === 2) return '🥈'
    if (rank === 3) return '🥉'
    return `#${rank}`
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>🏆 Clasificación Global</CardTitle>
          <CardDescription>Los mejores jugadores por XP total</CardDescription>
        </CardHeader>
        <CardContent>
          {leaderboard.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">No hay datos de clasificación</p>
          ) : (
            <div className="space-y-3">
              {leaderboard.map((user) => (
                <div
                  key={user.id}
                  className={`flex items-center justify-between p-4 rounded-lg border transition-colors ${
                    user.rank <= 3
                      ? 'bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 border-yellow-200'
                      : 'hover:bg-accent/50'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-2xl font-bold w-10 text-center">
                      {getMedalEmoji(user.rank)}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold">
                      {(user.displayName || user.username || '?')[0].toUpperCase()}
                    </div>
                    <div>
                      <p className="font-semibold">{user.displayName || user.username}</p>
                      <p className="text-xs text-muted-foreground">
                        @{user.username} · Nivel {user.level}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-primary">{user.totalXp.toLocaleString()} XP</div>
                    <div className="text-xs text-muted-foreground">
                      {user.totalTasksCompleted} tareas · 🔥 {user.currentStreak}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
