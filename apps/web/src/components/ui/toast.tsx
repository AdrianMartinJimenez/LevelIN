'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'

interface Toast {
  id: string
  title: string
  description: string
  icon?: string
  type?: 'success' | 'error' | 'info' | 'achievement'
  duration?: number
}

let toastId = 0
const listeners = new Set<(toast: Toast) => void>()

export const showToast = (toast: Omit<Toast, 'id'>) => {
  const newToast: Toast = {
    id: `toast-${toastId++}`,
    duration: 5000,
    ...toast,
  }
  listeners.forEach((listener) => listener(newToast))
}

export const showAchievement = (achievement: {
  title: string
  description: string
  icon: string
  rarity: string
  rewardXp: number
  rewardCoins: number
}) => {
  showToast({
    title: `🏆 Logro Desbloqueado: ${achievement.title}`,
    description: `${achievement.description} | +${achievement.rewardXp} XP, +${achievement.rewardCoins} monedas`,
    icon: achievement.icon,
    type: 'achievement',
    duration: 7000,
  })
}

export function ToastContainer() {
  const [toasts, setToasts] = useState<Toast[]>([])

  useEffect(() => {
    const listener = (toast: Toast) => {
      setToasts((prev) => [...prev, toast])

      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== toast.id))
      }, toast.duration || 5000)
    }

    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  }, [])

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-md">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} />
      ))}
    </div>
  )
}

function ToastItem({ toast }: { toast: Toast }) {
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExiting(true)
    }, (toast.duration || 5000) - 300)

    return () => clearTimeout(timer)
  }, [toast.duration])

  const getTypeStyles = () => {
    switch (toast.type) {
      case 'achievement':
        return 'bg-gradient-to-r from-purple-900/95 to-blue-900/95 border-purple-500/50'
      case 'success':
        return 'bg-green-900/95 border-green-500/50'
      case 'error':
        return 'bg-red-900/95 border-red-500/50'
      default:
        return 'bg-slate-900/95 border-slate-700'
    }
  }

  return (
    <div
      className={`
        transform transition-all duration-300
        ${isExiting ? 'translate-x-[120%] opacity-0' : 'translate-x-0 opacity-100'}
      `}
    >
      <Card
        className={`
          ${getTypeStyles()}
          backdrop-blur-sm shadow-xl
          ${toast.type === 'achievement' ? 'animate-pulse-slow shadow-purple-500/25' : ''}
        `}
      >
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            {toast.icon && (
              <div className="text-3xl flex-shrink-0 mt-0.5">{toast.icon}</div>
            )}
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-white text-sm mb-1 leading-tight">
                {toast.title}
              </h4>
              <p className="text-slate-300 text-xs leading-relaxed">
                {toast.description}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
