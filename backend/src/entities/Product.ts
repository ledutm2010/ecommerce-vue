import { Category } from "./Category";

export class Product {

  private constructor(

    public readonly id: string,

    public name: string,

    public price: number,

    public stock: number,

    public category: Category

  ) {}

  static create(

    id: string,

    name: string,

    price: number,

    stock: number,

    category: Category

  ): Product {

    if (name.trim().length < 3) {
      throw new Error("Nome inválido.");
    }

    if (price <= 0) {
      throw new Error("Preço deve ser maior que zero.");
    }

    if (stock < 0) {
      throw new Error("Estoque inválido.");
    }

    return new Product(
      id,
      name,
      price,
      stock,
      category
    );

  }

  update(

    name: string,

    price: number,

    stock: number,

    category: Category

  ): void {

    if (name.trim().length < 3) {
      throw new Error("Nome inválido.");
    }

    if (price <= 0) {
      throw new Error("Preço inválido.");
    }

    if (stock < 0) {
      throw new Error("Estoque inválido.");
    }

    this.name = name;
    this.price = price;
    this.stock = stock;
    this.category = category;

  }

}