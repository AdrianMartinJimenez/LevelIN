import { PrismaClient } from '@prisma/client'
import * as bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create admin user
  const adminPassword = await bcrypt.hash('Admin123!', 12)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@levelin.app' },
    update: {},
    create: {
      email: 'admin@levelin.app',
      username: 'admin',
      password: adminPassword,
      name: 'Admin User',
      displayName: 'Administrator',
      bio: 'System administrator - Level Master',
      role: 'ADMIN',
      emailVerified: new Date(),
      level: 99,
      xp: 0,
      totalXp: 999999,
      coins: 50000,
      strength: 100,
      intelligence: 100,
      dexterity: 100,
      vitality: 100,
      luck: 100,
      charisma: 100,
      wisdom: 100,
      totalTasksCompleted: 1000,
      currentStreak: 365,
      longestStreak: 365,
      profileVisibility: 'PUBLIC',
      theme: 'dark',
    },
  })

  console.log('✅ Created admin user:', admin.email)

  // Create test user
  const testPassword = await bcrypt.hash('Test123!', 12)
  const testUser = await prisma.user.upsert({
    where: { email: 'test@example.com' },
    update: {},
    create: {
      email: 'test@example.com',
      username: 'testuser',
      password: testPassword,
      name: 'Test User',
      displayName: 'Test Hero',
      bio: '🎮 Testing the limits of gamification! Join me on this epic journey.',
      role: 'USER',
      emailVerified: new Date(),
      level: 5,
      xp: 250,
      totalXp: 1250,
      coins: 500,
      strength: 15,
      intelligence: 12,
      dexterity: 18,
      vitality: 14,
      luck: 16,
      charisma: 13,
      wisdom: 11,
      totalTasksCompleted: 25,
      currentStreak: 7,
      longestStreak: 14,
      profileVisibility: 'PUBLIC',
      showStats: true,
      showAchievements: true,
      showActivity: true,
      theme: 'default',
    },
  })

  console.log('✅ Created test user:', testUser.email)

  // Create premium user
  const premiumPassword = await bcrypt.hash('Premium123!', 12)
  const premiumUser = await prisma.user.upsert({
    where: { email: 'premium@example.com' },
    update: {},
    create: {
      email: 'premium@example.com',
      username: 'premiumwarrior',
      password: premiumPassword,
      name: 'Premium User',
      displayName: '⭐ Elite Warrior',
      bio: 'Premium member | Top 10% globally | Consistency is key 🔥',
      role: 'PREMIUM',
      emailVerified: new Date(),
      level: 12,
      xp: 800,
      totalXp: 5800,
      coins: 2500,
      strength: 25,
      intelligence: 22,
      dexterity: 20,
      vitality: 28,
      luck: 19,
      charisma: 24,
      wisdom: 21,
      totalTasksCompleted: 150,
      currentStreak: 45,
      longestStreak: 60,
      profileVisibility: 'PUBLIC',
      showStats: true,
      showAchievements: true,
      showActivity: true,
      theme: 'premium',
    },
  })

  console.log('✅ Created premium user:', premiumUser.email)

  // Create system categories
  const categories = [
    { name: 'Personal Development', icon: '🌱', color: '#10B981', description: 'Self-improvement and growth' },
    { name: 'Work/Professional', icon: '💼', color: '#3B82F6', description: 'Career and professional tasks' },
    { name: 'Study/Education', icon: '📚', color: '#8B5CF6', description: 'Learning and education' },
    { name: 'Exercise/Sports', icon: '💪', color: '#EF4444', description: 'Physical fitness and sports' },
    { name: 'Health/Wellness', icon: '❤️', color: '#EC4899', description: 'Health and wellbeing' },
    { name: 'Social/Relationships', icon: '👥', color: '#F59E0B', description: 'Social interactions and relationships' },
    { name: 'Hobbies/Creativity', icon: '🎨', color: '#06B6D4', description: 'Creative pursuits and hobbies' },
    { name: 'Finance', icon: '💰', color: '#84CC16', description: 'Financial management' },
    { name: 'Home/Chores', icon: '🏠', color: '#6B7280', description: 'Household tasks and maintenance' },
  ]

  for (const cat of categories) {
    await prisma.category.create({
      data: {
        name: cat.name,
        icon: cat.icon,
        color: cat.color,
        description: cat.description,
        isSystem: true,
      },
    })
  }

  console.log('✅ Created system categories')

  // Create sample tasks and goals for test user
  const exerciseCategory = await prisma.category.findFirst({
    where: { name: 'Exercise/Sports', isSystem: true },
  })

  const studyCategory = await prisma.category.findFirst({
    where: { name: 'Study/Education', isSystem: true },
  })

  // Create a goal for test user
  const fitnessGoal = await prisma.goal.create({
    data: {
      title: 'Get Fit in 30 Days',
      description: 'Complete daily exercise routine for 30 consecutive days',
      targetTaskCount: 30,
      targetDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      rewardPoints: 500,
      userId: testUser.id,
    },
  })

  console.log('✅ Created sample goal for test user')

  // Create sample tasks for test user
  await prisma.task.createMany({
    data: [
      {
        title: 'Morning Workout',
        description: 'Complete 30-minute morning exercise routine',
        difficulty: 'MEDIUM',
        basePoints: 50,
        strengthBonus: 2,
        vitalityBonus: 1,
        categoryId: exerciseCategory?.id,
        userId: testUser.id,
        goalId: fitnessGoal.id,
        dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000),
        tags: ['fitness', 'daily'],
      },
      {
        title: 'Read 30 pages of a book',
        description: 'Continue reading "Atomic Habits"',
        difficulty: 'EASY',
        basePoints: 25,
        intelligenceBonus: 1,
        categoryId: studyCategory?.id,
        userId: testUser.id,
        tags: ['reading', 'daily'],
      },
      {
        title: 'Complete TypeScript course chapter',
        description: 'Finish chapter 5 and do the exercises',
        difficulty: 'HARD',
        basePoints: 100,
        intelligenceBonus: 3,
        dexterityBonus: 1,
        categoryId: studyCategory?.id,
        userId: testUser.id,
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        tags: ['programming', 'learning'],
        status: 'IN_PROGRESS',
      },
    ],
  })

  console.log('✅ Created sample tasks for test user')

  // Create achievements
  const achievements = [
    // PROGRESS achievements
    { key: 'LEVEL_5', title: 'Novato Dedicado', description: 'Alcanza el nivel 5', icon: '⭐', category: 'PROGRESS' as const, rarity: 'COMMON' as const, conditionType: 'LEVEL_REACHED', conditionValue: 5, rewardXp: 50, rewardCoins: 25, sortOrder: 1 },
    { key: 'LEVEL_10', title: 'Aventurero', description: 'Alcanza el nivel 10', icon: '🌟', category: 'PROGRESS' as const, rarity: 'COMMON' as const, conditionType: 'LEVEL_REACHED', conditionValue: 10, rewardXp: 100, rewardCoins: 50, sortOrder: 2 },
    { key: 'LEVEL_25', title: 'Veterano', description: 'Alcanza el nivel 25', icon: '💫', category: 'PROGRESS' as const, rarity: 'RARE' as const, conditionType: 'LEVEL_REACHED', conditionValue: 25, rewardXp: 500, rewardCoins: 200, sortOrder: 3 },
    { key: 'LEVEL_50', title: 'Maestro', description: 'Alcanza el nivel 50', icon: '👑', category: 'PROGRESS' as const, rarity: 'EPIC' as const, conditionType: 'LEVEL_REACHED', conditionValue: 50, rewardXp: 2000, rewardCoins: 1000, sortOrder: 4 },
    { key: 'LEVEL_100', title: 'Leyenda', description: 'Alcanza el nivel 100', icon: '🏛️', category: 'PROGRESS' as const, rarity: 'LEGENDARY' as const, conditionType: 'LEVEL_REACHED', conditionValue: 100, rewardXp: 10000, rewardCoins: 5000, rewardTitle: 'Leyenda Viviente', sortOrder: 5 },

    // TASKS achievements
    { key: 'FIRST_TASK', title: 'Primera Sangre', description: 'Completa tu primera tarea', icon: '🎯', category: 'TASKS' as const, rarity: 'COMMON' as const, conditionType: 'TASKS_COMPLETED', conditionValue: 1, rewardXp: 25, rewardCoins: 10, sortOrder: 10 },
    { key: 'TASKS_10', title: 'Maratonista I', description: 'Completa 10 tareas', icon: '🏃', category: 'TASKS' as const, rarity: 'COMMON' as const, conditionType: 'TASKS_COMPLETED', conditionValue: 10, rewardXp: 100, rewardCoins: 50, tier: 1, sortOrder: 11 },
    { key: 'TASKS_50', title: 'Maratonista II', description: 'Completa 50 tareas', icon: '🏃‍♂️', category: 'TASKS' as const, rarity: 'RARE' as const, conditionType: 'TASKS_COMPLETED', conditionValue: 50, rewardXp: 300, rewardCoins: 150, tier: 2, parentKey: 'TASKS_10', sortOrder: 12 },
    { key: 'TASKS_100', title: 'Maratonista III', description: 'Completa 100 tareas', icon: '🏅', category: 'TASKS' as const, rarity: 'EPIC' as const, conditionType: 'TASKS_COMPLETED', conditionValue: 100, rewardXp: 750, rewardCoins: 400, tier: 3, parentKey: 'TASKS_10', sortOrder: 13 },
    { key: 'TASKS_500', title: 'Maratonista IV', description: 'Completa 500 tareas', icon: '🏆', category: 'TASKS' as const, rarity: 'LEGENDARY' as const, conditionType: 'TASKS_COMPLETED', conditionValue: 500, rewardXp: 3000, rewardCoins: 2000, tier: 4, parentKey: 'TASKS_10', rewardTitle: 'El Imparable', sortOrder: 14 },
    { key: 'HARD_TASKS_10', title: 'Perfeccionista', description: 'Completa 10 tareas difíciles', icon: '💎', category: 'TASKS' as const, rarity: 'RARE' as const, conditionType: 'HARD_TASKS_COMPLETED', conditionValue: 10, rewardXp: 300, rewardCoins: 200, sortOrder: 15 },

    // STREAKS achievements
    { key: 'STREAK_7', title: 'Constante', description: '7 días consecutivos completando tareas', icon: '🔥', category: 'STREAKS' as const, rarity: 'COMMON' as const, conditionType: 'STREAK_DAYS', conditionValue: 7, rewardXp: 150, rewardCoins: 75, sortOrder: 20 },
    { key: 'STREAK_30', title: 'Imparable', description: '30 días consecutivos', icon: '🔥🔥', category: 'STREAKS' as const, rarity: 'RARE' as const, conditionType: 'STREAK_DAYS', conditionValue: 30, rewardXp: 500, rewardCoins: 300, sortOrder: 21 },
    { key: 'STREAK_100', title: 'Incansable', description: '100 días consecutivos', icon: '🔥🔥🔥', category: 'STREAKS' as const, rarity: 'EPIC' as const, conditionType: 'STREAK_DAYS', conditionValue: 100, rewardXp: 2000, rewardCoins: 1000, rewardTitle: 'El Constante', sortOrder: 22 },
    { key: 'STREAK_365', title: 'Inquebrantable', description: '365 días consecutivos', icon: '💯', category: 'STREAKS' as const, rarity: 'LEGENDARY' as const, conditionType: 'STREAK_DAYS', conditionValue: 365, rewardXp: 10000, rewardCoins: 5000, rewardTitle: 'Inquebrantable', sortOrder: 23 },

    // SPECIAL achievements
    { key: 'EARLY_BIRD', title: 'Madrugador', description: 'Completa 20 tareas antes de las 7 AM', icon: '🌅', category: 'SPECIAL' as const, rarity: 'RARE' as const, conditionType: 'EARLY_TASKS', conditionValue: 20, rewardXp: 300, rewardCoins: 150, sortOrder: 30 },
    { key: 'NIGHT_OWL', title: 'Búho Nocturno', description: 'Completa 20 tareas después de las 10 PM', icon: '🦉', category: 'SPECIAL' as const, rarity: 'RARE' as const, conditionType: 'LATE_TASKS', conditionValue: 20, rewardXp: 300, rewardCoins: 150, sortOrder: 31 },
    { key: 'SPEED_DEMON', title: 'Velocidad', description: 'Completa una tarea difícil en menos de 30 minutos', icon: '⚡', category: 'SPECIAL' as const, rarity: 'EPIC' as const, conditionType: 'SPEED_TASK', conditionValue: 1, rewardXp: 500, rewardCoins: 250, sortOrder: 32 },
    { key: 'ALL_CATEGORIES', title: 'Todoterreno', description: 'Completa tareas en todas las categorías', icon: '🌈', category: 'SPECIAL' as const, rarity: 'EPIC' as const, conditionType: 'ALL_CATEGORIES', conditionValue: 9, rewardXp: 500, rewardCoins: 300, sortOrder: 33 },

    // SECRET achievements
    { key: 'SECRET_MIDNIGHT', title: '???', description: 'Logro secreto', icon: '❓', category: 'SECRET' as const, rarity: 'LEGENDARY' as const, isSecret: true, conditionType: 'MIDNIGHT_TASK', conditionValue: 1, rewardXp: 1000, rewardCoins: 500, rewardTitle: 'Fantasma de Medianoche', sortOrder: 40 },
    { key: 'SECRET_PALINDROME', title: '???', description: 'Logro secreto', icon: '❓', category: 'SECRET' as const, rarity: 'EPIC' as const, isSecret: true, conditionType: 'PALINDROME_DATE', conditionValue: 1, rewardXp: 500, rewardCoins: 250, sortOrder: 41 },
  ]

  for (const achievement of achievements) {
    await prisma.achievement.upsert({
      where: { key: achievement.key },
      update: {},
      create: achievement,
    })
  }

  console.log(`✅ Created ${achievements.length} achievements`)

  // Create shop items
  const shopItems = [
    // POWER_UPS
    { key: 'XP_BOOST_1H', name: 'Boo XP 1 Hora', description: '+50% XP durante 1 hora', icon: '⚡', category: 'POWER_UP' as const, rarity: 'COMMON' as const, coinCost: 100, levelRequired: 1, effectType: 'XP_BOOST', effectValue: 1.5, effectDuration: 60 },
    { key: 'XP_BOOST_3H', name: 'Boost XP 3 Horas', description: '+50% XP durante 3 horas', icon: '⚡⚡', category: 'POWER_UP' as const, rarity: 'RARE' as const, coinCost: 250, levelRequired: 5, effectType: 'XP_BOOST', effectValue: 1.5, effectDuration: 180 },
    { key: 'XP_BOOST_24H', name: 'Boost XP 24 Horas', description: '+50% XP durante 24 horas', icon: '⚡⚡⚡', category: 'POWER_UP' as const, rarity: 'EPIC' as const, coinCost: 800, levelRequired: 10, effectType: 'XP_BOOST', effectValue: 1.5, effectDuration: 1440 },
    
    { key: 'COIN_BOOST_1H', name: 'Boost Monedas 1 Hora', description: '+100% monedas durante 1 hora', icon: '💰', category: 'POWER_UP' as const, rarity: 'COMMON' as const, coinCost: 150, levelRequired: 1, effectType: 'COIN_BOOST', effectValue: 2.0, effectDuration: 60 },
    { key: 'COIN_BOOST_3H', name: 'Boost Monedas 3 Horas', description: '+100% monedas durante 3 horas', icon: '💰💰', category: 'POWER_UP' as const, rarity: 'RARE' as const, coinCost: 350, levelRequired: 5, effectType: 'COIN_BOOST', effectValue: 2.0, effectDuration: 180 },
    
    { key: 'SUPER_BOOST_1H', name: 'Super Boost 1 Hora', description: '+100% XP y monedas durante 1 hora', icon: '🚀', category: 'POWER_UP' as const, rarity: 'EPIC' as const, coinCost: 500, levelRequired: 15, effectType: 'SUPER_BOOST', effectValue: 2.0, effectDuration: 60 },
    
    { key: 'STRENGTH_POTION', name: 'Poción de Fuerza', description: '+5 Fuerza por 2 horas', icon: '💪', category: 'POWER_UP' as const, rarity: 'COMMON' as const, coinCost: 120, levelRequired: 3, effectType: 'STRENGTH_BOOST', effectValue: 1.5, effectDuration: 120 },
    { key: 'INTELLIGENCE_POTION', name: 'Poción de Inteligencia', description: '+5 Inteligencia por 2 horas', icon: '🧠', category: 'POWER_UP' as const, rarity: 'COMMON' as const, coinCost: 120, levelRequired: 3, effectType: 'INTELLIGENCE_BOOST', effectValue: 1.5, effectDuration: 120 },
    
    // COSMETICS
    { key: 'THEME_DARK', name: 'Tema Oscuro Premium', description: 'Tema oscuro con efectos especiales', icon: '🌙', category: 'COSMETIC' as const, rarity: 'RARE' as const, coinCost: 500, levelRequired: 5 },
    { key: 'THEME_NEON', name: 'Tema Neón', description: 'Tema con colores neón vibrantes', icon: '🌈', category: 'COSMETIC' as const, rarity: 'EPIC' as const, coinCost: 1000, levelRequired: 10 },
    { key: 'THEME_GOLD', name: 'Tema Dorado', description: 'Tema dorado exclusivo', icon: '✨', category: 'COSMETIC' as const, rarity: 'LEGENDARY' as const, coinCost: 2500, levelRequired: 25 },
    
    { key: 'AVATAR_FRAME_BRONZE', name: 'Marco Bronce', description: 'Marco de avatar en bronce', icon: '🥉', category: 'COSMETIC' as const, rarity: 'COMMON' as const, coinCost: 200, levelRequired: 5 },
    { key: 'AVATAR_FRAME_SILVER', name: 'Marco Plata', description: 'Marco de avatar en plata', icon: '🥈', category: 'COSMETIC' as const, rarity: 'RARE' as const, coinCost: 500, levelRequired: 10 },
    { key: 'AVATAR_FRAME_GOLD', name: 'Marco Oro', description: 'Marco de avatar en oro', icon: '🥇', category: 'COSMETIC' as const, rarity: 'EPIC' as const, coinCost: 1200, levelRequired: 20 },
    
    // PERMANENT UPGRADES
    { key: 'CATEGORY_SLOT', name: 'Slot de Categoría Extra', description: 'Añade un slot para categoría personalizada', icon: '📁', category: 'PERMANENT' as const, rarity: 'RARE' as const, coinCost: 800, levelRequired: 8, stock: 10 },
    { key: 'TASK_SLOTS_5', name: '+5 Slots de Tareas', description: 'Aumenta el límite de tareas activas en 5', icon: '📋', category: 'PERMANENT' as const, rarity: 'RARE' as const, coinCost: 600, levelRequired: 10 },
    { key: 'INVENTORY_EXPANSION', name: 'Expansión de Inventario', description: '20 slots adicionales en inventario', icon: '🎒', category: 'PERMANENT' as const, rarity: 'EPIC' as const, coinCost: 1500, levelRequired: 15 },
    
    // CONSUMABLES
    { key: 'INSTANT_XP_100', name: 'Bola de XP Pequeña', description: '+100 XP instantáneos', icon: '🌟', category: 'CONSUMABLE' as const, rarity: 'COMMON' as const, coinCost: 80, levelRequired: 1 },
    { key: 'INSTANT_XP_500', name: 'Bola de XP Grande', description: '+500 XP instantáneos', icon: '⭐', category: 'CONSUMABLE' as const, rarity: 'RARE' as const, coinCost: 350, levelRequired: 5 },
    { key: 'INSTANT_XP_1000', name: 'Bola de XP Épica', description: '+1000 XP instantáneos', icon: '💫', category: 'CONSUMABLE' as const, rarity: 'EPIC' as const, coinCost: 650, levelRequired: 10 },
    
    { key: 'COIN_BAG_SMALL', name: 'Bolsa de Monedas Pequeña', description: '+200 monedas', icon: '💵', category: 'CONSUMABLE' as const, rarity: 'COMMON' as const, coinCost: 150, levelRequired: 1 },
    { key: 'COIN_BAG_LARGE', name: 'Bolsa de Monedas Grande', description: '+500 monedas', icon: '💴', category: 'CONSUMABLE' as const, rarity: 'RARE' as const, coinCost: 350, levelRequired: 5 },
    
    { key: 'STREAK_SAVER', name: 'Protector de Racha', description: 'Protege tu racha por 1 día si la pierdes', icon: '🛡️', category: 'CONSUMABLE' as const, rarity: 'EPIC' as const, coinCost: 500, levelRequired: 10 },
    { key: 'LUCK_CHARM', name: 'Amuleto de Suerte', description: '+10 Suerte permanente', icon: '🍀', category: 'CONSUMABLE' as const, rarity: 'LEGENDARY' as const, coinCost: 2000, levelRequired: 20 },
  ]

  for (const item of shopItems) {
    await prisma.shopItem.create({
      data: item,
    })
  }

  console.log(`✅ Created ${shopItems.length} shop items`)

  console.log('🎉 Seeding completed!')
}

main()
  .catch(e => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
