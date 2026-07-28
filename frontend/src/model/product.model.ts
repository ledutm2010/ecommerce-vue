import type { Category } from "./category.model";

export interface Product {
    id: string;
    name: string;
    price: number;
    stock: number;
    category: Category;
    image?: string;
    discount?: number;
}