'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import api from '@/lib/api'

const TOTAL_STEPS = 4

export default function OnboardingPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [userData, setUserData] = useState({
    username: '',
    displayName: '',
    bio: '',
    avatar: '',
  })

  const handleNext = async () => {
    if (currentStep === TOTAL_STEPS) {
      // Finish onboarding
      try {
        setLoading(true)
        
        // Update user profile with collected data
        if (userData.username || userData.displayName || userData.bio) {
          await api.patch('/users/me', {
            username: userData.username || undefined,
            displayName: userData.displayName || undefined,
            bio: userData.bio || undefined,
            avatar: userData.avatar || undefined,
          })
        }

        // Mark onboarding as completed (you might want to add a field in user model)
        localStorage.setItem('onboardingCompleted', 'true')
        
        // Redirect to dashboard
        router.push('/dashboard')
      } catch (error) {
        console.error('Error completing onboarding:', error)
        // Continue anyway
        router.push('/dashboard')
      } finally {
        setLoading(false)
      }
    } else {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSkip = () => {
    localStorage.setItem('onboardingCompleted', 'true')
    router.push('/dashboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-purple-950 to-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-400">
              Paso {currentStep} de {TOTAL_STEPS}
            </span>
            <button
              onClick={handleSkip}
              className="text-sm text-slate-400 hover:text-slate-300 transition-colors"
            >
              Saltar tutorial →
            </button>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-600 to-blue-600 transition-all duration-300"
              style={{ width: `${(currentStep / TOTAL_STEPS) * 100}%` }}
            />
          </div>
        </div>

        {/* Step Content */}
        <Card className="bg-slate-900/90 border-slate-800 backdrop-blur">
          <CardContent className="p-8">
            {currentStep === 1 && <WelcomeStep />}
            {currentStep === 2 && (
              <ProfileSetupStep userData={userData} setUserData={setUserData} />
            )}
            {currentStep === 3 && <HowItWorksStep />}
            {currentStep === 4 && <FirstTaskStep />}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t border-slate-800">
              {currentStep > 1 && (
                <Button onClick={handleBack} variant="outline" className="border-slate-700">
                  ← Atrás
                </Button>
              )}
              {currentStep === 1 && <div />}
              <Button
                onClick={handleNext}
                disabled={loading}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
              >
                {loading
                  ? 'Cargando...'
                  : currentStep === TOTAL_STEPS
                  ? '🎮 ¡Comenzar Aventura!'
                  : 'Siguiente →'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function WelcomeStep() {
  return (
    <div className="text-center space-y-6">
      <div className="text-6xl mb-4">🎮</div>
      <h2 className="text-4xl font-bold text-white">
        ¡Bienvenido a LevelIN!
      </h2>
      <p className="text-xl text-slate-300 max-w-2xl mx-auto">
        Estás a punto de transformar tu vida en un juego épico. 
        Vamos a configurar tu cuenta en solo 4 pasos.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8">
        {[
          { icon: '📈', text: 'Gana XP' },
          { icon: '⬆️', text: 'Sube de Nivel' },
          { icon: '🏆', text: 'Desbloquea Logros' },
        ].map((item, idx) => (
          <div
            key={idx}
            className="p-4 bg-slate-800/50 rounded-lg border border-slate-700"
          >
            <div className="text-3xl mb-2">{item.icon}</div>
            <p className="text-slate-300">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function ProfileSetupStep({
  userData,
  setUserData,
}: {
  userData: any
  setUserData: any
}) {
  const [currentUser, setCurrentUser] = useState<any>(null)

  useEffect(() => {
    const user = localStorage.getItem('user')
    if (user) {
      const parsed = JSON.parse(user)
      setCurrentUser(parsed)
      setUserData({
        username: parsed.username || '',
        displayName: parsed.displayName || parsed.username || '',
        bio: '',
        avatar: '',
      })
    }
  }, [])

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="text-5xl mb-4">🎨</div>
        <h2 className="text-3xl font-bold text-white mb-2">Personaliza tu Perfil</h2>
        <p className="text-slate-400">
          Dile al mundo quién eres (puedes cambiar esto después)
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="username" className="text-slate-300">
            Nombre de Usuario *
          </Label>
          <Input
            id="username"
            value={userData.username}
            onChange={(e) =>
              setUserData({ ...userData, username: e.target.value })
            }
            placeholder="jugador_epico"
            className="bg-slate-800 border-slate-700 text-white"
          />
          <p className="text-xs text-slate-500 mt-1">
            Tu nombre único en LevelIN ({currentUser?.username || 'ninguno'} actualmente)
          </p>
        </div>

        <div>
          <Label htmlFor="displayName" className="text-slate-300">
            Nombre para Mostrar
          </Label>
          <Input
            id="displayName"
            value={userData.displayName}
            onChange={(e) =>
              setUserData({ ...userData, displayName: e.target.value })
            }
            placeholder="Jugador Épico"
            className="bg-slate-800 border-slate-700 text-white"
          />
        </div>

        <div>
          <Label htmlFor="bio" className="text-slate-300">
            Biografía
          </Label>
          <textarea
            id="bio"
            value={userData.bio}
            onChange={(e) => setUserData({ ...userData, bio: e.target.value })}
            placeholder="Cuéntanos sobre ti..."
            rows={3}
            className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
      </div>

      <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4 mt-6">
        <div className="flex items-start gap-3">
          <span className="text-2xl">💡</span>
          <div>
            <h4 className="font-semibold text-blue-300 mb-1">Consejo</h4>
            <p className="text-sm text-blue-200">
              Un buen nombre de usuario es único y fácil de recordar. ¡Será tu identidad en el juego!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function HowItWorksStep() {
  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="text-5xl mb-4">📚</div>
        <h2 className="text-3xl font-bold text-white mb-2">¿Cómo Funciona?</h2>
        <p className="text-slate-400">Mecánicas básicas del juego</p>
      </div>

      <div className="space-y-4">
        {[
          {
            icon: '📝',
            title: 'Crea Tareas',
            description:
              'Añade tus tareas diarias como "misiones". Asígnales dificultad y categoría.',
          },
          {
            icon: '⚔️',
            title: 'Completa Misiones',
            description:
              'Al completar una tarea, ganas XP basado en la dificultad. ¡Cuanto más difícil, más XP!',
          },
          {
            icon: '⬆️',
            title: 'Sube de Nivel',
            description:
              'Acumula XP para subir de nivel. Cada nivel desbloquea nuevas características.',
          },
          {
            icon: '💪',
            title: 'Mejora Atributos',
            description:
              'Diferentes tareas mejoran diferentes atributos: Fuerza, Inteligencia, Destreza...',
          },
          {
            icon: '🏆',
            title: 'Desbloquea Logros',
            description:
              'Completa desafíos especiales para desbloquear logros y ganar recompensas.',
          },
          {
            icon: '🔥',
            title: 'Mantén la Racha',
            description:
              'Completa tareas diariamente para aumentar tu racha y ganar multiplicadores de XP.',
          },
        ].map((item, idx) => (
          <div
            key={idx}
            className="flex items-start gap-4 p-4 bg-slate-800/50 rounded-lg border border-slate-700 hover:border-purple-500/50 transition-colors"
          >
            <div className="text-3xl flex-shrink-0">{item.icon}</div>
            <div>
              <h3 className="font-semibold text-white mb-1">{item.title}</h3>
              <p className="text-sm text-slate-400">{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-purple-900/20 border border-purple-500/30 rounded-lg p-4 mt-6">
        <div className="flex items-start gap-3">
          <span className="text-2xl">🎯</span>
          <div>
            <h4 className="font-semibold text-purple-300 mb-1">Tu Objetivo</h4>
            <p className="text-sm text-purple-200">
              No se trata solo de completar tareas, sino de hacer un hábito del progreso constante.
              ¡La consistencia es la clave!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function FirstTaskStep() {
  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="text-5xl mb-4">🚀</div>
        <h2 className="text-3xl font-bold text-white mb-2">
          ¡Estás Listo para Comenzar!
        </h2>
        <p className="text-slate-400">Tu aventura está a punto de empezar</p>
      </div>

      <div className="space-y-4">
        <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 border border-purple-500/30 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-white mb-4">
            🎯 Primeros Pasos Recomendados:
          </h3>
          <ol className="space-y-3 text-slate-300">
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-600 text-white text-sm flex items-center justify-center">
                1
              </span>
              <span>Crea tu primera tarea en la sección "Tareas"</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-600 text-white text-sm flex items-center justify-center">
                2
              </span>
              <span>Complétala para ganar tus primeros puntos</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-600 text-white text-sm flex items-center justify-center">
                3
              </span>
              <span>Revisa tus logros en la sección "Logros"</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-600 text-white text-sm flex items-center justify-center">
                4
              </span>
              <span>Personaliza tu perfil desde "Configuración"</span>
            </li>
          </ol>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 bg-slate-800/50 rounded-lg border border-slate-700">
            <div className="text-3xl mb-2">1</div>
            <div className="text-sm text-slate-400">Nivel Inicial</div>
          </div>
          <div className="text-center p-4 bg-slate-800/50 rounded-lg border border-slate-700">
            <div className="text-3xl mb-2">0</div>
            <div className="text-sm text-slate-400">XP Actual</div>
          </div>
          <div className="text-center p-4 bg-slate-800/50 rounded-lg border border-slate-700">
            <div className="text-3xl mb-2">10</div>
            <div className="text-sm text-slate-400">Atributos Base</div>
          </div>
          <div className="text-center p-4 bg-slate-800/50 rounded-lg border border-slate-700">
            <div className="text-3xl mb-2">∞</div>
            <div className="text-sm text-slate-400">Potencial</div>
          </div>
        </div>

        <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <span className="text-2xl">✨</span>
            <div>
              <h4 className="font-semibold text-green-300 mb-1">
                ¡Logro Desbloqueado!
              </h4>
              <p className="text-sm text-green-200">
                🎖️ <strong>"Nuevo Aventurero"</strong> - Completaste el tutorial inicial.
                +50 XP bonus al crear tu primera tarea.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
