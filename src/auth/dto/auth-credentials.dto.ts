import { IsString, Matches, MaxLength, MinLength } from "class-validator";

export class AuthCredentialsDto {
    @IsString()
    @MinLength(4)
    // @MinLength(4, {
    //     message: 'Username must be at least 4 characters long.',
    // })
    @MaxLength(20)
    username: string;
    
    @IsString()
    @MinLength(8)
    @MaxLength(32)
    // @Matches(/^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[@#$%^&+=])(?=\S+$).{8,32}$/)
    // @Matches(/((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/)
    @Matches(/((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/, {
        message: 'Password too weak. It must contain at least one uppercase letter, one lowercase letter, and one number or special character.',
    })
    password: string;
}