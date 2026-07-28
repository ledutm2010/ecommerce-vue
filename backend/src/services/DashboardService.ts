import { DashboardRepository } from "../repositories/DashboardRepository";

export class DashboardService {

    constructor(

        private readonly repository: DashboardRepository

    ) {}

    async getDashboard() {

        const [

            metrics,

            latestProducts,

            latestUsers,

            lowStockProducts

        ] = await Promise.all([

            this.repository.getMetrics(),

            this.repository.getLatestProducts(),

            this.repository.getLatestUsers(),

            this.repository.getLowStockProducts()

        ]);

        return {

            metrics,

            latestProducts,

            latestUsers,

            lowStockProducts

        };

    }

}