'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { taskApi, type Task, type TaskCompletionResult } from '@/lib/api'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { LevelUpModal } from '@/components/ui/level-up-modal'
import { showToast, showAchievement } from '@/components/ui/toast'
import { CategoryBadge } from '@/components/ui/category-icons'

export default function TasksPage() {
  const router = useRouter()
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'IN_PROGRESS' | 'COMPLETED'>('ALL')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [rewardModal, setRewardModal] = useState<TaskCompletionResult['rewards'] | null>(null)

  useEffect(() => {
    loadTasks()
  }, [filter])

  const loadTasks = async () => {
    try {
      setLoading(true)
      const filterParam = filter === 'ALL' ? undefined : filter
      const response = await taskApi.getAll({ status: filterParam })
      setTasks(response.data)
    } catch (error) {
      console.error('Error loading tasks:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCompleteTask = async (taskId: string) => {
    try {
      const response = await taskApi.complete(taskId)
      const result = response.data as any as TaskCompletionResult
      
      // Show achievements if any were unlocked
      if (result.rewards?.achievements) {
        result.rewards.achievements.forEach((achievement: any) => {
          showAchievement(achievement)
        })
      }
      
      // Show level up if applicable
      if (result.rewards?.leveledUp) {
        showToast({
          title: '🎉 ¡Subiste de Nivel!',
          description: `¡Nivel ${result.rewards.newLevel} alcanzado! +${result.rewards.xpGained} XP`,
          type: 'success',
          duration: 5000,
        })
      } else {
        // Show regular completion toast
        showToast({
          title: '✅ Tarea Completada',
          description: `+${result.rewards.xpGained} XP, +${result.rewards.coinsGained} monedas`,
          type: 'success',
        })
      }
      
      if (result.rewards) {
        setRewardModal(result.rewards)
      }
      await loadTasks()
    } catch (error) {
      console.error('Error completing task:', error)
      showToast({
        title: '❌ Error',
        description: 'No se pudo completar la tarea. Intenta de nuevo.',
        type: 'error',
      })
    }
  }

  const handleDeleteTask = async (taskId: string) => {
    if (!confirm('¿Estás seguro de eliminar esta tarea?')) return
    
    try {
      await taskApi.delete(taskId)
      await loadTasks()
    } catch (error) {
      console.error('Error deleting task:', error)
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'EASY': return 'text-green-600 bg-green-100'
      case 'MEDIUM': return 'text-yellow-600 bg-yellow-100'
      case 'HARD': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING': return 'text-gray-600 bg-gray-100'
      case 'IN_PROGRESS': return 'text-blue-600 bg-blue-100'
      case 'COMPLETED': return 'text-green-600 bg-green-100'
      case 'ARCHIVED': return 'text-gray-400 bg-gray-50'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Mis Tareas</h1>
        <Button onClick={() => setShowCreateModal(true)}>
          + Nueva Tarea
        </Button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6">
        {['ALL', 'PENDING', 'IN_PROGRESS', 'COMPLETED'].map((status) => (
          <Button
            key={status}
            variant={filter === status ? 'default' : 'outline'}
            onClick={() => setFilter(status as any)}
            size="sm"
          >
            {status === 'ALL' ? 'Todas' : status.replace('_', ' ')}
          </Button>
        ))}
      </div>

      {/* Task List */}
      {loading ? (
        <div className="text-center py-12">Cargando tareas...</div>
      ) : tasks.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-gray-500 mb-4">No tienes tareas aún</p>
          <Button onClick={() => setShowCreateModal(true)}>
            Crear tu primera tarea
          </Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {tasks.map((task) => (
            <Card key={task.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <h3 className="text-xl font-semibold">{task.title}</h3>
                    {task.category && <CategoryBadge name={task.category.name} size="sm" />}
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(task.difficulty)}`}>
                      {task.difficulty}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                      {task.status}
                    </span>
                  </div>
                  
                  {task.description && (
                    <p className="text-gray-600 mb-3">{task.description}</p>
                  )}

                  <div className="flex gap-4 text-sm text-gray-500">
                    <span>⭐ {task.basePoints} puntos</span>
                    {task.bonusStrength && task.bonusStrength > 0 && (
                      <span>💪 +{task.bonusStrength} Fuerza</span>
                    )}
                    {task.bonusIntelligence && task.bonusIntelligence > 0 && (
                      <span>🧠 +{task.bonusIntelligence} Inteligencia</span>
                    )}
                    {task.bonusDexterity && task.bonusDexterity > 0 && (
                      <span>🎯 +{task.bonusDexterity} Destreza</span>
                    )}
                    {task.bonusVitality && task.bonusVitality > 0 && (
                      <span>❤️ +{task.bonusVitality} Vitalidad</span>
                    )}
                    {task.dueDate && (
                      <span>📅 {new Date(task.dueDate).toLocaleDateString()}</span>
                    )}
                  </div>

                  {task.tags && task.tags.length > 0 && (
                    <div className="flex gap-2 mt-3">
                      {task.tags.map((tag, idx) => (
                        <span key={idx} className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex gap-2 ml-4">
                  {task.status !== 'COMPLETED' && (
                    <Button
                      onClick={() => handleCompleteTask(task.id)}
                      variant="default"
                      size="sm"
                    >
                      ✓ Completar
                    </Button>
                  )}
                  <Button
                    onClick={() => handleDeleteTask(task.id)}
                    variant="outline"
                    size="sm"
                  >
                    🗑️
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Create Task Modal - Simple version for now */}
      {showCreateModal && (
        <TaskCreateModal
          onClose={() => setShowCreateModal(false)}
          onSuccess={() => {
            setShowCreateModal(false)
            loadTasks()
          }}
        />
      )}

      {/* Reward / Level Up Modal */}
      <LevelUpModal
        isOpen={!!rewardModal}
        onClose={() => setRewardModal(null)}
        rewards={rewardModal || {
          xpGained: 0, coinsGained: 0, leveledUp: false, newLevel: 0,
          currentStreak: 0, streakMultiplier: 1,
          bonuses: { speed: 0, category: 0 },
          attributes: {},
        }}
      />
    </div>
  )
}

function TaskCreateModal({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [difficulty, setDifficulty] = useState<'EASY' | 'MEDIUM' | 'HARD'>('MEDIUM')
  const [creating, setCreating] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      setCreating(true)
      await taskApi.create({ title, description, difficulty })
      onSuccess()
    } catch (error) {
      console.error('Error creating task:', error)
      alert('Error al crear la tarea')
    } finally {
      setCreating(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={onClose}>
      <Card className="p-6 max-w-md w-full mx-4" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-2xl font-bold mb-4">Nueva Tarea</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Título *</label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Nombre de la tarea"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Descripción</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe la tarea..."
              className="w-full p-2 border rounded-md"
              rows={3}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Dificultad</label>
            <div className="flex gap-2">
              {(['EASY', 'MEDIUM', 'HARD'] as const).map((diff) => (
                <Button
                  key={diff}
                  type="button"
                  variant={difficulty === diff ? 'default' : 'outline'}
                  onClick={() => setDifficulty(diff)}
                  size="sm"
                >
                  {diff === 'EASY' ? '👶 Fácil (25 pts)' : diff === 'MEDIUM' ? '⚡ Media (50 pts)' : '🔥 Difícil (100 pts)'}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" disabled={creating} className="flex-1">
              {creating ? 'Creando...' : 'Crear Tarea'}
            </Button>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
