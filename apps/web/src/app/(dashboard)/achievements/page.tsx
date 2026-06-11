'use client'

import { useEffect, useState } from 'react'
import { achievementsApi, Achievement, AchievementStats } from '@/lib/api'

const RARITY_COLORS: Record<string, { bg: string; border: string; text: string; glow: string }> = {
  COMMON: { bg: 'bg-zinc-800/60', border: 'border-zinc-600', text: 'text-zinc-300', glow: '' },
  RARE: { bg: 'bg-blue-900/40', border: 'border-blue-500', text: 'text-blue-400', glow: 'shadow-blue-500/20 shadow-lg' },
  EPIC: { bg: 'bg-purple-900/40', border: 'border-purple-500', text: 'text-purple-400', glow: 'shadow-purple-500/20 shadow-lg' },
  LEGENDARY: { bg: 'bg-amber-900/40', border: 'border-amber-500', text: 'text-amber-400', glow: 'shadow-amber-500/30 shadow-xl' },
}

const RARITY_LABELS: Record<string, string> = {
  COMMON: 'Común',
  RARE: 'Raro',
  EPIC: 'Épico',
  LEGENDARY: 'Legendario',
}

const CATEGORY_INFO: Record<string, { label: string; icon: string }> = {
  PROGRESS: { label: 'Progreso', icon: '📈' },
  TASKS: { label: 'Tareas', icon: '✅' },
  STREAKS: { label: 'Rachas', icon: '🔥' },
  SPECIAL: { label: 'Especiales', icon: '⭐' },
  SOCIAL: { label: 'Social', icon: '👥' },
  SECRET: { label: 'Secretos', icon: '🔒' },
}

type FilterCategory = 'ALL' | 'PROGRESS' | 'TASKS' | 'STREAKS' | 'SPECIAL' | 'SOCIAL' | 'SECRET'
type FilterStatus = 'ALL' | 'UNLOCKED' | 'LOCKED'

export default function AchievementsPage() {
  const [achievements, setAchievements] = useState<Achievement[]>([])
  const [stats, setStats] = useState<AchievementStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [categoryFilter, setCategoryFilter] = useState<FilterCategory>('ALL')
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('ALL')

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const [achRes, statsRes] = await Promise.all([
        achievementsApi.getAll(),
        achievementsApi.getStats(),
      ])
      setAchievements(achRes.data)
      setStats(statsRes.data)
    } catch (err) {
      console.error('Failed to load achievements', err)
    } finally {
      setLoading(false)
    }
  }

  const handleToggleFavorite = async (key: string) => {
    try {
      await achievementsApi.toggleFavorite(key)
      setAchievements((prev) =>
        prev.map((a) => (a.key === key ? { ...a, isFavorite: !a.isFavorite } : a)),
      )
    } catch (err) {
      console.error('Failed to toggle favorite', err)
    }
  }

  const filtered = achievements.filter((a) => {
    if (categoryFilter !== 'ALL' && a.category !== categoryFilter) return false
    if (statusFilter === 'UNLOCKED' && !a.isCompleted) return false
    if (statusFilter === 'LOCKED' && a.isCompleted) return false
    return true
  })

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">🏆 Logros</h1>
        <p className="text-zinc-400 mt-1">Desbloquea logros completando tareas y alcanzando metas</p>
      </div>

      {/* Stats overview */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-zinc-800/50 border border-zinc-700 rounded-xl p-4 text-center">
            <div className="text-3xl font-bold text-white">{stats.unlocked}</div>
            <div className="text-sm text-zinc-400">Desbloqueados</div>
          </div>
          <div className="bg-zinc-800/50 border border-zinc-700 rounded-xl p-4 text-center">
            <div className="text-3xl font-bold text-white">{stats.total}</div>
            <div className="text-sm text-zinc-400">Total</div>
          </div>
          <div className="bg-zinc-800/50 border border-zinc-700 rounded-xl p-4 text-center">
            <div className="text-3xl font-bold text-emerald-400">{stats.percentage}%</div>
            <div className="text-sm text-zinc-400">Completado</div>
          </div>
          <div className="bg-zinc-800/50 border border-zinc-700 rounded-xl p-4">
            <div className="w-full bg-zinc-700 rounded-full h-3 mt-2">
              <div
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all"
                style={{ width: `${stats.percentage}%` }}
              />
            </div>
            <div className="text-xs text-zinc-400 mt-2 text-center">
              {stats.unlocked}/{stats.total}
            </div>
          </div>
        </div>
      )}

      {/* Category progress */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {Object.entries(stats.byCategory).map(([cat, data]) => {
            const info = CATEGORY_INFO[cat] || { label: cat, icon: '📋' }
            const pct = data.total > 0 ? Math.round((data.unlocked / data.total) * 100) : 0
            return (
              <button
                key={cat}
                onClick={() => setCategoryFilter(categoryFilter === cat ? 'ALL' : cat as FilterCategory)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  categoryFilter === cat
                    ? 'bg-blue-900/40 border-blue-500'
                    : 'bg-zinc-800/50 border-zinc-700 hover:border-zinc-500'
                }`}
              >
                <div className="text-lg">{info.icon}</div>
                <div className="text-sm font-medium text-white mt-1">{info.label}</div>
                <div className="text-xs text-zinc-400">
                  {data.unlocked}/{data.total} ({pct}%)
                </div>
              </button>
            )
          })}
        </div>
      )}

      {/* Filters */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-sm text-zinc-400 mr-2">Filtrar:</span>
        {(['ALL', 'UNLOCKED', 'LOCKED'] as FilterStatus[]).map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              statusFilter === s
                ? 'bg-blue-600 text-white'
                : 'bg-zinc-800 text-zinc-400 hover:text-white'
            }`}
          >
            {s === 'ALL' ? 'Todos' : s === 'UNLOCKED' ? '✅ Desbloqueados' : '🔒 Bloqueados'}
          </button>
        ))}
        {categoryFilter !== 'ALL' && (
          <button
            onClick={() => setCategoryFilter('ALL')}
            className="px-3 py-1.5 rounded-lg text-sm bg-zinc-800 text-zinc-400 hover:text-white ml-2"
          >
            ✕ {CATEGORY_INFO[categoryFilter]?.label}
          </button>
        )}
      </div>

      {/* Achievements grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((achievement) => (
          <AchievementCard
            key={achievement.key}
            achievement={achievement}
            onToggleFavorite={handleToggleFavorite}
          />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full text-center py-12 text-zinc-500">
            No se encontraron logros con estos filtros
          </div>
        )}
      </div>
    </div>
  )
}

function AchievementCard({
  achievement,
  onToggleFavorite,
}: {
  achievement: Achievement
  onToggleFavorite: (key: string) => void
}) {
  const rarity = RARITY_COLORS[achievement.rarity] || RARITY_COLORS.COMMON
  const progress = achievement.conditionValue > 0
    ? Math.min(100, Math.round((achievement.progress / achievement.conditionValue) * 100))
    : 0

  return (
    <div
      className={`relative rounded-xl border p-4 transition-all ${
        achievement.isCompleted
          ? `${rarity.bg} ${rarity.border} ${rarity.glow}`
          : 'bg-zinc-900/60 border-zinc-700/50 opacity-75'
      }`}
    >
      {/* Favorite button */}
      <button
        onClick={() => onToggleFavorite(achievement.key)}
        className="absolute top-3 right-3 text-lg hover:scale-110 transition-transform"
        title={achievement.isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
      >
        {achievement.isFavorite ? '⭐' : '☆'}
      </button>

      {/* Icon and title */}
      <div className="flex items-start gap-3">
        <div
          className={`text-3xl ${
            achievement.isCompleted ? '' : 'grayscale opacity-50'
          }`}
        >
          {achievement.icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className={`font-bold ${achievement.isCompleted ? 'text-white' : 'text-zinc-500'}`}>
            {achievement.title}
          </h3>
          <p className="text-xs text-zinc-400 mt-0.5">{achievement.description}</p>
        </div>
      </div>

      {/* Rarity badge */}
      <div className="flex items-center gap-2 mt-3">
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${rarity.border} ${rarity.text}`}>
          {RARITY_LABELS[achievement.rarity]}
        </span>
        {achievement.tier > 1 && (
          <span className="text-xs text-zinc-400">
            {'★'.repeat(achievement.tier)}
          </span>
        )}
        {achievement.isSecret && !achievement.isCompleted && (
          <span className="text-xs text-zinc-500">🔒 Secreto</span>
        )}
      </div>

      {/* Progress bar */}
      {!achievement.isCompleted && (
        <div className="mt-3">
          <div className="flex justify-between text-xs text-zinc-500 mb-1">
            <span>Progreso</span>
            <span>{achievement.progress}/{achievement.conditionValue}</span>
          </div>
          <div className="w-full bg-zinc-700 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Completed date */}
      {achievement.isCompleted && achievement.completedAt && (
        <div className="mt-3 text-xs text-zinc-500">
          ✅ Desbloqueado el {new Date(achievement.completedAt).toLocaleDateString('es-ES')}
        </div>
      )}

      {/* Rewards */}
      <div className="flex items-center gap-3 mt-3 text-xs text-zinc-400">
        {achievement.rewardXp > 0 && (
          <span className="flex items-center gap-1">✨ {achievement.rewardXp} XP</span>
        )}
        {achievement.rewardCoins > 0 && (
          <span className="flex items-center gap-1">🪙 {achievement.rewardCoins}</span>
        )}
        {achievement.rewardTitle && (
          <span className="flex items-center gap-1">🏅 {achievement.rewardTitle}</span>
        )}
      </div>
    </div>
  )
}
