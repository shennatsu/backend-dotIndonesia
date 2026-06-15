import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from '../tasks/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TaskService { 
    constructor(
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
 ) {}

 // Create a new task 
 async createTask(createTaskDto: CreateTaskDto, userId: number): Promise<Task> {
    const { title, description, status = 'OPEN' } = createTaskDto;
   
    const newTask = this.taskRepository.create({
      title,
      description,
      status,
      user: { id: userId },
    });

    return this.taskRepository.save(newTask);
 }

    // Get all tasks for a user
  async getTaskForUser(UserId: number): Promise<Task[]> {
    return this.taskRepository.find({ where: { user: { id: UserId } } });
  }

  // Put or Update task for User
  async updateTask(UserId: number, taskId: number, updateTaskDto: UpdateTaskDto): Promise<Task> {
  const task = await this.taskRepository.findOne({ where: { id: taskId, user: { id: UserId } } });
  if (!task) {
    throw new NotFoundException('`Task with ID ${taskId} not found');
  }
   Object.assign(task, updateTaskDto);
    return this.taskRepository.save(task);
  }

  // Delete task for User
  async deleteTask(UserId: number, taskId: number): Promise<void> {
    const result = await this.taskRepository.delete({ id: taskId, user: { id: UserId } });
    if (result.affected === 0) {
      throw new NotFoundException('`Task with ID ${taskId} not found');
    }
  }
}
