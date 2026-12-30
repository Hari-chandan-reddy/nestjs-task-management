import { Injectable } from '@nestjs/common';
import { UserRepository } from './users.repository.js';
import { InjectRepository } from '@nestjs/typeorm';
import { AuthCredentialsDto } from './dto/auth-credentials.dto.js';

@Injectable()
export class AuthService {
    constructor(
        private userRepository: UserRepository,
    ) {}

    async signUp(authCredentialsDto: AuthCredentialsDto): Promise<void> {
        return this.userRepository.createUser(authCredentialsDto);
    }
}