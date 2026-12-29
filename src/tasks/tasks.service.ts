import { Injectable, NotFoundException } from '@nestjs/common';
import { TaskStatus } from './task-status.enum.js';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { GetTaskFilterDto } from './dto/get-task-filter.dto.js';
import { TaskRepository } from './task.repository.js';
import { InjectRepository } from '@nestjs/typeorm';
import { TaskEntity } from './task.entity.js';

@Injectable()
export class TasksService {
    constructor(
        private taskRepository: TaskRepository,
    ) {}
    
    getTasks(filterDto: GetTaskFilterDto): Promise<TaskEntity[]> {
        return this.taskRepository.getTasks(filterDto);
    }

    getTaskById(id: string): Promise<TaskEntity> {
        return this.taskRepository.findOneById(id);
    }

    createTask(createTaskDto: CreateTaskDto): Promise<TaskEntity> {
        return this.taskRepository.createTask(createTaskDto);
    }
    

    deleteTask(id: string): Promise<void> {
        return this.taskRepository.deleteTaskById(id);
    }

    updateTaskStatus(id: string, status: TaskStatus): Promise<TaskEntity> {
        return this.taskRepository.updateTaskStatus(id, status);
    }
}
