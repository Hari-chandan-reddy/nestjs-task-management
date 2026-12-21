import { IsEnum, IsOptional, IsString } from "class-validator";
import { TaskStatus } from "../tasks.model.js";

export class GetTaskFilterDto {
    @IsOptional()
    @IsEnum(TaskStatus)
    status?: string;

    @IsOptional()
    @IsString()
    search?: string;
}