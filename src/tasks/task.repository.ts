import { Repository } from "typeorm";
import { TaskEntity } from "./task.entity.js";
import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { TaskStatus } from "./task-status.enum.js";
import { CreateTaskDto } from "./dto/create-task.dto.js";

@Injectable()
export class TaskRepository  {
    constructor(
        @InjectRepository(TaskEntity)
        private readonly repository: Repository<TaskEntity>,
    ) {}

    async findOneById(id: string): Promise<TaskEntity> {
        const task = await this.repository.findOne({ where: { id } });
        if (!task) {
            throw new NotFoundException(`Task with ID "${id}" not found`);
        }
        return task;
    }

    async createTask(createTaskDto: CreateTaskDto): Promise<TaskEntity> {
        const { title, description } = createTaskDto;

        const task = this.repository.create({
            title,
            description,
            status: TaskStatus.OPEN,
        });

        return await this.repository.save(task);
    }

    async deleteTaskById(id: string): Promise<void> {
        const result = await this.repository.delete(id);
        if (result.affected === 0) {
            throw new NotFoundException(`Task with ID "${id}" not found`);
        }
    }

    // async updateTaskStatus(id: string, status: TaskStatus): Promise<TaskEntity> {
    //     const result = await this.repository.update({id: id}, {status: status});
    //     if (result.affected === 0) {
    //         throw new NotFoundException(`Task with ID "${id}" not found`);
    //     }
    //     return this.findOneById(id);
    // }

    async updateTaskStatus(id: string, status: TaskStatus): Promise<TaskEntity> {
        const result = await this.findOneById(id);

        result.status = status;
        await this.repository.save(result);

        return result;
    }
}