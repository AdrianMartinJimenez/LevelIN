import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
  Query,
} from '@nestjs/common'
import { ApiTags, ApiBearerAuth, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger'
import { TasksService } from './tasks.service'
import { CreateTaskDto, UpdateTaskDto, CompleteTaskDto } from './dto/task.dto'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'

@ApiTags('tasks')
@Controller('tasks')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new task' })
  @ApiResponse({ status: 201, description: 'Task created successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  create(@Request() req: any, @Body() createTaskDto: CreateTaskDto) {
    return this.tasksService.create(req.user.id, createTaskDto)
  }

  @Get()
  @ApiOperation({ summary: 'Get all tasks for current user' })
  @ApiQuery({ name: 'status', required: false, description: 'Filter by status' })
  @ApiQuery({ name: 'categoryId', required: false, description: 'Filter by category' })
  @ApiQuery({ name: 'goalId', required: false, description: 'Filter by goal' })
  @ApiResponse({ status: 200, description: 'Tasks retrieved successfully' })
  findAll(
    @Request() req: any,
    @Query('status') status?: string,
    @Query('categoryId') categoryId?: string,
    @Query('goalId') goalId?: string,
  ) {
    return this.tasksService.findAll(req.user.id, { status, categoryId, goalId })
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get task statistics for current user' })
  @ApiResponse({ status: 200, description: 'Statistics retrieved successfully' })
  getStats(@Request() req: any) {
    return this.tasksService.getStats(req.user.id)
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a specific task' })
  @ApiResponse({ status: 200, description: 'Task retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Task not found' })
  @ApiResponse({ status: 403, description: 'Access denied' })
  findOne(@Param('id') id: string, @Request() req: any) {
    return this.tasksService.findOne(id, req.user.id)
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a task' })
  @ApiResponse({ status: 200, description: 'Task updated successfully' })
  @ApiResponse({ status: 404, description: 'Task not found' })
  @ApiResponse({ status: 403, description: 'Access denied' })
  update(@Param('id') id: string, @Request() req: any, @Body() updateTaskDto: UpdateTaskDto) {
    return this.tasksService.update(id, req.user.id, updateTaskDto)
  }

  @Post(':id/complete')
  @ApiOperation({ summary: 'Mark task as completed and earn rewards' })
  @ApiResponse({ status: 200, description: 'Task completed successfully' })
  @ApiResponse({ status: 404, description: 'Task not found' })
  @ApiResponse({ status: 403, description: 'Task already completed or access denied' })
  complete(@Param('id') id: string, @Request() req: any, @Body() completeTaskDto?: CompleteTaskDto) {
    return this.tasksService.complete(id, req.user.id, completeTaskDto)
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a task' })
  @ApiResponse({ status: 200, description: 'Task deleted successfully' })
  @ApiResponse({ status: 404, description: 'Task not found' })
  @ApiResponse({ status: 403, description: 'Access denied' })
  remove(@Param('id') id: string, @Request() req: any) {
    return this.tasksService.delete(id, req.user.id)
  }
}
