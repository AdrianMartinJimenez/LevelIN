# 04 - Sistema de Puntos, Niveles y Atributos

## Prioridad: ALTA
El motor de gamificación que convierte tareas en progreso tangible.

## Prompt de Implementación

Implementa el sistema de progresión y atributos para LevelIN.

### Sistema de Puntos:
- Cálculo automático de puntos basado en:
  - Dificultad de la tarea
  - Categoría de la tarea
  - Tiempo de completado (bonus por rapidez)
  - Racha de días consecutivos (multiplicador)
  - Bonificaciones especiales (eventos, premium)
- Tipos de puntos:
  - **XP (Puntos de Experiencia)**: Para subir de nivel general
  - **Puntos de Atributo**: Para mejorar stats específicos
  - **Monedas Virtuales**: Para economía del juego
- Visualización clara de puntos ganados tras cada tarea
- Historial detallado de ganancia de puntos

### Sistema de Niveles:
- Progresión de niveles con curva exponencial:
  - Nivel 1-10: Rápido (100 XP por nivel aprox.)
  - Nivel 11-25: Moderado (200-500 XP por nivel)
  - Nivel 26-50: Lento (1000-3000 XP por nivel)
  - Nivel 51+: Muy lento (5000+ XP por nivel)
- Niveles infinitos o con cap alto (nivel 100+)
- Barra de progreso visual hacia el siguiente nivel
- Efectos especiales al subir de nivel:
  - Animación de "Level Up!"
  - Sonidos celebratorios
  - Explosión de confeti/partículas
  - Desbloqueo de contenido nuevo

### Niveles Especiales:
- **Niveles Avanzados**: Desbloqueables al alcanzar nivel 50
  - Desafíos más complejos
  - Recompensas superiores
  - Títulos especiales
- **Niveles Secretos**: Ocultos hasta descubrirlos
  - Condiciones especiales para desbloquear
  - Recompensas únicas
  - Badges secretos

### Sistema de Atributos del Avatar:
- Atributos principales que mejoran con tareas específicas:
  
  **FUERZA**:
  - Sube con: Ejercicio, deportes, tareas físicas
  - Beneficios: Mayor capacidad de carga de tareas difíciles, bonus en dungeons físicos
  
  **INTELIGENCIA**:
  - Sube con: Estudio, lectura, tareas académicas, puzzles
  - Beneficios: Mayor XP en tareas de aprendizaje, descuentos en tienda
  
  **CARISMA**:
  - Sube con: Tareas sociales, networking, presentaciones
  - Beneficios: Bonus en donaciones de puntos, ventajas en PVP social
  
  **RESISTENCIA**:
  - Sube con: Tareas largas, rachas consecutivas, meditación
  - Beneficios: Menos penalización por tareas fallidas, mayor duración de buffs
  
  **AGILIDAD**:
  - Sube con: Tareas completadas rápido, multitasking
  - Beneficios: Cooldowns reducidos, mayor velocidad de farming
  
  **SABIDURÍA**:
  - Sube con: Reflexión, journaling, tareas de autoconocimiento
  - Beneficios: Mejores consejos personalizados, detección de niveles secretos

- Asignación automática de puntos según tipo de tarea
- Opción de distribución manual de puntos bonus
- Límites de atributos por nivel (escalado)
- Reset de atributos (con coste o limitación)

### Panel de Gestión de Puntos:
- Vista detallada de:
  - Puntos totales acumulados (histórico)
  - Puntos disponibles para gastar
  - XP actual y siguiente nivel
  - Distribución de atributos (gráfico radial)
- Opciones de inversión de puntos:
  - Mejorar atributos
  - Comprar items
  - Desbloquear contenido
  - Donar a otros usuarios

### Estadísticas de Progreso:
- Sección dedicada con:
  - Gráficos de progreso a lo largo del tiempo
  - Puntos ganados por categoría (gráfico circular)
  - Evolución de atributos (gráfico de líneas)
  - Comparativa mensual/semanal/anual
  - Predicciones de nivel futuro
  - Mejores rachas y records personales
  - Exportación de estadísticas (PDF, CSV)

### Entregables:
1. Modelo de datos para puntos, niveles y atributos
2. Motor de cálculo de puntos con todas las variables
3. Sistema de progresión de niveles
4. API para gestión de atributos
5. Interfaz de visualización de stats
6. Panel de distribución de puntos
7. Sección de estadísticas con gráficos
8. Animaciones y efectos de level up
9. Sistema de niveles especiales y secretos
