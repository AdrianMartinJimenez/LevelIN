'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import api from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AvatarEditor } from '@/components/ui/avatar-editor'

const profileSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters').optional().or(z.literal('')),
  displayName: z.string().optional(),
  bio: z.string().max(500, 'Bio must be less than 500 characters').optional(),
  avatar: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  theme: z.string().optional(),
  profileVisibility: z.enum(['PUBLIC', 'FRIENDS', 'PRIVATE']).optional(),
  showStats: z.boolean().optional(),
  showAchievements: z.boolean().optional(),
  showActivity: z.boolean().optional(),
})

type ProfileFormData = z.infer<typeof profileSchema>

export default function SettingsPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [activeTab, setActiveTab] = useState<'profile' | 'avatar' | 'privacy' | 'appearance'>('profile')
  const [avatarConfig, setAvatarConfig] = useState<any>(null)

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
  })

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get('/users/me')
        const user = response.data

        setValue('username', user.username || '')
        setValue('displayName', user.displayName || '')
        setValue('bio', user.bio || '')
        setValue('avatar', user.avatar || '')
        setValue('theme', user.theme || 'default')
        setValue('profileVisibility', user.profileVisibility || 'PUBLIC')
        setValue('showStats', user.showStats !== false)
        
        // Load avatar config
        setAvatarConfig(user.avatarStyle || null)
        setValue('showAchievements', user.showAchievements !== false)
        setValue('showActivity', user.showActivity !== false)
      } catch (err) {
        setError('Failed to load profile')
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [setValue])

  const onSubmit = async (data: ProfileFormData) => {
    try {
      setSaving(true)
      setError('')
      setSuccess(false)

      // Remove empty strings
      const cleanData = Object.fromEntries(
        Object.entries(data).filter(([_, v]) => v !== '')
      )

      await api.patch('/users/me', cleanData)
      setSuccess(true)

      // Update localStorage
      const response = await api.get('/users/me')
      localStorage.setItem('user', JSON.stringify(response.data))

      setTimeout(() => setSuccess(false), 3000)
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update profile')
   

  const handleSaveAvatar = async (config: any) => {
    try {
      setSaving(true)
      setError('')
      
      await api.patch('/users/me', { avatarStyle: config })
      setAvatarConfig(config)
      setSuccess(true)
      
      setTimeout(() => setSuccess(false), 3000)
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to save avatar')
    } finally {
      setSaving(false)
    }Configuración</h1>
        <p className="text-muted-foreground mt-2">
          Gestiona tu perfil, avatar y preferencias
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b pb-2">
        {[
          { id: 'profile', label: '👤 Perfil' },
          { id: 'avatarInformación Básica</CardTitle>
            <CardDescription>Tu información pública de perfil
          { id: 'appearance', label: '🎨 Apariencia' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === tab.id
                ? 'text-primary border-b-2 border-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'avatar' && (
        <Card>
          <CardHeader>
            <CardTitle>Editor de Avatar</CardTitle>
            <CardDescription>Personaliza tu avatar con colores y accesorios</CardDescription>
          </CardHeader>
          <CardContent>
            {success && (
              <div className="p-3 text-sm text-green-700 bg-green-50 dark:bg-green-900/20 rounded-md mb-4">
                ¡Avatar guardado exitosamente!
              </div>
            )}¡Perfil actualizado exitosamente
            {error && (
              <div className="p-3 text-sm text-red-500 bg-red-50 dark:bg-red-900/20 rounded-md mb-4">
                {error}
              </div>
            )}
            <AvatarEditor
              initialConfig={avatarConfig || {}}
              onSave={handleSaveAvatar}
            />
          </CardContent>
        </Card>
      )}

      {activeTab === 'profile' && (
    if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Profile Settings</h1>
        <p className="text-muted-foreground mt-2">
          Manage your profile information and privacy settings
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>Your public profile information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <div className="p-3 text-sm text-red-500 bg-red-50 dark:bg-red-900/20 rounded-md">
                {error}
              </div>
            )}

            {success && (
              <div className="p-3 text-sm text-green-700 bg-green-50 dark:bg-green-900/20 rounded-md">
                Profile updated successfully!
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                placeholder="your-username"
                {...register('username')}
              />
              {errors.username && (
                <p className="text-sm text-red-500">{errors.username.message}</p>
              )}
              <p className="text-xs text-muted-foreground">
                Your unique username for your public profile
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="displayName">Display Name</Label>
              <Input
                id="displayName"
                placeholder="Your Display Name"
                {...register('displayName')}
              />
              {errors.displayName && (
                <p className="text-sm text-red-500">{errors.displayName.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <textarea
                id="bio"
                rows={4}
                className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="Tell us about yourself..."
                {...register('bio')}
              />
              {errors.bio && (
                <p className="text-sm text-red-500">{errors.bio.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="avatar">Avatar URL</Label>
              <Input
                id="avatar"
                type="url"
                placeholder="https://example.com/avatar.png"
                {...register('avatar')}
              />
              {errors.avatar && (
                <p className="text-sm text-red-500">{errors.avatar.message}</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Privacy Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Privacy Settings</CardTitle>
            <CardDescription>Control who can see your information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="profileVisibility">Profile Visibility</Label>
              <select
                id="profileVisibility"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                {...register('profileVisibility')}
              >
                <option value="PUBLIC">Public - Everyone can see</option>
                <option value="FRIENDS">Friends Only</option>
                <option value="PRIVATE">Private - Only me</option>
              </select>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="showStats">Show Stats</Label>
                  <p className="text-xs text-muted-foreground">
                    Display your level, XP, and attributes on your profile
                  </p>
                </div>
                <input
                  type="checkbox"
                  id="showStats"
                  className="h-4 w-4 rounded border-gray-300"
                  {...register('showStats')}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="showAchievements">Show Achievements</Label>
                  <p className="text-xs text-muted-foreground">
                    Display your achievements and badges
                  </p>
                </div>
                <input
                  type="checkbox"
                  id="showAchievements"
                  className="h-4 w-4 rounded border-gray-300"
                  {...register('showAchievements')}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="showActivity">Show Activity</Label>
                  <p className="text-xs text-muted-foreground">
                    Display your task completion stats and streaks
                  </p>
                </div>
                <input
                  type="checkbox"
                  id="showActivity"
                  className="h-4 w-4 rounded border-gray-300"
                  {...register('showActivity')}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Theme */}
        <Card>
          <CardHeader>
            <CardTitle>Appearance</CardTitle>
            <CardDescription>Customize your app experience</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="theme">Theme</Label>
              <select
                id="theme"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                {...register('theme')}
              >
                <option value="default">Default</option>
                <option value="dark">Dark</option>
                <option value="light">Light</option>
                <option value="premium">Premium (Gold)</option>
              </select>
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-4">
          <Button type="submit" disabled={saving} className="flex-1">
            {saving ? 'Guardando...' : 'Guardar Cambios'}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push('/dashboard')}
          >
            Cancelar
          </Button>
        </div>
      </form>
      )}

      {activeTab === 'privacy' && (
        <Card>
          <CardHeader>
            <CardTitle>Configuración de Privacidad</CardTitle>
            <CardDescription>Controla quién puede ver tu información</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="profileVisibility">Visibilidad del Perfil</Label>
              <select
                id="profileVisibility"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                {...register('profileVisibility')}
              >
                <option value="PUBLIC">Público - Todos pueden ver</option>
                <option value="FRIENDS">Solo Amigos</option>
                <option value="PRIVATE">Privado - Solo yo</option>
              </select>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="showStats">Mostrar Estadísticas</Label>
                  <p className="text-xs text-muted-foreground">
                    Muestra tu nivel, XP y atributos en tu perfil
                  </p>
                </div>
                <input
                  type="checkbox"
                  id="showStats"
                  className="h-4 w-4 rounded border-gray-300"
                  {...register('showStats')}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="showAchievements">Mostrar Logros</Label>
                  <p className="text-xs text-muted-foreground">
                    Muestra tus logros y medallas
                  </p>
                </div>
                <input
                  type="checkbox"
                  id="showAchievements"
                  className="h-4 w-4 rounded border-gray-300"
                  {...register('showAchievements')}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="showActivity">Mostrar Actividad</Label>
                  <p className="text-xs text-muted-foreground">
                    Muestra tus estadísticas de tareas completadas y rachas
                  </p>
                </div>
                <input
                  type="checkbox"
                  id="showActivity"
                  className="h-4 w-4 rounded border-gray-300"
                  {...register('showActivity')}
                />
              </div>
            </div>

            <Button onClick={handleSubmit(onSubmit)} disabled={saving} className="w-full mt-4">
              {saving ? 'Guardando...' : 'Guardar Cambios'}
            </Button>
          </CardContent>
        </Card>
      )}

      {activeTab === 'appearance' && (
        <Card>
          <CardHeader>
            <CardTitle>Apariencia</CardTitle>
            <CardDescription>Personaliza la experiencia de la app</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="theme">Tema</Label>
              <select
                id="theme"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                {...register('theme')}
              >
                <option value="default">Predeterminado</option>
                <option value="dark">Oscuro</option>
                <option value="light">Claro</option>
                <option value="premium">Premium (Oro)</option>
              </select>
            </div>

            <Button onClick={handleSubmit(onSubmit)} disabled={saving} className="w-full mt-4">
              {saving ? 'Guardando...' : 'Guardar Cambios'}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
