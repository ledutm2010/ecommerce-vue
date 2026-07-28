import { CategoryRepository } from "../repositories/CategoryRepository";
import { ProductRepository } from "../repositories/ProductRepository";
import { UserRepository } from "../repositories/UserRepository";

export class DashboardRepository {

    constructor(

        private readonly products: ProductRepository,

        private readonly categories: CategoryRepository,

        private readonly users: UserRepository

    ) {}

    async getTotalProducts(): Promise<number> {

        return this.products.count();

    }

    async getTotalCategories(): Promise<number> {

        return this.categories.count();

    }

    async getTotalUsers(): Promise<number> {

        return this.users.count();

    }

    async getTotalStock(): Promise<number> {

        return this.products.sumStock();

    }

    async getLatestProducts() {

        return this.products.findLatest();

    }

    async getLatestUsers() {

        return this.users.findLatest();

    }

    async getLowStockProducts() {

        return this.products.findLowStock();

    }

    async getMetrics() {

        const [

            products,

            categories,

            users,

            stock

        ] = await Promise.all([

            this.getTotalProducts(),

            this.getTotalCategories(),

            this.getTotalUsers(),

            this.getTotalStock()

        ]);

        return {

            products,

            categories,

            users,

            stock

        };

    }

}