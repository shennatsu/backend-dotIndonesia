import { Controller, Post, Get, Body, UseGuards, Request, Patch, Param, Delete } from '@nestjs/common';import { TaskService } from './task.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'; 
import { UpdateTaskDto } from './dto/update-task.dto';


@UseGuards(JwtAuthGuard) 
@Controller('tasks')
export class TasksController {
  constructor(private taskService: TaskService) {}

  @Post()
  async createTask(@Body() createTaskDto: CreateTaskDto, @Request() req: any) {
    return this.taskService.createTask(createTaskDto, req.user.userId);
  }

  @Get()
  async getTasks(@Request() req: any) {
    return this.taskService.getTaskForUser(req.user.userId);  }

  @Patch(':id')
  async updateTask(
    @Param('id') id: number, 
    @Body() updateTaskDto: UpdateTaskDto, 
    @Request() req: any
  ) {
    return this.taskService.updateTask(id, req.user.userId, updateTaskDto);
  }

  @Delete(':id')
  async deleteTask(@Param('id') id: number, @Request() req: any) {
    await this.taskService.deleteTask(id, req.user.userId);
    return { message: `Task with ID ${id} has been deleted successfully` };
  }
}