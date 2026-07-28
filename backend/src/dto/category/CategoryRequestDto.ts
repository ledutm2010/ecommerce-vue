export class CategoryRequestDto {

  private constructor(
    public readonly name: string
  ) {}

  static create(name: string): CategoryRequestDto {

    return new CategoryRequestDto(name);

  }

}