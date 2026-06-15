import { Controller, Post, Get, Body, UseGuards, Request } from '@nestjs/common';
import { TaskService } from './task.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'; 

@UseGuards(JwtAuthGuard) // Gembok dipasang di level Controller, semua endpoint di bawah ini aman!
@Controller('tasks')
export class TasksController {
  constructor(private taskService: TaskService) {}

  @Post()
  async createTask(@Body() createTaskDto: CreateTaskDto, @Request() req: any) {
    return this.taskService.createTask(createTaskDto, req.user.userId);
  }

  @Get()
  async getTasks(@Request() req: any) {
    return this.taskService.getTaskForUser(req.user.userId);
  }
}