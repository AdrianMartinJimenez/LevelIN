'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { taskApi, type Task, type TaskStats } from '@/lib/api'

interface User {
  id: string
  username: string
  email: string
  level: number
  xp: number
  strength?: number
  intelligence?: number
  dexterity?: number
  vitality?: number
  luck?: number
  currentStreak?: number
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null)
  const [taskStats, setTaskStats] = useState<TaskStats | null>(null)
  const [todayTasks, setTodayTasks] = useState<Task[]>([])

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }
    loadTaskData()
  }, [])

  const loadTaskData = async () => {
    try {
      const [statsResponse, tasksResponse] = await Promise.all([
        taskApi.getStats(),
        taskApi.getAll({ status: 'PENDING' })
      ])
      setTaskStats(statsResponse.data)
      setTodayTasks(tasksResponse.data.slice(0, 5)) // Show first 5 pending tasks
    } catch (error) {
      console.error('Error loading task data:', error)
    }
  }

  const handleCompleteTask = async (taskId: string) => {
    try {
      await taskApi.complete(taskId)
      await loadTaskData()
      // Reload user data to update XP
      const userData = localStorage.getItem('user')
      if (userData) {
        const user = JSON.parse(userData)
        // In a real app, we'd fetch updated user data from the API
        setUser(user)
      }
    } catch (error) {
      console.error('Error completing task:', error)
    }
  }

  if (!user) {
    return null
  }

  const xpToNextLevel = user.level * 100
  const xpProgress = (user.xp / xpToNextLevel) * 100

  const stats = [
    { name: 'Fuerza', value: user.strength || 10, icon: '💪' },
    { name: 'Inteligencia', value: user.intelligence || 10, icon: '🧠' },
    { name: 'Destreza', value: user.dexterity || 10, icon: '⚡' },
    { name: 'Vitalidad', value: user.vitality || 10, icon: '❤️' },
    { name: 'Suerte', value: user.luck || 10, icon: '🍀' },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold mb-2">
          ¡Bienvenido, {user.username}!
        </h1>
        <p className="text-muted-foreground">
          Convierte tu vida en un juego épico. Completa tareas, sube de nivel y desbloquea logros.
        </p>
      </div>

      {/* Level Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Nivel {user.level}</span>
            <span className="text-sm font-normal text-muted-foreground">
              {user.xp} / {xpToNextLevel} XP
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative w-full h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className="absolute h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-300"
              style={{ width: `${xpProgress}%` }}
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Stats Card */}
        <Card>
          <CardHeader>
            <CardTitle>Atributos</CardTitle>
            <CardDescription>
              Mejora tus estadísticas completando tareas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats.map((stat) => (
                <div key={stat.name} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{stat.icon}</span>
                    <span className="font-medium">{stat.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
                        style={{ width: `${(stat.value / 100) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-bold w-8 text-right">{stat.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">
                    {taskStats?.completed || 0}
                  </div>
                  <div className="text-sm text-muted-foreground">Tareas Completadas</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">
                    {user?.currentStreak || 0}
                  </div>
                  <div className="text-sm text-muted-foreground">Días de Racha</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">
                    {taskStats?.pending || 0}
                  </div>
                  <div className="text-sm text-muted-foreground">Tareas Pendientes</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">
                    {taskStats?.totalPointsEarned || 0}
                  </div>
                  <div className="text-sm text-muted-foreground">Puntos Ganados</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Today's Tasks */}
      <Card>
        <CardHeader>
          <CardTitle>Tareas Pendientes</CardTitle>
          <CardDescription>
            Completa estas tareas para ganar experiencia y subir de nivel
          </CardDescription>
        </CardHeader>
        <CardContent>
          {todayTasks.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>No tienes tareas pendientes</p>
              <Button className="mt-4" onClick={() => window.location.href = '/tasks'}>
                Crear Nueva Tarea
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {todayTasks.map((task) => (
                <div
                  key={task.id}
                  className={`flex items-center justify-between p-4 rounded-lg border ${
                    task.status === 'COMPLETED'
                      ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
                      : 'bg-white dark:bg-gray-800'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        task.status === 'COMPLETED'
                          ? 'bg-green-500 border-green-500'
                          : 'border-gray-300 dark:border-gray-600'
                      }`}
                    >
                      {task.status === 'COMPLETED' && (
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <div>
                      <p className={`font-medium ${task.status === 'COMPLETED' ? 'line-through text-muted-foreground' : ''}`}>
                        {task.title}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        +{task.basePoints} XP
                        {task.difficulty && ` • ${task.difficulty}`}
                      </p>
                    </div>
                  </div>
                  {task.status !== 'COMPLETED' && (
                    <Button size="sm" onClick={() => handleCompleteTask(task.id)}>
                      Completar
                    </Button>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
