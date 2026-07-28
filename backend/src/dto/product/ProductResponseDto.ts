import { CategoryResponseDto } from "../category/CategoryResponseDto";

export class ProductResponseDto {

    private constructor(

        public readonly id: string,

        public readonly name: string,

        public readonly price: number,

        public readonly stock: number,

        public readonly category: CategoryResponseDto

    ) {}

    static create(

        id: string,

        name: string,

        price: number,

        stock: number,

        category: CategoryResponseDto

    ) {

        return new ProductResponseDto(

            id,

            name,

            price,

            stock,

            category

        );

    }

}