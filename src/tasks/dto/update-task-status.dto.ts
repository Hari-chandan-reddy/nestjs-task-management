import { IsEnum } from "class-validator";
import { TaskStatus } from "../tasks.model.js";

export class UpdateTaskStatusDTO {
    @IsEnum(TaskStatus)
    status: TaskStatus;
}