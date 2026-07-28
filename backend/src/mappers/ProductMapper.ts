import { Product } from "../entities/Product";
import { ProductResponseDto } from "../dto/product/ProductResponseDto";
import { CategoryMapper } from "../mappers/CategoryMapper";

export class ProductMapper {

    static toDto(product: Product): ProductResponseDto {

        return ProductResponseDto.create(

            product.id,
            product.name,
            product.price,
            product.stock,

            CategoryMapper.toDto(
                product.category
            )

        );

    }

    static toDtoList(products: Product[]): ProductResponseDto[] {

        return products.map(this.toDto);

    }

}