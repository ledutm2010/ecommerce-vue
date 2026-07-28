export class LoginRequestDto {

    private constructor(

        public readonly email: string,

        public readonly password: string

    ) {}

    static create(

        email: string,

        password: string

    ) {

        return new LoginRequestDto(

            email,

            password

        );

    }

}