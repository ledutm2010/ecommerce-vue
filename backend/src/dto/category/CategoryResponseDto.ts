export class CategoryResponseDto {

  private constructor(
    public readonly id: string,
    public readonly name: string
  ) {}

  static create(
    id: string,
    name: string
  ): CategoryResponseDto {

    return new CategoryResponseDto(
      id,
      name
    );

  }

}