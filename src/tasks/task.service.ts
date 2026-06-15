import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from '../tasks/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';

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

}