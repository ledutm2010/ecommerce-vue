import { CategoryResponseDto } from "./CategoryResponseDto";

export class CategoryListDto {

  private constructor(
    public readonly data: CategoryResponseDto[],
    public readonly page: number,
    public readonly size: number
  ) {}

  static create(
    data: CategoryResponseDto[],
    page: number,
    size: number
  ): CategoryListDto {

    return new CategoryListDto(
      data,
      page,
      size
    );

  }

}