'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import api from '@/lib/api'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

interface PublicProfile {
  username: string
  displayName: string
  avatar?: string
  level: number
  bio?: string
  role: string
  createdAt: string
  xp?: number
  totalXp?: number
  strength?: number
  intelligence?: number
  dexterity?: number
  vitality?: number
  luck?: number
  charisma?: number
  totalTasksCompleted?: number
  currentStreak?: number
  longestStreak?: number
  lastActive?: string
}

export default function ProfilePage() {
  const params = useParams()
  const username = params?.username as string
  const [profile, setProfile] = useState<PublicProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get(`/users/profile/${username}`)
        setProfile(response.data)
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to load profile')
      } finally {
        setLoading(false)
      }
    }

    if (username) {
      fetchProfile()
    }
  }, [username])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (error || !profile) {
    return (
      <div className="flex items-center justify-center px-4 py-12">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Perfil no encontrado</CardTitle>
            <CardDescription>{error || 'Este perfil no existe o es privado'}</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/dashboard">
              <Button className="w-full">Volver al Dashboard</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  const xpToNextLevel = profile.level * 100
  const xpProgress = profile.xp ? (profile.xp / xpToNextLevel) * 100 : 0

  const stats = [
    { name: 'Fuerza', value: profile.strength || 0, icon: '💪' },
    { name: 'Inteligencia', value: profile.intelligence || 0, icon: '🧠' },
    { name: 'Destreza', value: profile.dexterity || 0, icon: '⚡' },
    { name: 'Vitalidad', value: profile.vitality || 0, icon: '❤️' },
    { name: 'Suerte', value: profile.luck || 0, icon: '🍀' },
    { name: 'Carisma', value: profile.charisma || 0, icon: '✨' },
  ]

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Profile Header */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="h-24 w-24 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white text-4xl font-bold">
              {profile.displayName?.charAt(0).toUpperCase() || profile.username.charAt(0).toUpperCase()}
            </div>
            
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold">{profile.displayName || profile.username}</h1>
              <p className="text-muted-foreground">@{profile.username}</p>
              {profile.bio && (
                <p className="mt-2 text-sm">{profile.bio}</p>
              )}
              <div className="flex items-center gap-4 mt-3 justify-center md:justify-start">
                <span className="text-sm bg-primary/10 px-3 py-1 rounded-full">
                  Nivel {profile.level}
                </span>
                {profile.role !== 'USER' && (
                  <span className="text-sm bg-purple-500/10 text-purple-600 dark:text-purple-400 px-3 py-1 rounded-full">
                    {profile.role}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* XP Progress */}
          {typeof profile.xp === 'number' && (
            <div className="mt-6">
              <div className="flex items-center justify-between text-sm mb-2">
                <span>Nivel {profile.level}</span>
                <span className="text-muted-foreground">
                  {profile.xp} / {xpToNextLevel} XP
                </span>
              </div>
              <div className="relative w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="absolute h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-300"
                  style={{ width: `${xpProgress}%` }}
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Stats */}
      {typeof profile.strength === 'number' && (
        <Card>
          <CardHeader>
            <CardTitle>Atributos</CardTitle>
            <CardDescription>Estadísticas y habilidades del personaje</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {stats.map((stat) => (
                <div key={stat.name} className="flex flex-col items-center p-4 bg-accent/50 rounded-lg">
                  <span className="text-3xl mb-2">{stat.icon}</span>
                  <span className="text-2xl font-bold">{stat.value}</span>
                  <span className="text-sm text-muted-foreground">{stat.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Activity Stats */}
      {typeof profile.totalTasksCompleted === 'number' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary">{profile.totalTasksCompleted}</div>
                <div className="text-sm text-muted-foreground mt-1">Tareas Completadas</div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary">{profile.currentStreak}</div>
                <div className="text-sm text-muted-foreground mt-1">Racha Actual 🔥</div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary">{profile.longestStreak}</div>
                <div className="text-sm text-muted-foreground mt-1">Mejor Racha</div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Member Since */}
      <Card>
        <CardContent className="pt-6">
          <div className="text-center text-sm text-muted-foreground">
            Miembro desde {new Date(profile.createdAt).toLocaleDateString('es-ES', { 
              month: 'long', 
              year: 'numeric' 
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
