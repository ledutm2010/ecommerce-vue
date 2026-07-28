export class Category {

  private constructor(
    public readonly id: string,
    public name: string
  ) {}

  static create(
    id: string,
    name: string
  ): Category {

    if (name.trim().length < 3) {
      throw new Error(
        "O nome da categoria deve possuir pelo menos 3 caracteres."
      );
    }

    return new Category(id, name);
  }

  rename(newName: string): void {

    if (newName.trim().length < 3) {
      throw new Error(
        "O nome da categoria deve possuir pelo menos 3 caracteres."
      );
    }

    this.name = newName;
  }

}