// Category icons and colors mapping
export const CATEGORY_ICONS: Record<string, { icon: string; color: string; gradient: string }> = {
  // System Categories
  health: {
    icon: '❤️',
    color: '#EF4444',
    gradient: 'from-red-500 to-pink-500',
  },
  fitness: {
    icon: '💪',
    color: '#F59E0B',
    gradient: 'from-orange-500 to-amber-500',
  },
  learning: {
    icon: '📚',
    color: '#3B82F6',
    gradient: 'from-blue-500 to-indigo-500',
  },
  work: {
    icon: '💼',
    color: '#6366F1',
    gradient: 'from-indigo-500 to-purple-500',
  },
  finance: {
    icon: '💰',
    color: '#10B981',
    gradient: 'from-green-500 to-emerald-500',
  },
  social: {
    icon: '👥',
    color: '#8B5CF6',
    gradient: 'from-purple-500 to-violet-500',
  },
  creativity: {
    icon: '🎨',
    color: '#EC4899',
    gradient: 'from-pink-500 to-rose-500',
  },
  mindfulness: {
    icon: '🧘',
    color: '#14B8A6',
    gradient: 'from-teal-500 to-cyan-500',
  },
  hobbies: {
    icon: '🎮',
    color: '#06B6D4',
    gradient: 'from-cyan-500 to-sky-500',
  },
  // Default for custom categories
  default: {
    icon: '📝',
    color: '#6B7280',
    gradient: 'from-gray-500 to-slate-500',
  },
}

export function getCategoryIcon(categoryName: string): string {
  const key = categoryName.toLowerCase()
  return CATEGORY_ICONS[key]?.icon || CATEGORY_ICONS.default.icon
}

export function getCategoryColor(categoryName: string): string {
  const key = categoryName.toLowerCase()
  return CATEGORY_ICONS[key]?.color || CATEGORY_ICONS.default.color
}

export function getCategoryGradient(categoryName: string): string {
  const key = categoryName.toLowerCase()
  return CATEGORY_ICONS[key]?.gradient || CATEGORY_ICONS.default.gradient
}

// Category display component
interface CategoryBadgeProps {
  name: string
  size?: 'sm' | 'md' | 'lg'
  showName?: boolean
}

export function CategoryBadge({ name, size = 'md', showName = true }: CategoryBadgeProps) {
  const icon = getCategoryIcon(name)
  const gradient = getCategoryGradient(name)

  const sizes = {
    sm: { text: 'text-xs', icon: 'text-sm', padding: 'px-2 py-1' },
    md: { text: 'text-sm', icon: 'text-base', padding: 'px-3 py-1.5' },
    lg: { text: 'text-base', icon: 'text-lg', padding: 'px-4 py-2' },
  }

  const s = sizes[size]

  return (
    <span
      className={`inline-flex items-center gap-1.5 ${s.padding} ${s.text} font-medium rounded-full bg-gradient-to-r ${gradient} text-white shadow-sm`}
    >
      <span className={s.icon}>{icon}</span>
      {showName && <span className="capitalize">{name}</span>}
    </span>
  )
}

// Category selector component
interface CategorySelectorProps {
  categories: Array<{ id: string; name: string }>
  selectedId?: string
  onSelect: (categoryId: string) => void
}

export function CategorySelector({ categories, selectedId, onSelect }: CategorySelectorProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {categories.map((category) => {
        const icon = getCategoryIcon(category.name)
        const gradient = getCategoryGradient(category.name)
        const isSelected = category.id === selectedId

        return (
          <button
            key={category.id}
            type="button"
            onClick={() => onSelect(category.id)}
            className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
              isSelected
                ? 'border-primary bg-primary/10 scale-105 shadow-lg'
                : 'border-border hover:border-primary/50 hover:scale-102'
            }`}
          >
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl mb-2 bg-gradient-to-br ${gradient}`}
            >
              {icon}
            </div>
            <span className="text-sm font-medium capitalize">{category.name}</span>
          </button>
        )
      })}
    </div>
  )
}
