import { Category } from "../entities/Category";
import { CategoryResponseDto } from "../dto/category/CategoryResponseDto";

export class CategoryMapper {

    static toDto(category: Category): CategoryResponseDto {

        return CategoryResponseDto.create(

            category.id,
            category.name

        );

    }

    static toDtoList(categories: Category[]): CategoryResponseDto[] {

        return categories.map(this.toDto);

    }

}