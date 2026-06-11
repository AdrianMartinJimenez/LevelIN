import { IsString, IsOptional, IsBoolean, IsEnum, IsInt, Min, Max, IsObject } from 'class-validator'
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'

export enum ProfileVisibility {
  PUBLIC = 'PUBLIC',
  FRIENDS = 'FRIENDS',
  PRIVATE = 'PRIVATE',
}

export class UpdateProfileDto {
  @ApiPropertyOptional({ description: 'Username (unique)' })
  @IsOptional()
  @IsString()
  username?: string

  @ApiPropertyOptional({ description: 'Display name' })
  @IsOptional()
  @IsString()
  displayName?: string

  @ApiPropertyOptional({ description: 'User biography' })
  @IsOptional()
  @IsString()
  bio?: string

  @ApiPropertyOptional({ description: 'Avatar URL' })
  @IsOptional()
  @IsString()
  avatar?: string

  @ApiPropertyOptional({ description: 'Profile visibility', enum: ProfileVisibility })
  @IsOptional()
  @IsEnum(ProfileVisibility)
  profileVisibility?: ProfileVisibility

  @ApiPropertyOptional({ description: 'Show stats on profile' })
  @IsOptional()
  @IsBoolean()
  showStats?: boolean

  @ApiPropertyOptional({ description: 'Show achievements on profile' })
  @IsOptional()
  @IsBoolean()
  showAchievements?: boolean

  @ApiPropertyOptional({ description: 'Show activity on profile' })
  @IsOptional()
  @IsBoolean()
  showActivity?: boolean

  @ApiPropertyOptional({ description: 'Theme preference' })
  @IsOptional()
  @IsString()
  theme?: string

  @ApiPropertyOptional({ description: 'Avatar customization data' })
  @IsOptional()
  @IsObject()
  avatarStyle?: any
}

export class UpdateStatsDto {
  @ApiProperty({ description: 'Strength attribute', minimum: 0, maximum: 999 })
  @IsInt()
  @Min(0)
  @Max(999)
  strength: number

  @ApiProperty({ description: 'Intelligence attribute', minimum: 0, maximum: 999 })
  @IsInt()
  @Min(0)
  @Max(999)
  intelligence: number

  @ApiProperty({ description: 'Dexterity attribute', minimum: 0, maximum: 999 })
  @IsInt()
  @Min(0)
  @Max(999)
  dexterity: number

  @ApiProperty({ description: 'Vitality attribute', minimum: 0, maximum: 999 })
  @IsInt()
  @Min(0)
  @Max(999)
  vitality: number

  @ApiProperty({ description: 'Luck attribute', minimum: 0, maximum: 999 })
  @IsInt()
  @Min(0)
  @Max(999)
  luck: number

  @ApiProperty({ description: 'Charisma attribute', minimum: 0, maximum: 999 })
  @IsInt()
  @Min(0)
  @Max(999)
  charisma: number
}
