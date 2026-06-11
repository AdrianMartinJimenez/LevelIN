'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ToastContainer } from '@/components/ui/toast'

interface User {
  id: string
  username: string
  displayName?: string
  email: string
  level: number
  xp: number
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem('accessToken')
    const userData = localStorage.getItem('user')

    if (!token || !userData) {
      router.push('/login')
      return
    }

    try {
      setUser(JSON.parse(userData))
    } catch {
      router.push('/login')
    } finally {
      setIsLoading(false)
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('user')
    document.cookie = 'accessToken=; path=/; max-age=0'
    router.push('/')
  }

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      {/* Toast Notifications */}
      <ToastContainer />
      
      {/* Navigation */}
      <nav className="border-b bg-white/50 dark:bg-gray-800/50 backdrop-blur-lg">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-8">
              <Link href="/dashboard" className="text-2xl font-bold text-primary">
                LevelIN
              </Link>
              
              <div className="hidden md:flex items-center space-x-6">
                <Link
                  href="/dashboard"
                  className="text-sm font-medium hover:text-primary transition-colors"
                >
                  Dashboard
                </Link>
                <Link
                  href="/tasks"
                  className="text-sm font-medium hover:text-primary transition-colors"
                >
                  Tareas
                </Link>
                <Link
                  href="/achievements"
                  className="text-sm font-medium hover:text-primary transition-colors"
                >
                  Logros
                </Link>
                <Link
                  href="/shop"
                  className="text-sm font-medium hover:text-primary transition-colors"
                >
                  🏪 Tienda
                </Link>
                <Link
                  href="/leaderboard"
                  className="text-sm font-medium hover:text-primary transition-colors"
                >
                  🏆 Clasificación
                </Link>
                <Link
                  href="/stats"
                  className="text-sm font-medium hover:text-primary transition-colors"
                >
                  Estadísticas
                </Link>
                <Link
                  href={`/profile/${user.username || user.id}`}
                  className="text-sm font-medium hover:text-primary transition-colors"
                >
                  Perfil
                </Link>
                <Link
                  href="/settings"
                  className="text-sm font-medium hover:text-primary transition-colors"
                >
                  Configuración
                </Link>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="hidden sm:flex items-center space-x-3 px-4 py-2 bg-primary/10 rounded-lg">
                <div className="text-right">
                  <p className="text-sm font-medium">{user.displayName || user.username || user.email}</p>
                  <p className="text-xs text-muted-foreground">
                    Nivel {user.level || 1} • {user.xp || 0} XP
                  </p>
                </div>
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold">
                  {(user.displayName || user.username || user.email || '?').charAt(0).toUpperCase()}
                </div>
              </div>

              <Button variant="outline" onClick={handleLogout}>
                Salir
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  )
}
