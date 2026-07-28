import { UserResponseDto } from "./UserResponseDto";

export class UserListDto {

    private constructor(

        public readonly data: UserResponseDto[],

        public readonly page: number,

        public readonly size: number

    ) {}

    static create(

        data: UserResponseDto[],

        page: number,

        size: number

    ) {

        return new UserListDto(

            data,

            page,

            size

        );

    }

}