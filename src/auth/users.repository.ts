import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { UserEntity } from "./user.entity.js";
import { ConflictException, Injectable, InternalServerErrorException } from "@nestjs/common";
import { AuthCredentialsDto } from "./dto/auth-credentials.dto.js";
import * as bcrypt from "bcrypt";

@Injectable()
export class UserRepository {
    constructor(
        @InjectRepository(UserEntity)
        private readonly repository: Repository<UserEntity>,
    ) {}

    async createUser(authCredentialsDto: AuthCredentialsDto): Promise<void> {
        const { username, password } = authCredentialsDto;

        const salt = await bcrypt.genSalt();
        const hashedPassword = await bcrypt.hash(password, salt);

        // console.log('salt', salt);
        // console.log('hashedPassword', hashedPassword);

        const user = this.repository.create({ username, password: hashedPassword });

        try {
            await this.repository.save(user);
        } catch(error) {
            // if (error && typeof error === "object" && "code" in error) {
            //     console.log(error.code);
            // }

            if (typeof error === "object" && error !== null && "code" in error && error.code === '23505') { // Duplicate username error code for PostgreSQL
                throw new ConflictException('Username already exists');
            } else {
                throw new InternalServerErrorException();
            }
        }
    }
}