import { User } from "../entities/User";
import { UserResponseDto } from "../dto/user/UserResponseDto";

export class UserMapper {

    static toDto(user: User): UserResponseDto {

        return UserResponseDto.create(

            user.id,
            user.name,
            user.email,
            user.role

        );

    }

    static toDtoList(users: User[]): UserResponseDto[] {

        return users.map(this.toDto);

    }

}