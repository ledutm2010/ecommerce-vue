import { DashboardMetricsDto } from "./DashboardMetricsDto";
import { ProductResponseDto } from "../product/ProductResponseDto";
import { UserResponseDto } from "../user/UserResponseDto";

export class DashboardResponseDto {

    constructor(

        public readonly metrics: DashboardMetricsDto,

        public readonly latestProducts: ProductResponseDto[],

        public readonly latestUsers: UserResponseDto[],

        public readonly lowStockProducts: ProductResponseDto[]

    ) {}

    static create(

        metrics: DashboardMetricsDto,

        latestProducts: ProductResponseDto[],

        latestUsers: UserResponseDto[],

        lowStockProducts: ProductResponseDto[]

    ) {

        return new DashboardResponseDto(

            metrics,

            latestProducts,

            latestUsers,

            lowStockProducts

        );

    }

}