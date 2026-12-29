import { Controller, Get, Post, Body, Param, Delete, Patch, Query } from '@nestjs/common';
import { TasksService } from './tasks.service.js';
import { TaskStatus } from './task-status.enum.js';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { GetTaskFilterDto } from './dto/get-task-filter.dto.js';
import { UpdateTaskStatusDTO } from './dto/update-task-status.dto.js';
import { TaskEntity } from './task.entity.js';

@Controller('tasks')
export class TasksController {
    // // private taskService: TasksService;

    // // constructor(taskService: TasksService) {
    // //     this.taskService = taskService;
    // // }

    // //       or

    constructor(private taskService: TasksService) { }

    // // @Get()
    // // getAllTasks(): Task[] {
    // //     return this.taskService.getAllTasks();
    // // }

    // @Get()
    // getTasks(@Query() filterDto: GetTaskFilterDto): Task[] | undefined {
    //     if (Object.keys(filterDto).length) {
    //         return this.taskService.getTasksWithFilters(filterDto);
    //     } else {
    //         return this.taskService.getAllTasks();
    //     }
    // }

    @Get()
    getTasks(@Query() filterDto: GetTaskFilterDto): Promise<TaskEntity[]> {
        return this.taskService.getTasks(filterDto);
    }


    // @Get('/:id')
    // getTaskById(@Param('id') id: string): Task | undefined {
    //     return this.taskService.getTaskById(id);
    // }

    @Get('/:id')
    getTaskById(@Param('id') id: string): Promise<TaskEntity> {
        return this.taskService.getTaskById(id);
    }

    // // @Post()
    // // createTask(@Body() body) {
    // //     console.log('body', body);
    // // }

    // // @Post()
    // // createTask(@Body('title') title: string, @Body('description') description: string) {
    // //     // console.log('title', title);
    // //     // console.log('description', description);
    // //     return this.taskService.createTask(title, description);
    // // }

    @Post()
    createTask(@Body() createTaskDto: CreateTaskDto): Promise<TaskEntity> {
        // console.log('title', title);
        // console.log('description', description);
        return this.taskService.createTask(createTaskDto);
    }

    @Delete('/:id')
    deleteTask(@Param('id') id: string): Promise<void> {
        return this.taskService.deleteTask(id);
    }
    
    @Patch('/:id/status')
    updateTaskStatus(
        @Param('id') id: string, 
        @Body() updateTaskStatusDto: UpdateTaskStatusDTO
    ): Promise<TaskEntity> {
        const { status } = updateTaskStatusDto;
        return this.taskService.updateTaskStatus(id, status);
    }
}
