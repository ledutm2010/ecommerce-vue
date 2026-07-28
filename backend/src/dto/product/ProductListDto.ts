import { ProductResponseDto } from "./ProductResponseDto";

export class ProductListDto {

  private constructor(
    public readonly data: ProductResponseDto[],
    public readonly page: number,
    public readonly size: number
  ) {}

  static create(
    data: ProductResponseDto[],
    page: number,
    size: number
  ): ProductListDto {

    return new ProductListDto(
      data,
      page,
      size
    );

  }

}