'use client'

import { useState, useEffect } from 'react'
import api from '@/lib/api'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { showToast } from '@/components/ui/toast'

interface ShopItem {
  id: string
  key: string
  name: string
  description: string
  icon: string
  category: 'POWER_UP' | 'COSMETIC' | 'PERMANENT' | 'CONSUMABLE'
  rarity: 'COMMON' | 'RARE' | 'EPIC' | 'LEGENDARY'
  coinCost: number
  levelRequired: number
  effectType?: string
  effectValue?: number
  effectDuration?: number
  stock?: number | null
}

interface PowerUp {
  id: string
  type: string
  name: string
  icon: string
  multiplier: number
  expiresAt: string
  isActive: boolean
}

export default function ShopPage() {
  const [items, setItems] = useState<ShopItem[]>([])
  const [activePowerUps, setActivePowerUps] = useState<PowerUp[]>([])
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<string>('ALL')

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setLoading(true)
      const [itemsRes, powerUpsRes, userRes] = await Promise.all([
        api.get('/shop/items'),
        api.get('/shop/power-ups'),
        api.get('/users/me'),
      ])
      setItems(itemsRes.data)
      setActivePowerUps(powerUpsRes.data)
      setUser(userRes.data)
    } catch (error) {
      console.error('Error loading shop:', error)
      showToast({ title: 'Error', description: 'No se pudo cargar la tienda', type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  const handlePurchase = async (itemId: string) => {
    try {
      await api.post(`/shop/purchase/${itemId}`)
      showToast({
        title: '✅ ¡Compra exitosa!',
        description: 'Item añadido a tu inventario',
        type: 'success',
      })
      await loadData()
    } catch (error: any) {
      showToast({
        title: '❌ Error',
        description: error.response?.data?.message || 'No se pudo completar la compra',
        type: 'error',
      })
    }
  }

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'COMMON':
        return 'border-gray-500 bg-gray-50 dark:bg-gray-900'
      case 'RARE':
        return 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
      case 'EPIC':
        return 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
      case 'LEGENDARY':
        return 'border-amber-500 bg-amber-50 dark:bg-amber-900/20'
      default:
        return 'border-gray-500 bg-gray-50'
    }
  }

  const filteredItems = filter === 'ALL' ? items : items.filter((item) => item.category === filter)

  const timeRemaining = (expiresAt: string) => {
    const now = new Date()
    const expires = new Date(expiresAt)
    const diff = expires.getTime() - now.getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(minutes / 60)
    
    if (hours > 0) return `${hours}h ${minutes % 60}m`
    return `${minutes}m`
  }

  if (loading) {
    return (
      <div className="container mx-auto p-6 max-w-7xl">
        <div className="text-center py-12">Cargando tienda...</div>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6 max-w-7xl">
      {/* Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-3xl font-bold">🏪 Tienda</h1>
          <div className="text-xl font-bold">
            🪙 {user?.coins || 0} Monedas
          </div>
        </div>
        
        {/* Active Power-Ups */}
        {activePowerUps.length > 0 && (
          <Card className="p-4 bg-gradient-to-r from-purple-500/10 to-blue-500/10 border-purple-500">
            <h3 className="font-semibold mb-3">⚡ Power-Ups Activos</h3>
            <div className="flex gap-3 flex-wrap">
              {activePowerUps.map((powerUp) => (
                <div
                  key={powerUp.id}
                  className="px-4 py-2 bg-white dark:bg-gray-800 rounded-lg border-2 border-purple-400"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{powerUp.icon}</span>
                    <div>
                      <div className="font-medium text-sm">{powerUp.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {(powerUp.multiplier * 100).toFixed(0)}% boost · {timeRemaining(powerUp.expiresAt)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {['ALL', 'POWER_UP', 'COSMETIC', 'PERMANENT', 'CONSUMABLE'].map((cat) => (
          <Button
            key={cat}
            variant={filter === cat ? 'default' : 'outline'}
            onClick={() => setFilter(cat)}
            size="sm"
          >
            {cat === 'ALL' ? 'Todos' : cat.replace('_', ' ')}
          </Button>
        ))}
      </div>

      {/* Shop Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => {
          const canAfford = user && user.coins >= item.coinCost
          const levelOk = user && user.level >= item.levelRequired
          const canBuy = canAfford && levelOk && (item.stock === null || item.stock === undefined || item.stock > 0)

          return (
            <Card
              key={item.id}
              className={`p-6 border-2 ${getRarityColor(item.rarity)} transition-transform hover:scale-105`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-5xl">{item.icon}</span>
                  <div>
                    <h3 className="text-lg font-bold">{item.name}</h3>
                    <span className="text-xs px-2 py-1 bg-primary/20 rounded-full">
                      {item.rarity}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-4">{item.description}</p>

              {/* Effects */}
              {item.effectType && (
                <div className="mb-4 p-3 bg-primary/10 rounded-lg">
                  <div className="text-sm font-medium">
                    ⚡ {item.effectType.replace('_', ' ')}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {item.effectValue ? `${(item.effectValue * 100).toFixed(0)}% boost` : ''}
                    {item.effectDuration ? ` por ${item.effectDuration} minutos` : ''}
                  </div>
                </div>
              )}

              {/* Stock */}
              {item.stock !== null && (
                <div className="text-xs text-muted-foreground mb-2">
                  📦 Stock: {item.stock}
                </div>
              )}

              {/* Price and Purchase */}
              <div className="flex items-center justify-between mt-4 pt-4 border-t">
                <div>
                  <div className="text-xl font-bold text-primary">
                    🪙 {item.coinCost}
                  </div>
                  {item.levelRequired > 1 && (
                    <div className="text-xs text-muted-foreground">
                      Nivel {item.levelRequired} requerido
                    </div>
                  )}
                </div>

                <Button
                  onClick={() => handlePurchase(item.id)}
                  disabled={!canBuy}
                  size="sm"
                >
                  {!levelOk
                    ? `Nivel ${item.levelRequired}`
                    : !canAfford
                    ? 'Sin fondos'
                    : item.stock === 0
                    ? 'Agotado'
                    : 'Comprar'}
                </Button>
              </div>
            </Card>
          )
        })}
      </div>

      {filteredItems.length === 0 && (
        <Card className="p-12 text-center">
          <p className="text-gray-500">No hay items disponibles en esta categoría</p>
        </Card>
      )}
    </div>
  )
}
