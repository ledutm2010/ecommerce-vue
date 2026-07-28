export class UserResponseDto {

    private constructor(

        public readonly id: string,

        public readonly name: string,

        public readonly email: string,

        public readonly role: "ADMIN" | "USER"

    ) {}

    static create(

        id: string,

        name: string,

        email: string,

        role: "ADMIN" | "USER"

    ) {

        return new UserResponseDto(

            id,

            name,

            email,

            role

        );

    }

}