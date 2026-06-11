# 10 - UI/UX, Diseño y Onboarding

## Prioridad: ALTA (pero implementar después de funcionalidades core)
La presentación y experiencia de usuario son cruciales para el éxito.

## Prompt de Implementación

Diseña e implementa la interfaz de usuario, experiencia, y todos los recursos visuales para LevelIN.

### Diseño Visual:
- **Estética General**:
  - Estilo moderno y limpio
  - Inspiración en juegos RPG pero profesional
  - Colores vibrantes pero no saturados
  - Tipografía legible y atractiva
  - Iconografía consistente
  - Ilustraciones personalizadas

- **Paleta de Colores**:
  - Color primario (brand)
  - Color secundario
  - Colores por categoría de tareas
  - Colores por rareza (común, raro, épico, legendario)
  - Modo claro: colores pasteles, fondo blanco
  - Modo oscuro: colores neón, fondo negro/gris oscuro

- **Sistema de Diseño**:
  - Design tokens (colores, espaciados, tipografías)
  - Componentes reutilizables
  - Guía de estilo
  - Biblioteca de iconos
  - Patrones de diseño

### Responsividad:
- **Diseño Adaptativo**:
  - Mobile first approach
  - Breakpoints: móvil (< 768px), tablet (768-1024px), desktop (> 1024px)
  - Layouts flexibles con Grid/Flexbox
  - Imágenes responsive
  - Touch targets adecuados en móvil (mínimo 44x44px)

- **Progressive Web App (PWA)**:
  - Instalable en dispositivos
  - Funcionalidad offline
  - App shell architecture
  - Service workers para caché
  - Manifest.json configurado

### Animaciones y Efectos Visuales:
- **Animaciones del Avatar**:
  - Idle (respiración sutil)
  - Celebración (salto, puño al aire)
  - Level up (explosión de luz, aura)
  - Completar tarea (pulgar arriba, felicidad)
  - Combate (ataque, defensa, golpeado)
  - Derrotado (caída)
  - Meditación (para recuperación)
  - Correr (para transiciones)

- **Efectos de Partículas**:
  - Confeti al subir de nivel
  - Chispas al completar tarea
  - Estrellas al desbloquear logro
  - Humo/niebla en dungeons
  - Brillo en items legendarios
  - Explosión al derrotar jefe

- **Transiciones**:
  - Navegación entre páginas fluida
  - Fade in/out de modales
  - Slide para sidebars
  - Expand/collapse de secciones
  - Smooth scroll
  - Page transitions con CSS/GSAP

- **Microinteracciones**:
  - Hover effects en botones
  - Animación de checkboxes
  - Progress bars animadas
  - Loading spinners temáticos
  - Toast notifications con entrada/salida suave
  - Badge bounce al recibir notificación
  - Counter roll up (números que suben gradualmente)

### Página de Inicio (Landing):
- **Hero Section**:
  - Título impactante
  - Subtítulo explicativo
  - CTA claro (Comienza Gratis, Registrarse)
  - Imagen/video hero atractivo
  - Demo interactivo o GIF animado

- **Cómo Funciona**:
  - 3-4 pasos visualizados con imágenes/iconos:
    1. "Crea tu Avatar y Perfil"
    2. "Añade Tareas y Objetivos"
    3. "Completa Tareas y Gana Puntos"
    4. "Sube de Nivel y Desbloquea Recompensas"
  - Screenshots de ejemplo de la interfaz
  - Mockups de móvil y desktop

- **Features Destacadas**:
  - Grid de características principales con iconos
  - Sistema de niveles
  - Logros y recompensas
  - Comunidad
  - PVP
  - Dungeons
  - Estadísticas

- **Testimonios** (si hay):
  - Usuarios reales
  - Casos de éxito
  - Ratings/reviews

- **Planes y Precios**:
  - Comparativa Free vs Premium
  - CTA para trial gratis

- **Footer**:
  - Links útiles
  - Redes sociales
  - Contacto
  - Legal (términos, privacidad)

### Onboarding y Tutoriales:
- **First Time User Experience (FTUE)**:
  
  **Paso 1: Bienvenida**
  - Mensaje de bienvenida
  - Breve introducción a LevelIN
  - Botón "Empezar el Tutorial"

  **Paso 2: Creación de Avatar**
  - Tutorial interactivo de personalización
  - Explicación de atributos
  - Preview en tiempo real

  **Paso 3: Primera Tarea**
  - Guía paso a paso para crear tarea
  - Explicación de categorías
  - Explicación de dificultad
  - Completar primera tarea (tutorial)

  **Paso 4: Recompensa y Level Up**
  - Mostrar ganancia de puntos
  - Explicar atributos incrementados
  - Celebración de primer level up
  - Desbloqueo de primer logro

  **Paso 5: Explorar Features**
  - Tour rápido de interfaz principal
  - Highlights de features importantes
  - "Omitir" disponible en cualquier momento

- **Tutoriales In-App**:
  - Tooltips contextuales
  - Botón de ayuda (?) en secciones complejas
  - Vídeos tutoriales cortos (1-2 min)
  - Artículos de ayuda vinculados
  - Modo "Tutorial" reactivable

- **Sección de Ayuda/FAQ**:
  - Categorizada por temas:
    - Primeros pasos
    - Tareas y gestión
    - Puntos y niveles
    - Logros y recompensas
    - PVP y competencia
    - Premium y pagos
    - Cuenta y privacidad
    - Técnico y bugs
  - Búsqueda de preguntas
  - Artículos con screenshots
  - Videos explicativos
  - Chat de soporte (para premium)
  - Contacto para soporte

### Accesibilidad:
- **WCAG 2.1 Compliance**:
  - Contraste de colores adecuado (AA o AAA)
  - Navegación por teclado completa
  - Screen reader friendly
  - Alt text en todas las imágenes
  - Labels en formularios
  - Focus visible
  - Tamaños de fuente ajustables
  - Reducción de movimiento (respeta prefers-reduced-motion)

- **Opciones de Accesibilidad**:
  - Modo de alto contraste
  - Modo dislexia (fuente especial)
  - Tamaño de texto configurable
  - Desactivar animaciones
  - Subtítulos en videos

### Performance:
- **Optimizaciones**:
  - Lazy loading de imágenes
  - Code splitting
  - Compresión de assets
  - CDN para recursos estáticos
  - Minificación de CSS/JS
  - Caché agresivo
  - Skeleton screens para loading
  - Virtual scrolling en listas largas

- **Métricas**:
  - Core Web Vitals optimizados
  - LCP < 2.5s
  - FID < 100ms
  - CLS < 0.1
  - Time to Interactive < 3.5s

### Biblioteca de Assets:
- **Iconos**:
  - Set completo de iconos SVG
  - Iconos para cada categoría
  - Iconos de logros
  - Iconos de atributos
  - Iconos de interface (settings, logout, etc.)

- **Ilustraciones**:
  - Avatares base (múltiples estilos)
  - Backgrounds de dungeons
  - Jefes finales
  - Aliados
  - Items (armas, armaduras, consumibles)
  - Empty states

- **Sonidos** (opcional pero recomendado):
  - Completar tarea
  - Level up
  - Logro desbloqueado
  - Notificación
  - Click/tap
  - Victoria en PVP
  - Derrota
  - Música de fondo (opcional, con toggle)

### Entregables:
1. Sistema de diseño completo (Figma/Adobe XD)
2. Prototipo interactivo de alta fidelidad
3. Página de inicio completamente diseñada
4. Componentes React/Vue reutilizables
5. Biblioteca de animaciones
6. Sistema de temas (claro/oscuro)
7. Onboarding interactivo implementado
8. Sección FAQ completa con contenido
9. Guías de tutoriales (texto + video)
10. Biblioteca de assets (iconos, ilustraciones, sonidos)
11. Documentación de accesibilidad
12. Performance audit y optimizaciones
