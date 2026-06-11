import { IsString, IsOptional, IsEnum, IsInt, Min, Max, IsArray, IsISO8601, IsObject } from 'class-validator'
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'

export enum TaskStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  ARCHIVED = 'ARCHIVED',
}

export enum TaskDifficulty {
  EASY = 'EASY',
  MEDIUM = 'MEDIUM',
  HARD = 'HARD',
}

export class CreateTaskDto {
  @ApiProperty({ description: 'Task title' })
  @IsString()
  title: string

  @ApiPropertyOptional({ description: 'Task description' })
  @IsOptional()
  @IsString()
  description?: string

  @ApiPropertyOptional({ description: 'Task difficulty', enum: TaskDifficulty, default: 'MEDIUM' })
  @IsOptional()
  @IsEnum(TaskDifficulty)
  difficulty?: TaskDifficulty

  @ApiPropertyOptional({ description: 'Base points for completing the task', minimum: 0, maximum: 1000 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(1000)
  basePoints?: number

  @ApiPropertyOptional({ description: 'Strength attribute bonus', minimum: 0, maximum: 10 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(10)
  strengthBonus?: number

  @ApiPropertyOptional({ description: 'Intelligence attribute bonus', minimum: 0, maximum: 10 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(10)
  intelligenceBonus?: number

  @ApiPropertyOptional({ description: 'Dexterity attribute bonus', minimum: 0, maximum: 10 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(10)
  dexterityBonus?: number

  @ApiPropertyOptional({ description: 'Vitality attribute bonus', minimum: 0, maximum: 10 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(10)
  vitalityBonus?: number

  @ApiPropertyOptional({ description: 'Luck attribute bonus', minimum: 0, maximum: 10 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(10)
  luckBonus?: number

  @ApiPropertyOptional({ description: 'Charisma attribute bonus', minimum: 0, maximum: 10 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(10)
  charismaBonus?: number

  @ApiPropertyOptional({ description: 'Wisdom attribute bonus', minimum: 0, maximum: 10 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(10)
  wisdomBonus?: number

  @ApiPropertyOptional({ description: 'Category ID' })
  @IsOptional()
  @IsString()
  categoryId?: string

  @ApiPropertyOptional({ description: 'Goal ID' })
  @IsOptional()
  @IsString()
  goalId?: string

  @ApiPropertyOptional({ description: 'Tags array', type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[]

  @ApiPropertyOptional({ description: 'Due date (ISO 8601)', example: '2026-04-15T10:00:00Z' })
  @IsOptional()
  @IsISO8601()
  dueDate?: string

  @ApiPropertyOptional({ description: 'Subtasks as JSON object' })
  @IsOptional()
  @IsObject()
  subtasks?: any
}

export class UpdateTaskDto {
  @ApiPropertyOptional({ description: 'Task title' })
  @IsOptional()
  @IsString()
  title?: string

  @ApiPropertyOptional({ description: 'Task description' })
  @IsOptional()
  @IsString()
  description?: string

  @ApiPropertyOptional({ description: 'Task status', enum: TaskStatus })
  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus

  @ApiPropertyOptional({ description: 'Task difficulty', enum: TaskDifficulty })
  @IsOptional()
  @IsEnum(TaskDifficulty)
  difficulty?: TaskDifficulty

  @ApiPropertyOptional({ description: 'Category ID' })
  @IsOptional()
  @IsString()
  categoryId?: string

  @ApiPropertyOptional({ description: 'Goal ID' })
  @IsOptional()
  @IsString()
  goalId?: string

  @ApiPropertyOptional({ description: 'Tags array', type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[]

  @ApiPropertyOptional({ description: 'Due date (ISO 8601)' })
  @IsOptional()
  @IsISO8601()
  dueDate?: string

  @ApiPropertyOptional({ description: 'Subtasks as JSON object' })
  @IsOptional()
  @IsObject()
  subtasks?: any

  @ApiPropertyOptional({ description: 'Time spent in minutes' })
  @IsOptional()
  @IsInt()
  @Min(0)
  timeSpentMin?: number
}

export class CompleteTaskDto {
  @ApiPropertyOptional({ description: 'Time spent completing the task (minutes)', minimum: 0 })
  @IsOptional()
  @IsInt()
  @Min(0)
  timeSpentMin?: number
}
