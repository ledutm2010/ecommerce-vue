import { UserResponseDto } from "./UserResponseDto";

export class LoginResponseDto {

    private constructor(

        public readonly token: string,

        public readonly user: UserResponseDto

    ) {}

    static create(

        token: string,

        user: UserResponseDto

    ): LoginResponseDto {

        return new LoginResponseDto(

            token,

            user

        );

    }

}