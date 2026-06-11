'use client'

import { useState } from 'react'
import { Card } from './card'
import { Button } from './button'

interface AvatarConfig {
  backgroundColor: string
  skinTone: string
  hairStyle: string
  hairColor: string
  accessory: string
  expression: string
}

const BACKGROUND_COLORS = [
  { name: 'Azul', value: '#3B82F6' },
  { name: 'Púrpura', value: '#8B5CF6' },
  { name: 'Rosa', value: '#EC4899' },
  { name: 'Verde', value: '#10B981' },
  { name: 'Naranja', value: '#F59E0B' },
  { name: 'Rojo', value: '#EF4444' },
]

const SKIN_TONES = [
  { name: 'Claro', value: '#FFE0BD' },
  { name: 'Medio', value: '#D4A574' },
  { name: 'Oscuro', value: '#8D5524' },
  { name: 'Muy oscuro', value: '#5D3A1A' },
]

const HAIR_STYLES = [
  { name: 'Corto', emoji: '🧑' },
  { name: 'Largo', emoji: '👨‍🦰' },
  { name: 'Rizado', emoji: '👨‍🦱' },
  { name: 'Calvo', emoji: '👨‍🦲' },
]

const HAIR_COLORS = [
  { name: 'Negro', value: '#1F2937' },
  { name: 'Castaño', value: '#78350F' },
  { name: 'Rubio', value: '#FCD34D' },
  { name: 'Rojo', value: '#DC2626' },
  { name: 'Azul', value: '#3B82F6' },
  { name: 'Rosa', value: '#EC4899' },
]

const ACCESSORIES = [
  { name: 'Ninguno', emoji: '' },
  { name: 'Gafas', emoji: '👓' },
  { name: 'Gafas de sol', emoji: '🕶️' },
  { name: 'Corona', emoji: '👑' },
  { name: 'Sombrero', emoji: '🎩' },
  { name: 'Casco', emoji: '⛑️' },
]

const EXPRESSIONS = [
  { name: 'Feliz', emoji: '😊' },
  { name: 'Genial', emoji: '😎' },
  { name: 'Emocionado', emoji: '🤩' },
  { name: 'Guiño', emoji: '😉' },
  { name: 'Pensativo', emoji: '🤔' },
  { name: 'Determinado', emoji: '😤' },
]

interface AvatarEditorProps {
  initialConfig?: Partial<AvatarConfig>
  onSave?: (config: AvatarConfig) => void
}

export function AvatarEditor({ initialConfig = {}, onSave }: AvatarEditorProps) {
  const [config, setConfig] = useState<AvatarConfig>({
    backgroundColor: initialConfig.backgroundColor || BACKGROUND_COLORS[0].value,
    skinTone: initialConfig.skinTone || SKIN_TONES[0].value,
    hairStyle: initialConfig.hairStyle || HAIR_STYLES[0].emoji,
    hairColor: initialConfig.hairColor || HAIR_COLORS[0].value,
    accessory: initialConfig.accessory || ACCESSORIES[0].emoji,
    expression: initialConfig.expression || EXPRESSIONS[0].emoji,
  })

  const updateConfig = (key: keyof AvatarConfig, value: string) => {
    setConfig({ ...config, [key]: value })
  }

  return (
    <div className="space-y-6">
      {/* Avatar Preview */}
      <Card className="p-8">
        <div className="flex flex-col items-center">
          <h3 className="text-lg font-bold mb-4">Vista Previa</h3>
          <div
            className="w-48 h-48 rounded-full flex items-center justify-center relative overflow-hidden shadow-xl transition-all duration-300"
            style={{ backgroundColor: config.backgroundColor }}
          >
            <div
              className="w-32 h-32 rounded-full flex items-center justify-center relative"
              style={{ backgroundColor: config.skinTone }}
            >
              <span className="text-6xl">{config.expression}</span>
              {config.accessory && (
                <span className="absolute -top-4 text-4xl">{config.accessory}</span>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* Customization Options */}
      <div className="space-y-4">
        {/* Background Color */}
        <Card className="p-4">
          <h4 className="font-semibold mb-3">Color de Fondo</h4>
          <div className="grid grid-cols-6 gap-2">
            {BACKGROUND_COLORS.map((color) => (
              <button
                key={color.value}
                onClick={() => updateConfig('backgroundColor', color.value)}
                className={`w-12 h-12 rounded-lg transition-all ${
                  config.backgroundColor === color.value
                    ? 'ring-4 ring-primary scale-110'
                    : 'hover:scale-105 opacity-70'
                }`}
                style={{ backgroundColor: color.value }}
                title={color.name}
              />
            ))}
          </div>
        </Card>

        {/* Skin Tone */}
        <Card className="p-4">
          <h4 className="font-semibold mb-3">Tono de Piel</h4>
          <div className="grid grid-cols-4 gap-2">
            {SKIN_TONES.map((tone) => (
              <button
                key={tone.value}
                onClick={() => updateConfig('skinTone', tone.value)}
                className={`w-16 h-16 rounded-full transition-all ${
                  config.skinTone === tone.value
                    ? 'ring-4 ring-primary scale-110'
                    : 'hover:scale-105 opacity-70'
                }`}
                style={{ backgroundColor: tone.value }}
                title={tone.name}
              />
            ))}
          </div>
        </Card>

        {/* Expression */}
        <Card className="p-4">
          <h4 className="font-semibold mb-3">Expresión</h4>
          <div className="grid grid-cols-6 gap-2">
            {EXPRESSIONS.map((expr) => (
              <button
                key={expr.emoji}
                onClick={() => updateConfig('expression', expr.emoji)}
                className={`w-12 h-12 text-2xl rounded-lg transition-all ${
                  config.expression === expr.emoji
                    ? 'ring-4 ring-primary scale-110 bg-primary/10'
                    : 'hover:scale-105 hover:bg-accent'
                }`}
                title={expr.name}
              >
                {expr.emoji}
              </button>
            ))}
          </div>
        </Card>

        {/* Accessories */}
        <Card className="p-4">
          <h4 className="font-semibold mb-3">Accesorios</h4>
          <div className="grid grid-cols-6 gap-2">
            {ACCESSORIES.map((acc) => (
              <button
                key={acc.name}
                onClick={() => updateConfig('accessory', acc.emoji)}
                className={`w-12 h-12 text-2xl rounded-lg transition-all ${
                  config.accessory === acc.emoji
                    ? 'ring-4 ring-primary scale-110 bg-primary/10'
                    : 'hover:scale-105 hover:bg-accent'
                }`}
                title={acc.name}
              >
                {acc.emoji || '∅'}
              </button>
            ))}
          </div>
        </Card>
      </div>

      {/* Save Button */}
      {onSave && (
        <Button onClick={() => onSave(config)} className="w-full">
          Guardar Avatar
        </Button>
      )}
    </div>
  )
}

// Simple avatar display component
interface AvatarDisplayProps {
  config: Partial<AvatarConfig>
  size?: 'sm' | 'md' | 'lg'
}

export function AvatarDisplay({ config, size = 'md' }: AvatarDisplayProps) {
  const sizes = {
    sm: { container: 'w-12 h-12', face: 'w-8 h-8', emoji: 'text-lg', accessory: 'text-sm -top-1' },
    md: { container: 'w-24 h-24', face: 'w-16 h-16', emoji: 'text-4xl', accessory: 'text-2xl -top-2' },
    lg: { container: 'w-48 h-48', face: 'w-32 h-32', emoji: 'text-6xl', accessory: 'text-4xl -top-4' },
  }

  const s = sizes[size]

  return (
    <div
      className={`${s.container} rounded-full flex items-center justify-center relative overflow-hidden shadow-lg`}
      style={{ backgroundColor: config.backgroundColor || BACKGROUND_COLORS[0].value }}
    >
      <div
        className={`${s.face} rounded-full flex items-center justify-center relative`}
        style={{ backgroundColor: config.skinTone || SKIN_TONES[0].value }}
      >
        <span className={s.emoji}>{config.expression || EXPRESSIONS[0].emoji}</span>
        {config.accessory && (
          <span className={`absolute ${s.accessory}`}>{config.accessory}</span>
        )}
      </div>
    </div>
  )
}
