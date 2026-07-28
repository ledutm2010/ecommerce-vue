import { UserResponseDto } from "../user/UserResponseDto";

export class LoginResponseDto {

    private constructor(

        public readonly token: string,

        public readonly user: UserResponseDto

    ) {}

    static create(

        token: string,

        user: UserResponseDto

    ) {

        return new LoginResponseDto(

            token,

            user

        );

    }

}