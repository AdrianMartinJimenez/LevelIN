import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-purple-950 to-slate-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 blur-3xl" />
        
        <div className="container mx-auto px-4 py-20 relative">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <div className="inline-block px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-300 text-sm font-medium mb-4">
              🎮 Convierte tu vida en un juego épico
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold tracking-tight">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Level Up
              </span>
              <br />
              <span className="text-white">
                Your Life
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Transforma tus tareas diarias en misiones épicas. Gana puntos, sube de nivel, 
              desbloquea logros y compite con otros jugadores.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Link href="/register">
                <Button size="lg" className="text-lg px-10 py-6 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-lg shadow-purple-500/25">
                  🚀 Comenzar Gratis
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="text-lg px-10 py-6 border-slate-700 text-white hover:bg-slate-800">
                  Iniciar Sesión
                </Button>
              </Link>
            </div>

            <div className="flex items-center justify-center gap-8 pt-8 text-slate-400 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-green-400">✓</span> Sin tarjeta de crédito
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-400">✓</span> Gratis para siempre
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-400">✓</span> Comienza en 30 segundos
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              ¿Cómo funciona?
            </h2>
            <p className="text-slate-400 text-lg">
              En 4 simples pasos estarás jugando
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {[
              {
                step: '1',
                icon: '🎨',
                title: 'Crea tu Avatar',
                description: 'Personaliza tu personaje y elige tus atributos iniciales'
              },
              {
                step: '2',
                icon: '📝',
                title: 'Añade Tareas',
                description: 'Convierte tus objetivos en misiones y desafíos épicos'
              },
              {
                step: '3',
                icon: '⚔️',
                title: 'Completa Misiones',
                description: 'Gana XP, sube de nivel y mejora tus atributos'
              },
              {
                step: '4',
                icon: '🏆',
                title: 'Desbloquea Logros',
                description: 'Obtén recompensas, títulos y acceso a contenido exclusivo'
              }
            ].map((item) => (
              <Card key={item.step} className="bg-slate-900/50 border-slate-800 hover:border-purple-500/50 transition-all">
                <CardContent className="p-6 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-purple-500/10 text-purple-400 flex items-center justify-center text-xl font-bold mx-auto">
                    {item.step}
                  </div>
                  <div className="text-5xl">{item.icon}</div>
                  <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                  <p className="text-slate-400 text-sm">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-slate-900/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Características Épicas
            </h2>
            <p className="text-slate-400 text-lg">
              Todo lo que necesitas para mantener la motivación
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {[
              { icon: '📊', title: 'Sistema de Niveles', description: 'Progresión infinita con curva de XP balanceada' },
              { icon: '💪', title: 'Atributos RPG', description: 'Fuerza, Inteligencia, Destreza y más' },
              { icon: '🎯', title: 'Categorías', description: 'Trabajo, Estudio, Ejercicio, Salud y más' },
              { icon: '🔥', title: 'Rachas', description: 'Multiplicadores por días consecutivos' },
              { icon: '🏅', title: 'Logros', description: 'Desbloquea badges y títulos especiales' },
              { icon: '💰', title: 'Economía Virtual', description: 'Gana monedas y compra mejoras' },
              { icon: '⚔️', title: 'Dungeons', description: 'Desafíos temáticos con jefes finales' },
              { icon: '👥', title: 'Social', description: 'Compite con amigos en leaderboards' },
              { icon: '📈', title: 'Estadísticas', description: 'Analiza tu progreso con gráficos' }
            ].map((feature, idx) => (
              <Card key={idx} className="bg-slate-900/50 border-slate-800 hover:border-blue-500/50 transition-all group">
                <CardContent className="p-6 space-y-3">
                  <div className="text-4xl group-hover:scale-110 transition-transform">{feature.icon}</div>
                  <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                  <p className="text-slate-400">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-blue-500/5 blur-3xl" />
        
        <div className="container mx-auto px-4 relative">
          <Card className="max-w-4xl mx-auto bg-gradient-to-r from-purple-900/30 to-blue-900/30 border-purple-500/20">
            <CardContent className="p-12 text-center space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                ¿Listo para el desafío?
              </h2>
              <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                Únete a miles de jugadores que ya están transformando sus vidas
              </p>
              <Link href="/register">
                <Button size="lg" className="text-lg px-12 py-6 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-xl shadow-purple-500/25">
                  🎮 Empezar Ahora - Es Gratis
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-800">
        <div className="container mx-auto px-4">
          <div className="text-center text-slate-500">
            <p className="mb-4">© 2026 LevelIN. Transforma tu vida en un juego épico.</p>
            <div className="flex justify-center gap-6 text-sm">
              <Link href="/terms" className="hover:text-purple-400 transition-colors">
                Términos
              </Link>
              <Link href="/privacy" className="hover:text-purple-400 transition-colors">
                Privacidad
              </Link>
              <Link href="/contact" className="hover:text-purple-400 transition-colors">
                Contacto
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
