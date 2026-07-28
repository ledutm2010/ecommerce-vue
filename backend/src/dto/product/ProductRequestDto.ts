export class ProductRequestDto {

  private constructor(
    public readonly name: string,
    public readonly price: number,
    public readonly stock: number,
    public readonly categoryId: string
  ) {}

  static create(
    name: string,
    price: number,
    stock: number,
    categoryId: string
  ): ProductRequestDto {

    return new ProductRequestDto(
      name,
      price,
      stock,
      categoryId
    );

  }

}