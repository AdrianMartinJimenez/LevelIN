# 02 - Sistema de Usuarios y Perfiles

## Prioridad: ALTA
Los perfiles son el centro de la experiencia del usuario.

## Prompt de Implementación

Implementa el sistema completo de perfiles de usuario para la aplicación LevelIN.

### Perfil de Usuario:
- Cada usuario debe tener un perfil único y personalizable con:
  - Información básica (nombre de usuario, nombre real, email)
  - Foto de perfil / Avatar
  - Biografía o descripción personal
  - Fecha de registro
  - Última actividad
  - Nivel actual
  - Puntos totales acumulados
  - Estadísticas principales visibles

### Sistema de Avatares:
- Creación de avatar personalizable con:
  - Atributos visuales (características físicas, ropa, accesorios)
  - Atributos de estadísticas:
    - Fuerza
    - Inteligencia
    - Carisma
    - Resistencia
    - Agilidad
    - Sabiduría (u otros atributos RPG relevantes)
  - Sistema de niveles del avatar independiente del nivel general
  - Animaciones del avatar:
    - Idle/reposo
    - Celebración al completar tarea
    - Subida de nivel
    - Combate (para PVP)
    - Derrotado
  - Efectos visuales especiales al:
    - Subir de nivel
    - Completar tareas importantes
    - Desbloquear logros
    - Ganar combates PVP

### Personalización Visual:
- Sistema de temas para la interfaz:
  - Modo claro/oscuro
  - Temas de colores predefinidos
  - Temas desbloqueables con puntos o logros
  - Temas premium para suscriptores

### Gestión de Perfil:
- Panel de usuario completo con:
  - Edición de información personal
  - Configuración de privacidad
  - Gestión de avatares y temas
  - Visualización de estadísticas detalladas
  - Historial de actividad

### Privacidad y Visibilidad:
- Configuración de qué información es pública/privada
- Opción de perfil completamente privado
- Control de quién puede ver logros y estadísticas

### Entregables:
1. Modelo de datos para perfiles de usuario
2. Endpoints de API para CRUD de perfiles
3. Interfaz de edición de perfil
4. Sistema de avatares con personalización
5. Biblioteca de animaciones y efectos visuales
6. Sistema de temas con selector
7. Página de perfil pública y privada
