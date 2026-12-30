import { IsNotEmpty } from "class-validator";

export class AuthCredentialsDto {
    username: string;
    
    password: string;
}